import { useMenuStore } from '@/store/menu';
import { findFirstLeafPath } from '@/utils/routeUtils';
import { useEffect, useState } from 'react';

interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface MenuItem {
  id: string;
  name: string;
  /** API 메뉴(@/types/common의 MenuItem)와 같이 경로가 없을 수 있습니다. */
  path?: string;
  children?: MenuItem[] | null;
}

/**
 * 메뉴 트리에서 특정 path를 가진 메뉴를 찾고, 조상 경로를 함께 반환
 * @param menuList 메뉴 리스트
 * @param targetPath 찾고자 하는 path
 * @param ancestors 현재까지의 조상 메뉴 배열
 * @returns 찾은 메뉴의 breadcrumb 배열 또는 null
 */
export const findMenuWithAncestors = (
  menuList: MenuItem[],
  targetPath: string,
  ancestors: BreadcrumbItem[] = [],
): BreadcrumbItem[] | null => {
  for (const menu of menuList) {
    const currentAncestors = [
      ...ancestors,
      { name: menu.name, path: findFirstLeafPath(menu) },
    ];

    // 정확히 일치하면 즉시 반환
    if (menu.path === targetPath) {
      return currentAncestors;
    }

    // 자식 메뉴에서 재귀 탐색
    if (menu.children?.length) {
      const result = findMenuWithAncestors(menu.children, targetPath, currentAncestors);
      if (result) return result;
    }

    // 자식에서 못 찾았지만 현재 메뉴가 prefix로 매칭되면 현재까지 반환
    if (targetPath.startsWith(menu.path + '/')) {
      return currentAncestors;
    }
  }

  return null;
};

/**
 * 메뉴 트리에서 특정 path를 가진 메뉴의 1단계 조상을 찾아 LNB 설정용으로 반환
 */
const findTopLevelParent = (
  menuList: MenuItem[],
  targetPath: string,
): MenuItem | null => {
  for (const menu of menuList) {
    // 현재 1단계 메뉴의 path가 일치하거나 자식에 targetPath가 있는지 확인
    if (menu.path === targetPath) {
      return menu;
    }

    if (menu.children && menu.children.length > 0) {
      const foundInChildren = findMenuWithAncestors(
        menu.children,
        targetPath,
        [],
      );
      if (foundInChildren) {
        return menu;
      }
    }
  }

  return null;
};

/**
 * Breadcrumb 생성 커스텀 훅
 * 현재 경로를 기반으로 breadcrumb를 생성하고 LNB 메뉴를 설정합니다
 */
export const useBreadcrumb = (authenticatedPath: string) => {
  const [gnbList, setGnbList] = useState<MenuItem[]>([]);
  const [lnbList, setLnbList] = useState<MenuItem[]>([]);
  const [title, setTitle] = useState('');
  const [breadcrumb, setBreadcrumb] = useState<BreadcrumbItem[]>([]);

  const { menu } = useMenuStore();

  // GNB 세팅
  useEffect(() => {
    setGnbList(menu);
  }, [menu]);

  // 인증된 페이지 처리
  useEffect(() => {
    if (authenticatedPath && gnbList.length > 0) {
      // 메뉴 트리 전체를 탐색하여 현재 path에 해당하는 메뉴와 조상들을 찾음
      const foundBreadcrumb = findMenuWithAncestors(gnbList, authenticatedPath);

      if (foundBreadcrumb && foundBreadcrumb.length > 0) {
        setTitle(foundBreadcrumb[foundBreadcrumb.length - 1]?.name || '');
        setBreadcrumb([{ name: 'Home', path: '/' }, ...foundBreadcrumb]);

        // LNB 설정: 1단계 메뉴의 children
        const topLevelParent = findTopLevelParent(gnbList, authenticatedPath);
        if (topLevelParent?.children) {
          setLnbList(topLevelParent.children);
        } else {
          setLnbList([]);
        }
      } else {
        // 매칭되는 메뉴가 없으면 기본값
        setTitle('');
        setBreadcrumb([{ name: 'Home', path: '/' }]);
        setLnbList([]);
      }
    }
  }, [authenticatedPath, gnbList]);

  return {
    gnbList,
    lnbList,
    title,
    breadcrumb,
  };
};
