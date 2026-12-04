import { customPersistOptions } from '@/store/zustand.persist';
import { AuthorityState } from '@/types/store';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 사용자 권한을 관리하는 Zustand 스토어
 */
const useAuthoritiesStore = create<AuthorityState>()(
  persist(
    (set, get) => ({
      /** 사용자 권한 */
      authorities: {},
      /** 사용자의 권한 체크 */
      hasPermission: (authority) => {
        return authority in get().authorities;
      },
      /** 권한 정보 조회  */
      getAuthority: (authority) => get().authorities[authority],
      /** 권한 저장 */
      setAuthorities: (authorities) => set({ authorities }),
      /** 권한 초기화 (로그아웃 시 사용) */
      clearAuthorities: () => set({ authorities: {} }),
    }),
    {
      // [L-02] localStorage → sessionStorage 로 persist 범위 축소
      // setAuthorities 는 로그인 직후 / 계약 전환 시 항상 재호출 되며
      // 로그아웃 시 clearAuthorities + removeItem 으로 정리됨. 공용 PC
      // 로그아웃 후 이전 사용자 권한맵 DevTools 노출 위험 제거.
      name: 'authorities-storage', // sessionStorage에 저장될 때 사용될 키
      ...customPersistOptions({ serviceStorage: sessionStorage }),
    },
  ),
);

export { useAuthoritiesStore };
