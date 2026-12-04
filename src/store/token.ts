import { create } from 'zustand';
import { TokenState } from '@/types/store';

/**
 * 사용자 토큰 상태를 관리하는 Zustand 스토어
 * SSO: httpOnly 쿠키 방식 도입으로 refreshToken은 쿠키에서만 관리
 * - httpOnly 쿠키는 JavaScript로 읽기/쓰기/삭제 불가
 * - refresh token은 브라우저가 자동으로 쿠키를 전송하여 처리됨
 * - 이 스토어는 accessToken UI 상태 관리용으로만 사용
 */
const useTokenStore = create<TokenState>()((set, get) => ({
  accessToken: '',

  /** access token 상태 세팅 (UI 상태용, httpOnly 쿠키는 백엔드에서 설정) */
  setAccessToken: (accessToken) => {
    set({ accessToken });
  },

  /** 현재 access token 조회 */
  getAccessToken: () => {
    return get().accessToken;
  },

  /** 토큰 상태 초기화 (httpOnly 쿠키는 백엔드 로그아웃 API에서 삭제) */
  clearToken: () => {
    set({ accessToken: '' });
  },
}));

export { useTokenStore };
