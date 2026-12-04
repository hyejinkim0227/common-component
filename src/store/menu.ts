import { api } from '@/api/axios.client';
import { useAuthoritiesStore } from '@/store/authority';
import { customPersistOptions } from '@/store/zustand.persist';
import { MenuItem } from '@/types/common';
import { MenuState } from '@/types/store';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** 메뉴 데이터 컨버터 */
const converter = () => {
  /** menuId를 기반으로 경로 생성 */
  const generatePathFromMenuId = (menuId: string, parentMenuId?: string) => {
    const menuIdLower = menuId.toLowerCase();

    // 부모 메뉴가 ROOT가 아닌 경우, 부모 경로 포함
    if (parentMenuId && parentMenuId !== 'ROOT') {
      const parentIdLower = parentMenuId.toLowerCase();
      return `/${parentIdLower}/${menuIdLower}`;
    }

    // 최상위 메뉴
    return `/${menuIdLower}`;
  };

  /** api 조회 결과를 실제 메뉴를 그려주기 위한 형태로 converting */
  const convertingMenuListFromApiData = (menuList) => {
    return menuList.map((menu) => {
      // url이 있으면 사용, 없으면 menuId 기반으로 생성
      const path =
        menu.menuUrl && menu.menuUrl !== ''
          ? menu.menuUrl
          : generatePathFromMenuId(menu.menuId, menu.parentMenuId);

      const convertedMenu: MenuItem = {
        id: menu.menuId,
        name: menu.menuName,
        type: menu.menuType,
        path: path,
        isShow: menu.displayYn === 'Y',
      };

      if (menu.childrenMenuList && menu.childrenMenuList.length > 0) {
        convertedMenu.children = convertingMenuListFromApiData(
          menu.childrenMenuList,
        );
      } else {
        convertedMenu.children = null;
      }
      return convertedMenu;
    });
  };

  /** 조회한 로그인 사용자 메뉴중 실제 노출되는 메뉴 filtering */
  const filterOnlyMenu = (menuList) => {
    return menuList.filter((item) => {
      if (item.type === 'MENU') {
        if (item.children && item.children.length > 0) {
          item.children = filterOnlyMenu(item.children);
        }
        return true;
      }
      return false;
    });
  };

  /** 사용자의 권한을 체크하기 위한 용도의 map 데이터 (모든 하위 메뉴 포함) */
  const convertingAuthMap = (menuList) => {
    const authMap = {};

    const traverse = (items) => {
      if (items && items.length > 0) {
        items.forEach((item) => {
          authMap[item.id] = item;
          if (item.children && item.children.length > 0) {
            traverse(item.children);
          }
        });
      }
    };

    traverse(menuList);
    return authMap;
  };

  /** 메뉴 트리에서 모든 path를 flat하게 추출 */
  const extractAllPaths = (menuList: any[]): string[] => {
    const paths: string[] = [];

    const traverse = (items: any[]) => {
      items.forEach((item) => {
        if (item.path) {
          paths.push(item.path);
        }
        if (item.children && item.children.length > 0) {
          traverse(item.children);
        }
      });
    };

    traverse(menuList);
    return paths;
  };

  return {
    convertingMenuListFromApiData,
    filterOnlyMenu,
    convertingAuthMap,
    extractAllPaths,
  };
};

/** 메뉴 버전 체크 쿨다운 (30초) */
const MENU_VERSION_CHECK_COOLDOWN = 30 * 1000;
/** 메뉴 버전 체크 실패 쿨다운 (5분) */
const MENU_VERSION_CHECK_FAILURE_COOLDOWN = 5 * 60 * 1000;
let menuVersionCheckedAt: number | null = null;
let menuVersionCheckFailedAt: number | null = null;

/**
 * useMenuStore는 애플리케이션에서 메뉴 상태를 관리하기 위한 Zustand 스토어입니다.
 * 메뉴 데이터를 설정하고 외부 API에서 가져오는 기능을 제공합니다.
 *
 * 속성:
 * - menu: 메뉴 데이터를 담고 있는 배열입니다.
 * - isLoaded: 메뉴가 로드되었는지 여부를 나타내는 불리언 값입니다.
 *
 * 메서드:
 * - setMenu: 새로운 데이터로 메뉴 상태를 업데이트하고, 메뉴가 로드되었음을 표시합니다.
 * - fetchMenu: 메뉴가 아직 로드되지 않은 경우 API에서 메뉴 데이터를 가져옵니다.
 *   일반적으로 사용자의 권한이나 로컬 스토리지에 저장된 역할에 따라 메뉴를 로드하는 데 사용됩니다.
 */
const useMenuStore = create<MenuState>()(
  persist(
    (set, get) => ({
      menu: [],
      historyBackUri: '',
      isLoaded: false,
      menuVersion: 0,
      /** 메뉴 API 불러오기 (최초 1회) */
      fetchMenu: async (applyRefreshToken = true, force = false) => {
        if (!force && get().isLoaded) return;

        try {
          const { data } = await api.get('/api/admin/login/user/menu', {
            applyRefreshToken,
          });

          const {
            convertingMenuListFromApiData,
            filterOnlyMenu,
            convertingAuthMap,
          } = converter();
          const convertedMenu = convertingMenuListFromApiData(data);
          const convertedAuthMap = convertingAuthMap(convertedMenu);

          // 권한 정보는 authority 스토어에 저장
          useAuthoritiesStore.getState().setAuthorities(convertedAuthMap);

          set({
            menu: filterOnlyMenu(convertedMenu),
            isLoaded: true,
          });
        } catch (error) {
          // 권한 정보 초기화
          useAuthoritiesStore.getState().clearAuthorities();

          set({
            menu: [],
            isLoaded: true,
          });
        }
      },
      /** 메뉴 버전 체크 (라우트 전환 시 호출) */
      checkMenuVersion: async () => {
        const enabled =
          import.meta.env.VITE_MENU_VERSION_CHECK_ENABLED === 'true';

        if (!enabled) {
          // 기능 비활성화 시 기존 로직 유지
          if (!get().isLoaded) {
            await get().fetchMenu(true, false);
          }
          return;
        }

        const now = Date.now();
        if (
          menuVersionCheckFailedAt &&
          now - menuVersionCheckFailedAt < MENU_VERSION_CHECK_FAILURE_COOLDOWN
        ) {
          return;
        }
        if (
          menuVersionCheckedAt &&
          now - menuVersionCheckedAt < MENU_VERSION_CHECK_COOLDOWN
        ) {
          return;
        }

        try {
          const { data: serverVersion } = await api.get(
            '/api/admin/system/menus/version',
          );
          menuVersionCheckFailedAt = null; // 성공 시 쿨다운 해제
          menuVersionCheckedAt = now;
          if (serverVersion !== get().menuVersion) {
            await get().fetchMenu(true, true);
            set({ menuVersion: serverVersion });
          }
        } catch {
          // 버전 체크 실패 시 5분 쿨다운 적용 (반복 실패 요청 방지)
          menuVersionCheckFailedAt = now;
          await get().fetchMenu(true, false);
        }
      },
      /** 로그인 기록 uri */
      getHistoryBackUri: () => {
        if (get().historyBackUri?.includes('/login')) return '/';
        return get().historyBackUri || '/';
      },
      /** 로그인 페이지로 이동 할 때 기존 uri 정보 저장 */
      setHistoryBackUri: (uri) => {
        if (uri?.includes('/login')) return;
        set({ historyBackUri: uri });
      },
      /** 현재 경로가 메뉴에 등록된 경로인지 확인 */
      hasMenuAccess: (pathname: string) => {
        const { menu } = get();
        const { extractAllPaths } = converter();
        const allPaths = extractAllPaths(menu);

        return allPaths.some((menuPath) => {
          if (pathname === menuPath) return true;
          if (pathname.startsWith(menuPath + '/')) return true;
          return false;
        });
      },
    }),
    {
      // [L-02] localStorage → sessionStorage 로 persist 범위 축소
      // SsoProvider 가 앱 boot 시 fetchMenu() 를 항상 호출하고
      // _routes 가 라우트 변경마다 checkMenuVersion() 으로 동기화 하므로
      // 탭 수명 단위 캐싱만으로 기능 동등 · 공용 PC 로그아웃 후 이전 사용자
      // 메뉴 트리 DevTools 노출 위험 제거
      name: 'menu-storage', // sessionStorage에 저장될 때 사용될 키
      ...customPersistOptions({ serviceStorage: sessionStorage }),
    },
  ),
);

export { useMenuStore };
