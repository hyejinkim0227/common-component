import { getActivePageTabId } from '@/components/layout/navigation/PageTab/activeTabRegistry';
import { useContractStore } from '@/store/contract';
import { useLoginUserStore } from '@/store/loginUser';
import { useMenuStore } from '@/store/menu';
import { useTokenStore } from '@/store/token';
import axios from 'axios';

const CONTRACT_EXPOSURE_CHANGED_CODE = 'CONTRACT_EXPOSURE_CHANGED';
const SERVER_ERROR_DEDUPE_WINDOW_MS = 3000;

let isRefreshing = false;
let isEndingSession = false;
let lastServerErrorDispatchedAt = 0;

interface QueueItem {
  resolve: (token: string | null) => void;
  reject: (error: any) => void;
}

let failedQueue: QueueItem[] = []; // 요청 실패한 건 queue

const isServerErrorStatus = (statusCode: number) =>
  statusCode >= 500 && statusCode < 600;

const isInactivePageTabRequest = (request: any) => {
  const tabMeta = request?.tabMeta;
  if (tabMeta?.isPageTab !== true) return false;

  if (tabMeta.tabId) {
    return getActivePageTabId() !== tabMeta.tabId;
  }

  return tabMeta.isActive === false;
};

const shouldDispatchClientError = (
  originalRequest: any,
  statusCode: number,
) => {
  if (isInactivePageTabRequest(originalRequest)) {
    return false;
  }

  if (isServerErrorStatus(statusCode)) {
    const now = Date.now();
    if (now - lastServerErrorDispatchedAt < SERVER_ERROR_DEDUPE_WINDOW_MS) {
      return false;
    }
    lastServerErrorDispatchedAt = now;
  }

  return true;
};

const endSessionOnce = () => {
  if (isEndingSession) return;
  isEndingSession = true;

  const { setUser } = useLoginUserStore.getState();
  const { clearToken } = useTokenStore.getState();
  const { clearContracts } = useContractStore.getState();
  const { setHistoryBackUri } = useMenuStore.getState();

  setUser(null);
  clearToken();
  clearContracts();

  setHistoryBackUri(window.location.pathname);
  window.location.href = '/login';
};

/**
 * Axios 요청 처리를 위한 유틸리티 함수를 생성합니다.
 * 토큰 갱신, 에러 처리 및 실패한 요청의 재시도 로직을 관리합니다.
 *
 * @returns {Object} 에러 처리 메서드를 포함한 객체
 * @returns {Function} handleErrorEvent - HTTP 에러 처리 함수
 */
const setupAxiosInterceptors = () => {
  const { setAccessToken } = useTokenStore.getState();

  /**
   * 실패한 요청들의 대기열을 처리하는 함수입니다.
   * 토큰 갱신 성공/실패에 따라 대기 중인 요청들을 처리합니다.
   *
   * @param {Error|null} error - 토큰 갱신 과정에서 발생한 에러. 없으면 null
   * @param {string|null} token - 새로 갱신된 액세스 토큰. 갱신 실패 시 null
   */
  const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token);
      }
    });

    failedQueue = [];
  };

  /**
   * 인증 토큰 만료로 실패한 요청에 대한 재시도 로직을 처리합니다.
   * 토큰 갱신이 이미 진행 중인 경우, 갱신이 완료된 후 재시도할 요청을 대기열에 추가합니다.
   * 그렇지 않은 경우, 액세스 토큰을 갱신하고 원래 요청을 재시도합니다.
   * 토큰 갱신 실패 시 로그인 페이지로 리디렉션됩니다.
   *
   * @param {Object} originalRequest - 재시도가 필요한 실패한 axios 요청 설정
   * @returns {Promise} 재시도 응답으로 해결되거나 오류로 거부되는 프로미스
   * @throws {Error} 토큰 갱신 실패 또는 재시도 요청 실패 시 발생
   */
  const retryAuthenticatedRequest = async (originalRequest: any) => {
    if (isEndingSession) {
      return Promise.reject(
        new Error('Session termination is already running'),
      );
    }

    if (isRefreshing) {
      try {
        const token = await new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        });
        originalRequest.headers = originalRequest.headers ?? {};
        originalRequest.headers.Authorization = 'Bearer ' + token;
        return await api(originalRequest);
      } catch (err) {
        throw err;
      }
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshApi = await axios.post(
        '/api/login',
        { loginType: 'REFRESH_TOKEN' },
        { withCredentials: true },
      );
      const { fetchUser } = useLoginUserStore.getState();
      const { accessToken: newAccessToken } = refreshApi.data;

      setAccessToken(newAccessToken);
      fetchUser(false).catch(() => undefined);

      api.defaults.headers.common['Authorization'] = 'Bearer ' + newAccessToken;
      originalRequest.headers = originalRequest.headers ?? {};
      originalRequest.headers['Authorization'] = 'Bearer ' + newAccessToken;

      processQueue(null, newAccessToken);
      return await api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      endSessionOnce();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  };

  /**
   * HTTP 에러를 처리하고 적절한 사용자 이벤트를 디스패치합니다.
   * 401 인증 오류의 경우 토큰 갱신을 시도하고,
   * 403 권한 오류의 경우 사용자에게 알림을 표시합니다.
   *
   * @param {Object} error - Axios 에러 객체
   * @param {Object} error.config - 원본 요청 설정
   * @param {Object} error.response - HTTP 응답 객체
   * @param {number} error.response.status - HTTP 상태 코드
   * @returns {void}
   */
  const handleErrorEvent = (error: any) => {
    const originalRequest = error.config;
    const applyRefreshToken = originalRequest?.applyRefreshToken === true;
    const applyClientError = originalRequest?.applyClientError === true;
    const statusCode = error.response.status;
    const errorCode = error.response?.data?.errorCode;
    let eventDetail = null;

    switch (statusCode) {
      case 400: // 400 상태코드의 경우에는 각 api 응답 처리에서 직접 처리해야 함.
        break;

      case 401:
        // 401 상태 코드 : 토큰이 만료되어 인증이 필요한 경우 처리
        // 1. 재시도 하지 않은 요청인지 확인 (_retry)
        // 2. 토큰 갱신 적용이 필요한 요청인지 확인 (applyRefreshToken)
        // 3. 로그인 페이지가 아닌 경우에만 처리
        if (
          !originalRequest._retry &&
          applyRefreshToken &&
          !window.location.href.includes('/login')
        ) {
          return retryAuthenticatedRequest(originalRequest);
        }
        break;

      case 403:
        // 403 상태 코드 : 권한이 없거나 변경되어 접근이 거부된 경우 처리
        // 1. 사용자에게 권한 변경 알림
        // 2. 로그인 화면으로 리다이렉션 유도
        // 3. 안전한 서비스 이용을 위한 재인증 요청
        if (errorCode === CONTRACT_EXPOSURE_CHANGED_CODE) {
          eventDetail = {
            title: '계약 정보 변경',
            message:
              '계약 정보가 변경되어 현재 작업을 계속할 수 없습니다.\n다시 로그인해 주세요.',
            submit: '로그인 화면으로',
          };
          break;
        }

        eventDetail = {
          title: '권한이 변경되어 접근할 수 없습니다.',
          message:
            '서비스 이용 중 권한이 변경되어 이 작업을 계속할 수 없습니다.\n안전한 이용을 위해 다시 로그인해 주세요.',
          submit: '로그인 화면으로',
        };
        break;

      case 500:
        eventDetail = {
          title: '서버에서 오류가 발생했습니다.',
          message:
            '잠시 후 다시 시도해 주세요.\n오류가 지속되면 관리자에게 문의해 주세요.',
        };
        break;

      case 502:
        eventDetail = {
          title: '서버가 일시적으로 응답하지 않습니다.',
          message:
            '잠시 후 다시 시도해 주세요.\n오류가 지속되면 관리자에게 문의해 주세요.',
        };
        break;

      case 503:
        eventDetail = {
          title: '현재 서버 점검 또는 과부하로 서비스 이용이 어렵습니다.',
          message: '잠시 후 다시 시도해 주세요.',
        };
        break;

      case 504:
        eventDetail = {
          title: '서버 응답 시간이 초과되었습니다.',
          message:
            '잠시 후 다시 시도해 주세요.\n오류가 지속되면 관리자에게 문의해 주세요.',
        };
        break;

      default:
        eventDetail = {
          title: '알 수 없는 오류가 발생했습니다.',
          message:
            '잠시 후 다시 시도해 주세요.\n오류가 지속되면 관리자에게 문의해 주세요.',
        };
    }

    // 현재는 403 상태 코드만 처리하지만, 필요에 따라 다른 상태 코드에 대한 처리도 추가할 수 있음.
    if (
      eventDetail &&
      (applyClientError || errorCode === CONTRACT_EXPOSURE_CHANGED_CODE)
    ) {
      if (!shouldDispatchClientError(originalRequest, statusCode)) {
        return Promise.reject(error);
      }

      // application:httpClientError 이벤트를 발생시킴
      window.dispatchEvent(
        new CustomEvent('application:httpClientError', {
          detail: { ...eventDetail, statusCode, errorCode },
        }),
      );

      return Promise.reject(error);
    } else {
      // 401, 403 외의 상태 코드에 대한 기본 오류 처리
      // api 단에서 오류처리 수행 가능하도록 함.
      return Promise.reject(error);
    }
  };

  return { handleErrorEvent };
};

/**
 * Axios 인스턴스를 생성하고 기본 설정을 적용합니다.
 * 모든 API 요청에 대한 기본 설정을 포함합니다.
 *
 * @instance
 * @property {string} baseURL - API 서버의 기본 URL (루트 경로 '/')
 * @property {Object} headers - 기본 요청 헤더
 * @property {string} headers.Content-Type - 요청 본문의 미디어 타입 (application/json)
 * @property {Function} validateStatus - HTTP 응답 상태 코드의 유효성을 검사하는 함수
 * @returns {AxiosInstance} 구성된 Axios 인스턴스
 */
const api = axios.create({
  baseURL: '/', // API 서버 주소
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // SSO: httpOnly 쿠키 전송 허용
  validateStatus: function (status) {
    return status >= 200 && status < 300; // 2xx만 정상 응답으로 처리 (이외는 오류)
  },
});

/**
 * 요청 인터셉터 설정
 * 모든 HTTP 요청에 대해 토큰과 사용자 정보를 헤더에 추가합니다.
 *
 * @param {Object} config - Axios 요청 설정 객체
 * @param {Object} config.headers - 요청 헤더
 * @returns {Object} 수정된 요청 설정 객체
 * @throws {Error} 요청 전처리 중 발생한 에러
 */
api.interceptors.request.use(
  (config) => {
    // SSO: Authorization 헤더는 httpOnly 쿠키로 자동 전송됨
    const { user, isSubContractor } = useLoginUserStore.getState();
    const { getSelectedContractNo } = useContractStore.getState();

    // FormData인 경우 Content-Type 헤더 삭제 (axios가 자동으로 multipart/form-data 설정)
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    // 현재 로그인 한 사용자의 회사 정보를 헤더에 추가함.
    if (user && 'coNo' in user) {
      config.headers.CompanyNo = user.coNo;
    }

    // 선택된 계약이 있는 경우 계약 번호 헤더 추가
    const contractNo = getSelectedContractNo();
    if (isSubContractor() && contractNo) {
      config.headers['X-Contract-No'] = contractNo;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * 응답 인터셉터 설정
 * HTTP 응답을 가공하고 에러를 처리합니다.
 *
 * @param {Function} onFulfilled - 성공 응답을 처리하는 콜백 함수
 * @param {Function} onRejected - 실패 응답을 처리하는 콜백 함수
 * @returns {Promise} 처리된 응답 또는 에러
 */
api.interceptors.response.use(
  (response) => {
    // 응답 데이터 가공 (선택 사항)
    return response; // response를 반드시 반환해야 함
  },
  async (error) => {
    if (error.response) {
      const { handleErrorEvent } = setupAxiosInterceptors();
      return handleErrorEvent(error);
    }

    throw error; // 에러를 반드시 반환해야 함
  },
);

export { api };
