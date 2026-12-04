import 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    applyRefreshToken?: boolean;
    applyClientError?: boolean;
    tabMeta?: {
      isPageTab: boolean;
      isActive: boolean;
      tabId?: string;
    };
  }
}
