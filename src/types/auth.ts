// 인증 관련 타입 정의

import { UserType } from '@/utils/constants';

/** 사용자 유형 */
export type { UserType };

/** 사용자 상태 */
export type UserStatus = 'ACTIVE' | 'LOCKING' | 'DORMANCY' | 'WITHDRAWAL';

/** 조직 계층 정보 */
export interface OrgHierarchy {
  orgNo: number;
  orgName: string;
  orgLevel: number;
}

export interface User {
  userNo?: number;
  userId?: string;
  userName?: string;
  userStatus?: UserStatus;
  userTelNo?: string;
  langCd?: string;
  lastLoginDt?: string;
  coNo?: number;
  orgNo?: number;
  coName?: string;
  profileImgFileId?: string;
  profileBase64?: string;
  userType?: UserType;
  orgHierarchy?: OrgHierarchy[];
  /** 마스터 여부 (시스템 관리자 또는 M_ prefix 권한 보유) */
  master?: boolean;
}

export interface LoginRequest {
  userId: string;
  userPwd?: string;
  loginType?: 'LOGIN' | 'REFRESH_TOKEN';
  refreshToken?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  loginType?: string;
  user: User;
}

export interface TokenInfo {
  accessToken: string;
  refreshToken?: string;
}

export type UserRole = 'ADMIN' | 'USER' | 'MANAGER' | 'SUPERVISOR';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  tokens: TokenInfo | null;
}

/** auth 규칙용 조건 타입 */
export type AuthCondition = boolean | (() => boolean);

/**
 * 권한 규칙 정의
 * - anyOf: 배열 중 하나라도 권한이 있으면 통과
 * - allOf: 배열의 모든 권한이 있어야 통과
 * - not: 배열에 포함된 권한이 하나라도 있으면 실패
 * 예시: { anyOf: ['ROLE_ADMIN', 'MENU_WRITE'] }
 */
export interface AuthRule {
  anyOf?: string[];
  allOf?: string[];
  not?: string[];
  /** 계약 번호 (관리 주체 계약) */
  contractNo?: string | number;
  /** 단일 조건 (false면 권한 검사 전 단계에서 실패) */
  condition?: AuthCondition;
  /** 모든 조건을 만족해야 통과 */
  allConditions?: AuthCondition[];
  /** 하나 이상 조건을 만족하면 통과 */
  anyConditions?: AuthCondition[];
  /** 하나라도 true면 실패 */
  notConditions?: AuthCondition[];
}
