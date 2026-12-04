import { api } from '@/api/axios.client';
import { useAuthoritiesStore } from '@/store/authority';
import { useContractStore } from '@/store/contract';
import { useMenuStore } from '@/store/menu';
import { useTokenStore } from '@/store/token';
import { customPersistOptions } from '@/store/zustand.persist';
import { LoginUserState } from '@/types/store';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const CONTRACT_EXPOSURE_CHANGED_CODE = 'CONTRACT_EXPOSURE_CHANGED';

/**
 * 로그인 사용자 상태 및 인증 관리를 위한 스토어
 *
 * @description
 * 로그인한 사용자의 정보를 관리하고, 인증 상태 확인, 사용자 유형 판별,
 * 조직 계층 조회 등의 기능을 제공합니다.
 *
 * @typedef {Object} LoginUserStore
 *
 * @property {User|null} user - 현재 로그인된 사용자 정보
 *   - userNo: 사용자 번호
 *   - userId: 사용자 ID (이메일)
 *   - userName: 사용자명
 *   - userStatus: 사용자 상태 ('ACTIVE' | 'LOCKING' | 'DORMANCY' | 'WITHDRAWAL')
 *   - userTelNo: 전화번호
 *   - langCd: 기본 사용 언어
 *   - lastLoginDt: 마지막 로그인 일시
 *   - coNo: 회사 번호
 *   - orgNo: 조직 번호
 *   - coName: 회사명
 *   - profileImgFileId: 프로필 이미지 파일 ID
 *   - profileBase64: base64 인코딩된 프로필 이미지
 *   - userType: 사용자 유형 ('ADMIN' | 'PRIME_CNTR' | 'SUB_CNTR')
 *   - orgHierarchy: 조직 계층 목록 (상위 → 하위 순서)
 *
 * @property {string} username - 저장된 사용자 이메일 (로그인 시 기억용)
 *
 * @example
 * // 기본 사용법 - React 컴포넌트에서 hook으로 사용
 * import { useLoginUserStore } from '@/store/loginUser';
 *
 * function MyComponent() {
 *   const { user, isLogin, isAdmin } = useLoginUserStore();
 *
 *   if (!isLogin()) {
 *     return <div>로그인이 필요합니다</div>;
 *   }
 *
 *   return (
 *     <div>
 *       <p>안녕하세요, {user?.userName}님</p>
 *       {isAdmin() && <AdminPanel />}
 *     </div>
 *   );
 * }
 *
 * @example
 * // 사용자 정보 조회
 * const { user } = useLoginUserStore();
 *
 * console.log(user?.userNo);      // 1
 * console.log(user?.userId);      // "user01"
 * console.log(user?.userName);    // "홍길동"
 * console.log(user?.coName);      // "리스크제로"
 * console.log(user?.userType);    // "ADMIN"
 *
 * @example
 * // 로그인 상태 확인
 * const { isLogin } = useLoginUserStore();
 *
 * if (isLogin()) {
 *   console.log('로그인 상태입니다');
 * }
 *
 * @example
 * // 사용자 유형 확인
 * const { isAdmin, isPrimeContractor, isSubContractor } = useLoginUserStore();
 *
 * if (isAdmin()) {
 *   console.log('시스템 관리자입니다');
 * } else if (isPrimeContractor()) {
 *   console.log('도급인입니다');
 * } else if (isSubContractor()) {
 *   console.log('수급인입니다');
 * }
 *
 * @example
 * // 조직 계층 조회
 * const { getOrgHierarchy, getCurrentOrg, getRootOrg, getOrgByLevel } = useLoginUserStore();
 *
 * // 전체 조직 계층 가져오기 (상위 → 하위 순서)
 * const hierarchy = getOrgHierarchy();
 * // [
 * //   { orgNo: 1, orgName: "본사", orgLevel: 1 },
 * //   { orgNo: 3, orgName: "안전관리실", orgLevel: 2 },
 * //   { orgNo: 5, orgName: "현장안전팀", orgLevel: 3 }
 * // ]
 *
 * // 현재 사용자 조직 (가장 하위 레벨)
 * const myOrg = getCurrentOrg();
 * // { orgNo: 5, orgName: "현장안전팀", orgLevel: 3 }
 *
 * // 최상위 조직
 * const rootOrg = getRootOrg();
 * // { orgNo: 1, orgName: "본사", orgLevel: 1 }
 *
 * // 특정 레벨 조직 조회
 * const level2Org = getOrgByLevel(2);
 * // { orgNo: 3, orgName: "안전관리실", orgLevel: 2 }
 *
 * @example
 * // 조직 계층을 Breadcrumb로 표시
 * function OrgBreadcrumb() {
 *   const { getOrgHierarchy } = useLoginUserStore();
 *   const hierarchy = getOrgHierarchy();
 *
 *   return (
 *     <nav>
 *       {hierarchy.map((org, index) => (
 *         <span key={org.orgNo}>
 *           {org.orgName}
 *           {index < hierarchy.length - 1 && ' > '}
 *         </span>
 *       ))}
 *     </nav>
 *   );
 *   // 출력: 본사 > 안전관리실 > 현장안전팀
 * }
 *
 * @example
 * // 사용자 정보 갱신
 * const { fetchUser } = useLoginUserStore();
 *
 * // 로그인 후 사용자 정보 조회
 * await fetchUser();
 *
 * // 토큰 갱신 없이 사용자 정보만 조회
 * await fetchUser(false);
 *
 * @example
 * // 로그아웃 처리
 * const { logout } = useLoginUserStore();
 *
 * // 현재 경로 저장 후 로그아웃 (재로그인 시 복귀용)
 * logout();
 *
 * // 경로 저장 없이 로그아웃
 * logout(false);
 *
 * @example
 * // 컴포넌트 외부에서 사용 (비-React 환경)
 * import { useLoginUserStore } from '@/store/loginUser';
 *
 * // getState()로 현재 상태 직접 접근
 * const { user, isAdmin } = useLoginUserStore.getState();
 *
 * if (isAdmin()) {
 *   console.log('관리자:', user?.userName);
 * }
 */
const useLoginUserStore = create<LoginUserState>()(
  persist(
    (set, get) => ({
      /** 로그인 성공한 사용자 정보 */
      user: null,

      /** 로그인 시도 시 성공하면 저장할 이메일정보 */
      username: '',

      /**
       * 로그인한 사용자 정보를 설정합니다
       * @param {Object} user - 설정할 사용자 정보
       */
      setUser: (user) => set({ user }),

      /**
       * 현재 사용자가 로그인되어 있는지 확인합니다
       * @returns {boolean} 로그인 상태이면 true, 아니면 false
       */
      isLogin: () => {
        return get().user !== null;
      },

      /** 사용자 정보 갱신 */
      fetchUser: async (applyRefreshToken = true, options = {}) => {
        const { fetchMenu } = useMenuStore.getState();
        const { fetchContracts, getSelectedContractNo } =
          useContractStore.getState();

        try {
          const contractNo = getSelectedContractNo();

          // 사용자 정보 조회
          const { data } = await api.get('/api/admin/login/user', {
            applyRefreshToken,
            headers: contractNo
              ? { 'X-Contract-No': String(contractNo) }
              : undefined,
          });

          // 메뉴·계약 API에 CompanyNo 헤더가 필요하므로 먼저 설정
          // (user를 먼저 set하면 isLogin()=true가 되어 _routes가 즉시 리다이렉트함)
          if (data && 'coNo' in data) {
            api.defaults.headers.common['CompanyNo'] = data.coNo;
          }

          // 메뉴 및 계약 정보 조회 완료 후 user 설정
          await Promise.all([
            fetchMenu(false, true),
            options.skipContracts
              ? Promise.resolve()
              : fetchContracts(false, true),
          ]);

          set({ user: data });
        } catch (error) {
          const errorCode = error?.response?.data?.errorCode;

          console.error('사용자 정보 조회 실패:', error);

          if (errorCode !== CONTRACT_EXPOSURE_CHANGED_CODE) {
            set({ user: null });
          }

          throw error;
        }
      },

      /** 로그아웃 처리 */
      logout: async (storedLink = true, navigate?: (path: string) => void) => {
        const { setHistoryBackUri } = useMenuStore.getState();
        const { clearToken } = useTokenStore.getState();
        const { clearContracts } = useContractStore.getState();
        const { clearAuthorities } = useAuthoritiesStore.getState();

        // 백엔드 로그아웃 API 호출 (httpOnly 쿠키 삭제)
        try {
          await api.post('/api/internal/sso/logout');
        } catch (e) {
          console.error('Logout API failed:', e);
        }

        set({ user: null });
        clearToken();
        clearContracts();
        clearAuthorities();

        // [L-02] persist 키 명시 제거
        // zustand set 후에도 Web Storage 키 자체는 남으므로 명시 삭제로 공용 PC 위생 확보
        sessionStorage.removeItem('login-user-storage');
        sessionStorage.removeItem('contract-storage');
        sessionStorage.removeItem('pageTab-storage');
        // menu / authorities 는 sessionStorage 이관 완료. localStorage removeItem
        // 은 구버전 잔존키 대비 호환 코드 (양쪽 모두 정리).
        sessionStorage.removeItem('menu-storage');
        sessionStorage.removeItem('authorities-storage');
        localStorage.removeItem('menu-storage');
        localStorage.removeItem('authorities-storage');
        localStorage.removeItem('saved-username'); // legacy key

        // 로그아웃 시 모든 드래프트 및 탭 정보 삭제
        const keysToRemove: string[] = [];
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          // pageDraft: 또는 pageTab- 로 시작하는 모든 키 삭제
          if (
            key &&
            (key.startsWith('pageDraft:') || key.startsWith('pageTab-'))
          ) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach((key) => sessionStorage.removeItem(key));

        // SSO: loginType 삭제
        localStorage.removeItem('loginType');

        if (storedLink) {
          setHistoryBackUri(window.location.pathname);
        } else {
          setHistoryBackUri('/');
        }

        // SPA 라우팅으로 부드럽게 이동 (navigate가 있으면 사용, 없으면 fallback)
        if (navigate) {
          navigate('/login');
        } else {
          window.location.href = '/login';
        }
      },

      /** 시스템 관리자 여부 */
      isAdmin: () => get().user?.userType === 'ADMIN',

      /** 도급인 여부 */
      isPrimeContractor: () => get().user?.userType === 'PRIME_CNTR',

      /** 수급인 여부 */
      isSubContractor: () => get().user?.userType === 'SUB_CNTR',

      /** 마스터 여부 (시스템 관리자 또는 M_ prefix 권한 보유) */
      isMaster: () => get().user?.master === true,

      /** 조직 계층 목록 조회 (상위 → 하위 순서) */
      getOrgHierarchy: () => get().user?.orgHierarchy ?? [],

      /** 특정 레벨의 조직 조회 */
      getOrgByLevel: (level: number) =>
        get().user?.orgHierarchy?.find((org) => org.orgLevel === level),

      /** 현재 사용자의 조직 조회 (가장 하위 레벨) */
      getCurrentOrg: () => {
        const hierarchy = get().user?.orgHierarchy;
        if (!hierarchy || hierarchy.length === 0) return undefined;
        return hierarchy[hierarchy.length - 1];
      },

      /** 최상위 조직 조회 */
      getRootOrg: () => {
        const hierarchy = get().user?.orgHierarchy;
        if (!hierarchy || hierarchy.length === 0) return undefined;
        return hierarchy[0];
      },

      /**
       * 현재 사용자의 조직이 전달된 조직(단일/배열)이거나 그 하위 조직인지 여부
       * @param {number|number[]} orgNos - 기준이 되는 조직 번호(단일 또는 배열)
       */
      isMyOrgIn: (orgNos: number | number[]) => {
        const hierarchy = get().user?.orgHierarchy;
        if (!hierarchy || hierarchy.length === 0) return false;

        const targets = Array.isArray(orgNos) ? orgNos : [orgNos];
        if (targets.length === 0) return false;

        const targetSet = new Set(targets);
        return hierarchy.some((org) => targetSet.has(org.orgNo));
      },
    }),
    {
      name: 'login-user-storage', // sessionStorage에 저장될 때 사용될 키
      ...customPersistOptions({ serviceStorage: sessionStorage }),
      // [L-02] persist 화이트리스트 — 민감/불필요 필드(userId(email)·userTelNo·
      // profileBase64·lastLoginDt·userStatus) 는 메모리에서만 유지하고 Web Storage
      // 에 기록하지 않는다. 새로고침 시 SsoProvider 의 fetchUser() 가 전 필드를
      // 메모리로 재수화하므로 UI 회귀는 없음.
      partialize: (state) => ({
        user: state.user
          ? {
              userNo: state.user.userNo,
              userName: state.user.userName,
              userType: state.user.userType,
              coNo: state.user.coNo,
              orgNo: state.user.orgNo,
              coName: state.user.coName,
              langCd: state.user.langCd,
              profileImgFileId: state.user.profileImgFileId,
              orgHierarchy: state.user.orgHierarchy,
              master: state.user.master,
            }
          : null,
        username: state.username,
      }),
    },
  ),
);

export { useLoginUserStore };
