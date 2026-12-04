// Zustand Store 관련 타입 정의

import { OrgHierarchy, User } from './auth';
import { MenuItem, Authority, Contract } from './common';

// Token Store
export interface TokenState {
  accessToken: string;
  setAccessToken: (token: string) => void;
  getAccessToken: () => string;
  clearToken: () => void;
}

// Login User Store
export interface LoginUserState {
  user: User | null;
  username: string;
  setUser: (user: User | null) => void;
  isLogin: () => boolean;
  fetchUser: (
    applyRefreshToken?: boolean,
    options?: { skipContracts?: boolean },
  ) => Promise<void>;
  logout: (
    storedLink?: boolean,
    navigate?: (path: string) => void,
  ) => Promise<void>;
  isAdmin: () => boolean;
  isPrimeContractor: () => boolean;
  isSubContractor: () => boolean;
  /** 마스터 여부 (시스템 관리자 또는 M_ prefix 권한 보유) */
  isMaster: () => boolean;
  getOrgHierarchy: () => OrgHierarchy[];
  getOrgByLevel: (level: number) => OrgHierarchy | undefined;
  getCurrentOrg: () => OrgHierarchy | undefined;
  getRootOrg: () => OrgHierarchy | undefined;
  isMyOrgIn: (orgNos: number | number[]) => boolean;
}

// Menu Store
export interface MenuState {
  menu: MenuItem[];
  historyBackUri: string;
  isLoaded: boolean;
  menuVersion: number;
  fetchMenu: (applyRefreshToken?: boolean, force?: boolean) => Promise<void>;
  checkMenuVersion: () => Promise<void>;
  getHistoryBackUri: () => string;
  setHistoryBackUri: (uri: string) => void;
  hasMenuAccess: (pathname: string) => boolean;
}

// Project Store
export interface ProjectInfo {
  name: string;
  value: string;
}

export interface ProjectState {
  project: ProjectInfo;
  setProject: (project: ProjectInfo) => void;
}

// Authority Store
export interface AuthorityState {
  authorities: Record<string, Authority>;
  setAuthorities: (authorities: Record<string, Authority>) => void;
  hasPermission: (authority: string) => boolean;
  getAuthority: (authority: string) => Authority | undefined;
  clearAuthorities: () => void;
}

// Contract Store
export interface ContractState {
  contracts: Contract[];
  selectedContract: Contract | null;
  isLoaded: boolean;
  fetchContracts: (
    applyRefreshToken?: boolean,
    force?: boolean,
  ) => Promise<void>;
  setSelectedContract: (contract: Contract | null) => void;
  getSelectedContract: () => Contract | null;
  getSelectedContractNo: () => number | null;
  clearContracts: () => void;
}

// Login Preference Store
export type LoginSystemType = 'construction' | 'management';
export type LoginUserType = 'general' | 'employee';
export type LoginPreferenceScopeKey = `${LoginSystemType}:${LoginUserType}`;

export interface LoginPreferenceState {
  activeSystem: LoginSystemType;
  loginUserType: LoginUserType;
  savedLoginIds: Partial<Record<LoginPreferenceScopeKey, string>>;
  saveIdPreferences: Partial<Record<LoginPreferenceScopeKey, boolean>>;
  setActiveSystem: (system: LoginSystemType) => void;
  setLoginUserType: (type: LoginUserType) => void;
  getActiveSystem: () => LoginSystemType;
  setSavedLoginId: (
    system: LoginSystemType,
    userType: LoginUserType,
    value: string,
  ) => void;
  getSavedLoginId: (system: LoginSystemType, userType: LoginUserType) => string;
  setSaveIdPreference: (
    system: LoginSystemType,
    userType: LoginUserType,
    value: boolean,
  ) => void;
  getSaveIdPreference: (
    system: LoginSystemType,
    userType: LoginUserType,
  ) => boolean;
}
