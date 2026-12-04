// API 관련 타입 정의

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status?: number;
  success?: boolean;
}

export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string;
}

export interface PaginationResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface PageResponseDto<T> {
  page: number;
  size: number;
  totalCount: number;
  totalPageCount: number;
  content: T[];
  totalElements?: number;
}

export interface UseApiConfig<TData = any> {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS';
  url: string;
  data?: any;
  options?: {
    axios?: Record<string, any>;
    query?: Record<string, any>;
  };
  onSuccess?: (data: TData) => void;
  onError?: (error: any) => void;
  key?: string;
}

export interface ApiParams {
  header?: Record<string, string>;
  param?: Record<string, any>;
  body?: any;
}

export interface ApiOptions {
  axios?: Record<string, any>;
  query?: Record<string, any>;
}

// useApi 훅 반환 타입
export interface UseApiReturn<TData = any> {
  data?: TData;
  isLoading: boolean;
  isPending: boolean;
  isFetching: boolean;
  isSuccess: boolean;
  isError: boolean;
  isRefetching: boolean;
  isStale: boolean;
  isPaused: boolean;
  error: any;
  refetch: () => Promise<{ data?: TData }>;
  mutate?: (data?: any, options?: any) => void;
  mutateAsync?: (data?: any, options?: any) => Promise<TData>;
}

// ========== 결재 관련 타입 ==========

/** 결재 메시지 응답 DTO (모든 메뉴 공통 사용) */
export interface ApprvMsgResponse {
  /** 결재 메시지 번호 */
  apprvMsgNo?: number;
  /** 결재 번호 */
  apprvNo?: number;
  /** 결재 상태 코드 (메시지 작성 시점) */
  apprvStatus?: string;
  /** 결재 상태명 */
  apprvStatusName?: string;
  /** 결재 메시지 */
  apprvMsg?: string;
  /** 메시지 순번 */
  msgSerialNo?: number;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록 일시 */
  regDt?: string;
}

// ========== 파일 관련 타입 ==========

/** 파일 응답 DTO (모든 메뉴 공통 사용) */
export interface FileResponse {
  /** 파일 고유 ID */
  fileNo?: string;
  /** 파일명 */
  fileName?: string;
  /** 원본 파일명 */
  origFileName?: string;
  /** 파일 저장 경로 */
  filePath?: string;
  /** 원본 파일 저장 경로 */
  origFilePath?: string;
  /** 파일 크기 */
  fileSize?: number;
  /** 파일 타입 */
  fileType?: string;
  /** 썸네일 파일 저장 경로 */
  thumbFilePath?: string;
  /** 썸네일 파일 크기 */
  thumbFileSize?: number;
  /** 썸네일 파일 타입 */
  thumbFileType?: string;
  /** 썸네일 이미지 너비 */
  thumbWidth?: number;
  /** 썸네일 이미지 높이 */
  thumbHeight?: number;
  /** 썸네일 생성 여부 */
  thumbYn?: 'Y' | 'N';
  /** 이미지 파일 여부 */
  imageYn?: 'Y' | 'N';
  /** 썸네일 조회 가능 여부 */
  thumbnailAvailableYn?: 'Y' | 'N';
  /** 정렬 순서 */
  sortOrder?: number;
  /** 문서 ID */
  docId?: string;
  /** 링크 여부 */
  linkYn?: 'Y' | 'N';
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록일자 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정일자 */
  modDt?: string;
}

// ========== 위험성평가 관련 타입 ==========

/** 위험성평가 항목 응답 DTO */
export interface RiskAssessItemResponse {
  /** 위험성평가 항목 번호 */
  riskAssessItemNo?: number;
  /** 위험성평가 번호 */
  riskAssessNo?: number;
  /** 공종 아이디 */
  constrTypeId?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업 종류 아이디 */
  workTypeId?: string;
  /** 작업 종류명 */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType?: string;
  /** 작성주체명 */
  writerTypeName?: string;
  /** 유해 위험 요인 */
  hazRiskFctrDesc?: string;
  /** 재해형태 유형 코드 */
  acdntType?: string;
  /** 재해형태 유형 코드명 */
  acdntTypeName?: string;
  /** 평가 수준 코드 */
  evalLevel?: string;
  /** 평가 수준 코드명 */
  evalLevelName?: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc?: string;
  /** 완료 일시 */
  compDt?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 조치책임명 */
  actionUserInfoName?: string;
  /** 검토자 정보 */
  reviewerInfo?: string;
  /** 조치 내용 */
  actionContent?: string;
  /** 조치후 문서 아이디 (조치 후 사진) */
  afterActionDocId?: string;
  /** 조치 후 사진 파일 목록 */
  afterActionFileList?: FileResponse[];
  /** 화면에서 선택 중인 조치 후 사진 (저장 시 업로드, 서버 미전송) */
  afterActionFiles?: (File | FileResponse)[];
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 구분 */
  riskAssessType?: string;
  /** 구분명 */
  riskAssessTypeName?: string;
}

/** 위험성평가 응답 DTO */
export interface RiskAssessResponse {
  /** 위험성평가 번호 */
  riskAssessNo?: number;
  /** 계약번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 평가 구분 코드 */
  riskAssessType?: string;
  /** 평가 구분명 */
  riskAssessTypeName?: string;
  /** 결재자 정보 */
  approverInfo?: string;
  /** 작업 구역 */
  workAreaDesc?: string;
  /** 평가일 (YYYY-MM-DD) */
  riskAssessDate?: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 비고 */
  remark?: string;
  /** 결재 번호 */
  apprvNo?: number;
  /** 결재 상태 코드 */
  apprvStatus?: string;
  /** 결재 상태명 */
  apprvStatusName?: string;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 공종 항목 요약 (예: 골조 외 2종) */
  constrTypeSummary?: string;
  /** 대상 항목 수 */
  targetCount?: number;
  /** 조치 항목 수 */
  actionCount?: number;
  /** 완료 항목 수 */
  doneCount?: number;
  /** 위험성평가 항목 목록 */
  itemList?: RiskAssessItemResponse[];
  /** 결재 메시지 목록 */
  apprvMsgList?: ApprvMsgResponse[];
}

/** 위험성평가 목록 조회 응답 */
export interface RiskAssessListResponse {
  pageInfo: PaginationResponse<RiskAssessResponse>;
  statusCount?: {
    pendingCount?: number;
    approvedCount?: number;
    rejectedCount?: number;
  };
}

/** 위험성평가 등록/수정 요청 */
export interface RiskAssessRequest {
  /** 계약번호 */
  contractNo: string;
  /** 평가 구분 코드 */
  riskAssessType: string;
  /** 결재자 정보 */
  approverInfo?: string;
  /** 작업 구역 */
  workAreaDesc?: string;
  /** 평가일 (YYYY-MM-DD) */
  riskAssessDate: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 비고 */
  remark?: string;
  /** 평가 항목 목록 */
  itemList: RiskAssessItemRequest[];
}

/** 위험성평가 항목 요청 */
export interface RiskAssessItemRequest {
  /** 위험성평가 항목 번호 (수정 시) */
  riskAssessItemNo?: number;
  /** 공종 아이디 */
  constrTypeId: string;
  /** 공종 명 */
  constrTypeName?: string;
  /** 작업 종류 아이디 */
  workTypeId: string;
  /** 작업 종류 명 */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType: string;
  /** 유해 위험 요인 */
  hazRiskFctrDesc: string;
  /** 재해형태 유형 코드 */
  acdntType: string;
  /** 평가 수준 코드 */
  evalLevel: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc: string;
  /** 완료 일시 */
  compDt?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 검토자 정보 */
  reviewerInfo?: string;
}

/** 위험성평가 결재 요청 */
export interface RiskAssessApprvRequest {
  /** 결재 메시지 */
  apprvMsg?: string;
}

// ========== 위험성평가 이행점검 관련 타입 ==========

/** 위험성평가 이행점검 응답 DTO */
export interface RiskAssessActionInspResponse {
  /** 위험성평가 항목 번호 */
  riskAssessItemNo?: number;
  /** 위험성평가 번호 */
  riskAssessNo?: number;
  /** 계약번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 평가구분 */
  riskAssessType?: string;
  /** 평가구분명 */
  riskAssessTypeName?: string;
  /** 작업 구역 */
  workAreaDesc?: string;
  /** 공종 아이디 */
  constrTypeId?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업 종류 아이디 */
  workTypeId?: string;
  /** 작업종류명 */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType?: string;
  /** 작성주체명 */
  writerTypeName?: string;
  /** 재해형태 유형 코드 */
  acdntType?: string;
  /** 재해형태명 */
  acdntTypeName?: string;
  /** 평가 수준 코드 */
  evalLevel?: string;
  /** 평가수준명 */
  evalLevelName?: string;
  /** 유해 위험 요인 */
  hazRiskFctrDesc?: string;
  /** 평가일자 (YYYY-MM-DD) */
  riskAssessDate?: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc?: string;
  /** 완료 예정일 */
  compDt?: string;
  /** 등록자 번호 (위험성평가) */
  regNoRiskAssess?: number;
  /** 등록부서명 (위험성평가) */
  regOrgNameRiskAssess?: string;
  /** 등록 일시 (위험성평가) */
  regDtRiskAssess?: string;
  /** 결재자 정보 */
  approverInfo?: string;
  /** 결재 일시 */
  apprvDt?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 조치책임명 */
  actionUserInfoName?: string;
  /** 검토자 정보 */
  reviewerInfo?: string;
  /** 검토 일시 */
  reviewDt?: string;
  /** 이행점검 상태 코드 */
  actionInspStatus?: string;
  /** 이행점검 상태 코드 명 */
  actionInspStatusName?: string;
  /** 결재 상태 코드 */
  apprvStatus?: string;
  /** 결재 상태명 */
  apprvStatusName?: string;
  /** 이행점검 번호 */
  riskAssessActionInspNo?: number;
  /** 이행점검 내용 */
  actionInspContent?: string;
  /** 조치전 이미지 문서 번호 */
  beforeActionDocId?: string;
  /** 조치후 이미지 문서 번호 */
  afterActionDocId?: string;
  /** 결재 번호 */
  apprvNo?: number;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 조치전 이미지 파일 목록 */
  beforeActionFileList?: FileResponse[];
  /** 조치후 이미지 파일 목록 */
  afterActionFileList?: FileResponse[];
  /** 결재 메시지 목록 */
  apprvMsgList?: ApprvMsgResponse[];
}

/** 위험성평가 이행점검 목록 조회 응답 */
export interface RiskAssessActionInspListResponse {
  pageInfo: PaginationResponse<RiskAssessActionInspResponse>;
  statusCount?: {
    notStartedCount?: number;
    inProgressCount?: number;
    completedCount?: number;
  };
}

// ========== 최초 위험성평가 관련 타입 ==========

/** 최초 위험성평가 항목 응답 DTO */
export interface InitRiskAssessItemResponse {
  /** 최초 위험성평가 항목 번호 */
  initRiskAssessItemNo?: number;
  /** 최초 위험성평가 번호 */
  initRiskAssessNo?: number;
  /** 공종 아이디 */
  constrTypeId?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업 종류 아이디 */
  workTypeId?: string;
  /** 작업 종류명 */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType?: string;
  /** 작성주체명 */
  writerTypeName?: string;
  /** 유해 위험 요인 */
  hazRiskFctrDesc?: string;
  /** 재해형태 유형 코드 */
  acdntType?: string;
  /** 재해형태 유형 코드명 */
  acdntTypeName?: string;
  /** 평가 수준 코드 */
  evalLevel?: string;
  /** 평가 수준 코드명 */
  evalLevelName?: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc?: string;
  /** 완료 예정일 (위험도 상/중 필수) */
  compDt?: string;
  /** 조치자 정보 (위험도 상/중 필수) */
  actionUserInfo?: string;
  /** 조치책임명 */
  actionUserInfoName?: string;
  /** 검토자 정보 (위험도 상/중 필수) */
  reviewerInfo?: string;
  /** 조치 내용 */
  actionContent?: string;
  /** 조치후 문서 아이디 (조치 후 사진) */
  afterActionDocId?: string;
  /** 조치 후 사진 파일 목록 */
  afterActionFileList?: FileResponse[];
  /** 화면에서 선택 중인 조치 후 사진 (저장 시 업로드, 서버 미전송) */
  afterActionFiles?: (File | FileResponse)[];
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
}

/** 최초 위험성평가 응답 DTO */
export interface InitRiskAssessResponse {
  /** 최초 위험성평가 번호 */
  initRiskAssessNo?: number;
  /** 계약번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 결재자 정보 */
  approverInfo?: string;
  /** 작업 구역 */
  workAreaDesc?: string;
  /** 평가일 (YYYY-MM-DD) */
  riskAssessDate?: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 결재 번호 */
  apprvNo?: number;
  /** 결재 상태 코드 */
  apprvStatus?: string;
  /** 결재 상태명 */
  apprvStatusName?: string;
  /** 결재일시 */
  apprvDt?: string;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록부서명 */
  regName?: string;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 공종 표시용 (예: 골조 외 2종) */
  constrTypesDisplay?: string;
  /** 최초 위험성평가 항목 목록 */
  risksList?: InitRiskAssessItemResponse[];
  /** 결재 메시지 목록 */
  apprvMsgList?: ApprvMsgResponse[];
}

/** 최초 위험성평가 목록 응답 */
export interface InitRiskAssessListResponse {
  content: InitRiskAssessResponse[];
  totalCount: number;
}

/** 최초 위험성평가 상태별 건수 응답 */
export interface InitRiskAssessStatusCountResponse {
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
}

/** 최초 위험성평가 등록/수정 요청 */
export interface InitRiskAssessRequest {
  /** 계약번호 */
  contractNo: string;
  /** 결재자 정보 */
  approverInfo?: string;
  /** 작업 구역 */
  workAreaDesc?: string;
  /** 평가일 (YYYY-MM-DD) */
  riskAssessDate?: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 평가 항목 목록 */
  risksList: InitRiskAssessItemRequest[];
}

/** 최초 위험성평가 항목 요청 */
export interface InitRiskAssessItemRequest {
  /** 최초 위험성평가 항목 번호 (수정 시) */
  initRiskAssessItemNo?: number;
  /** 공종 아이디 */
  constrTypeId?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업 종류 아이디 */
  workTypeId?: string;
  /** 작업 종류명 */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType: string;
  /** 유해 위험 요인 */
  hazRiskFctrDesc: string;
  /** 재해형태 유형 코드 */
  acdntType: string;
  /** 평가 수준 코드 */
  evalLevel: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc: string;
  /** 완료 예정일 (위험도 상/중 필수) */
  compDt?: string;
  /** 조치자 정보 (위험도 상/중 필수) */
  actionUserInfo?: string;
  /** 검토자 정보 (위험도 상/중 필수) */
  reviewerInfo?: string;
}

/** 최초 위험성평가 항목 에러 타입 */
export interface InitRiskAssessItemError {
  constrTypeId?: string;
  workTypeId?: string;
  writerType?: string;
  hazRiskFctrDesc?: string;
  acdntType?: string;
  evalLevel?: string;
  safetyHealthMsrsDesc?: string;
  compDt?: string;
  actionUserInfo?: string;
  reviewerInfo?: string;
}

/** 최초 위험성평가 엑셀 업로드 항목 */
export interface InitRiskAssessExcelItem {
  /** 행 번호 */
  rowNum?: number;
  /** 공종명 (텍스트 입력) */
  constrTypeName?: string;
  /** 작업종류명 (텍스트 입력) */
  workTypeName?: string;
  /** 작성주체 코드 */
  writerType?: string;
  /** 작성주체명 (표시용) */
  writerTypeName?: string;
  /** 유해위험요인 */
  hazRiskFctrDesc?: string;
  /** 재해형태 코드 */
  acdntType?: string;
  /** 평가수준 코드 */
  evalLevel?: string;
  /** 안전보건대책 */
  safetyHealthMsrsDesc?: string;
  /** 완료 예정일 (위험도 상/중 필수) */
  compDt?: string;
  /** 조치자 정보 (위험도 상/중 필수) */
  actionUserInfo?: string;
  /** 조치책임명 (표시용) */
  actionUserInfoName?: string;
  /** 검토자 정보 (위험도 상/중 필수) */
  reviewerInfo?: string;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 공종 ID (변환 후) */
  constrTypeId?: string;
  /** 작업종류 ID (변환 후) */
  workTypeId?: string;
  /** 재해형태 코드명 (표시용) */
  acdntTypeName?: string;
  /** 평가수준 코드명 (표시용) */
  evalLevelName?: string;
}

/** 최초 위험성평가 엑셀 업로드 응답 */
export interface InitRiskAssessExcelUploadResponse {
  /** 전체 행 수 */
  totalRowCount: number;
  /** 성공 행 수 */
  successRowCount: number;
  /** 실패 행 수 */
  failRowCount: number;
  /** 성공 데이터 목록 */
  dataList: InitRiskAssessExcelItem[];
  /** 에러 데이터 목록 */
  errorList: InitRiskAssessExcelItem[];
  /** 실패 엑셀 문서 ID (실패건 있을 때만) */
  failedDocId?: string;
}

// ========== 사용자 관리 관련 타입 ==========

/** 사용자 권한 응답 DTO */
export interface UserAuthResponse {
  /** 권한 코드 */
  authCd?: string;
  /** 권한명 */
  authName?: string;
  /** 코드 (대체 필드) */
  cd?: string;
  /** 코드명 (대체 필드) */
  cdNm?: string;
}

/** 사용자 응답 DTO */
export interface UserResponse {
  /** 사용자 번호 */
  userNo?: number;
  /** 사용자 아이디 */
  userId?: string;
  /** 사용자명 */
  userName?: string;
  /** 사용자 연락처 */
  userTelNo?: string;
  /** 사용자 비밀번호 */
  userPwd?: string;
  /** 조직 번호 */
  orgNo?: number | null;
  /** 조직명 */
  orgName?: string;
  /** 권한명 (목록용) */
  authName?: string;
  /** 권한 목록 */
  authList?: UserAuthResponse[];
  /** 담당자명 */
  managerName?: string;
  /** 담당자 직급 */
  managerPosition?: string;
  /** 담당자 연락처 */
  managerTelNo?: string;
  /** 담당자 이메일 */
  managerEmail?: string;
  /** 등록일시 */
  regDt?: string;
}

/** 사용자 목록 조회 응답 */
export interface UserListResponse {
  /** 사용자 목록 */
  content: UserResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 셀렉트 옵션 타입 */
export interface SelectOption {
  /** 값 */
  value: string | number;
  /** 라벨 */
  label: string;
}

// ========== 관리자 관리 관련 타입 ==========

/** 관리자 응답 DTO */
export interface AdminResponse {
  /** 사용자 번호 */
  userNo?: number;
  /** 사용자 아이디 (이메일) */
  userId?: string;
  /** 관리자명 */
  userName?: string;
  /** 사용자 비밀번호 */
  userPwd?: string;
  /** 조직 번호 */
  orgNo?: number | null;
  /** 조직명 */
  orgName?: string;
  /** 권한명 (목록용) */
  authName?: string;
  /** 권한 목록 */
  authList?: UserAuthResponse[];
  /** 등록일시 */
  regDt?: string;
}

/** 관리자 목록 조회 응답 */
export interface AdminListResponse {
  /** 관리자 목록 */
  content: AdminResponse[];
  /** 전체 개수 */
  totalCount: number;
}

// ========== 안전보건경영방침 관련 타입 ==========

/** 첨부파일 응답 DTO */
export interface AttachFileResponse {
  /** 파일 번호 */
  fileNo?: number;
  /** 문서 ID */
  docId?: string;
  /** 파일 문서 ID */
  fileDocId?: string;
  /** 원본 파일명 */
  orgFileNm?: string;
  /** 저장 파일명 */
  saveFileNm?: string;
  /** 파일 경로 */
  filePath?: string;
  /** 파일 크기 */
  fileSize?: number;
  /** 파일 확장자 */
  fileExt?: string;
  /** 삭제 여부 */
  deletedYn?: 'Y' | 'N';
  /** 파일 객체 (업로드 시) */
  file?: File;
}

/** 안전보건경영방침 응답 DTO */
export interface SafetyHealthMgtPolicyResponse {
  /** 안전보건경영방침 번호 */
  safetyHealthMgtPolicyNo?: number;
  /** 첨부 문서 ID */
  attachDocId?: string;
  /** 첨부파일 목록 */
  attachFileList?: AttachFileResponse[];
  /** 등록자명 */
  regName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 수정일시 */
  modDt?: string;
}

/** 안전보건관리계획서 폼 데이터 */
export interface SafetyHealthPlanFormData {
  /** 문서제목 */
  planName?: string;
  /** 유형 */
  planType?: string;
  /** 본부 */
  hq?: string;
  /** 처(단) */
  offic?: string;
  /** 부 */
  dept?: string;
  /** 적용범위 */
  applyScope?: string;
  /** 첨부파일 ID */
  docId?: string | null;
  /** 첨부파일명 */
  fileDocNm?: string;
  /** 파일 업로드 */
  file?: File[] | null;
  /** 내용 */
  planContent?: string;
  /** 비고 */
  remark?: string;
  /** 등록자 */
  rgtrInfo?: string;
  /** 등록일시 */
  regDt?: string;
  /** 조직 번호 */
  orgNo?: number | null;
}

/** 조직 옵션 타입 */
export interface OrgOption {
  /** 조직 번호 */
  orgNo: number;
  /** 조직명 */
  orgName: string;
}

// ========== 비상모의훈련 관련 타입 ==========

/** 비상모의훈련 파일 정보 */
export interface EmergencyTrainingFileInfo {
  /** 파일 번호 */
  fileNo?: string;
  /** 문서 ID */
  docId?: string;
  /** 원본 파일명 */
  origFileName?: string;
  /** 저장 파일명 */
  saveFileName?: string;
  /** 파일 경로 */
  filePath?: string;
  /** 파일 크기 */
  fileSize?: number;
  /** 파일 확장자 */
  fileExt?: string;
}

/** 비상모의훈련 응답 DTO */
export interface EmergencyTrainingResponse {
  /** 비상모의훈련 번호 */
  emergencyTrainingNo?: number;
  /** 계약 번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 훈련일 */
  trainingDate?: string;
  /** 훈련시간 */
  trainingTime?: string;
  /** 비상모의훈련 구분 코드 */
  emergencyTrainingSection?: string;
  /** 비상모의훈련 구분명 */
  emergencyTrainingSectionName?: string;
  /** 비상모의훈련 유형 코드 */
  emergencyTrainingType?: string;
  /** 비상모의훈련 유형명 */
  emergencyTrainingTypeName?: string;
  /** 장소 */
  place?: string;
  /** 훈련대상 */
  trainingTarget?: string;
  /** 훈련명 */
  trainingName?: string;
  /** 목적 및 내용/결과 */
  purposeContent?: string;
  /** 사진대지 문서 ID */
  photoAttachDocId?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 사진 파일 목록 */
  photoFileInfos?: EmergencyTrainingFileInfo[];
  /** 첨부 파일 목록 */
  attachFileInfos?: EmergencyTrainingFileInfo[];
}

/** 비상모의훈련 목록 조회 응답 */
export interface EmergencyTrainingListResponse {
  /** 비상모의훈련 목록 */
  content: EmergencyTrainingResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 비상모의훈련 폼 데이터 */
export interface EmergencyTrainingFormData {
  /** 비상모의훈련 번호 */
  emergencyTrainingNo?: number | null;
  /** 계약 번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 훈련일 */
  trainingDate?: string;
  /** 훈련시간 */
  trainingTime?: string;
  /** 비상모의훈련 구분 코드 */
  emergencyTrainingSection?: string;
  /** 비상모의훈련 구분명 */
  emergencyTrainingSectionName?: string;
  /** 비상모의훈련 유형 코드 */
  emergencyTrainingType?: string;
  /** 비상모의훈련 유형명 */
  emergencyTrainingTypeName?: string;
  /** 장소 */
  place?: string;
  /** 훈련대상 */
  trainingTarget?: string;
  /** 훈련명 */
  trainingName?: string;
  /** 목적 및 내용/결과 */
  purposeContent?: string;
  /** 사진대지 문서 ID */
  photoAttachDocId?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 사진 파일 목록 */
  photoFileInfos?: (EmergencyTrainingFileInfo | File)[];
  /** 첨부 파일 목록 */
  attachFileInfos?: (EmergencyTrainingFileInfo | File)[];
  /** 새 사진 파일 목록 */
  newPhotoFiles?: (EmergencyTrainingFileInfo | File)[];
  /** 새 첨부 파일 목록 */
  newAttachFiles?: (EmergencyTrainingFileInfo | File)[];
}

// ========== 관계수급인 시정조치 관련 타입 ==========

/** 시정조치 파일 정보 */
export interface CorrActionFileInfo {
  /** 파일 번호 */
  fileNo?: string;
  /** 문서 ID */
  docId?: string;
  /** 원본 파일명 */
  origFileName?: string;
  /** 저장 파일명 */
  saveFileName?: string;
  /** 파일 경로 */
  filePath?: string;
  /** 파일 크기 */
  fileSize?: number;
  /** 파일 확장자 */
  fileExt?: string;
  /** 삭제 여부 */
  deletedYn?: 'Y' | 'N';
}

/** 시정조치 조치결과 응답 DTO */
export interface CorrActionResultResponse {
  /** 조치 내용 */
  actionContent?: string;
  /** 조치 문서 ID */
  actionDocId?: string;
  /** 조치 파일 목록 */
  actionFileList?: CorrActionFileInfo[];
  /** 조치 등록 일자 */
  actionRegDate?: string;
  /** 조치 등록 시간 */
  actionRegTime?: string;
}

/** 관계수급인 시정조치 응답 DTO */
export interface SubCntrCorrActionResponse {
  /** 시정조치 번호 */
  subCntrCorrActionNo?: number;
  /** 계약 번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 점검일 */
  inspDate?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 확인자 정보 */
  reviewerInfo?: string;
  /** 조치기한 */
  actionDate?: string;
  /** 시정조치 유형 코드 */
  corrActionType?: string;
  /** 시정조치 유형명 */
  corrActionTypeName?: string;
  /** 조치요구사항 */
  actionReqContent?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 첨부파일 목록 */
  attachFileList?: CorrActionFileInfo[];
  /** 조치 상태 코드 */
  actionStatus?: string;
  /** 조치 상태명 */
  actionStatusName?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 조치 결과 */
  result?: CorrActionResultResponse;
}

/** 관계수급인 시정조치 목록 조회 응답 */
export interface SubCntrCorrActionListResponse {
  /** 시정조치 목록 */
  content: SubCntrCorrActionResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 관계수급인 시정조치 상태별 건수 응답 */
export interface SubCntrCorrActionStatusCountResponse {
  /** 접수 전 건수 */
  beforeActionCount: number;
  /** 접수 건수 */
  receivedCount: number;
  /** 완료 건수 */
  completedCount: number;
}

/** 관계수급인 시정조치 폼 데이터 */
export interface SubCntrCorrActionFormData {
  /** 시정조치 번호 */
  subCntrCorrActionNo?: number | null;
  /** 계약 번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 점검일 */
  inspDate?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 확인자 정보 */
  reviewerInfo?: string;
  /** 조치기한 */
  actionDate?: string;
  /** 시정조치 유형 코드 */
  corrActionType?: string;
  /** 시정조치 유형명 */
  corrActionTypeName?: string;
  /** 조치요구사항 */
  actionReqContent?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 첨부파일 목록 */
  attachFileList?: CorrActionFileInfo[];
  /** 조치 상태 코드 */
  actionStatus?: string;
  /** 조치 상태명 */
  actionStatusName?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 조치 결과 */
  result?: CorrActionResultResponse | null;
  /** 새 첨부파일 (등록 모드용) */
  file?: File | null;
  /** 기존 첨부파일 목록 */
  fileList?: CorrActionFileInfo[];
  /** 수정 시 파일 변경 목록 */
  newAttachFiles?: (CorrActionFileInfo | File)[];
  /** 조치사항 내용 */
  actionContent?: string;
  /** 조치 등록 일자 */
  actionRegDate?: string;
  /** 조치 등록 시간 */
  actionRegTime?: string;
  /** 새 조치 이미지 */
  newActionFiles?: (CorrActionFileInfo | File)[];
  /** 기존 조치 이미지 목록 */
  actionFileList?: CorrActionFileInfo[];
}

/** ActionInfo 컴포넌트 Props */
export interface ActionInfoProps {
  /** 타입 (create: 등록, view: 조회) */
  type?: 'create' | 'view';
  /** 폼 데이터 (create 모드) */
  form?: {
    data: SubCntrCorrActionFormData;
    error: Record<string, string>;
    update: (key: string, value: unknown) => void;
  };
  /** 조회 데이터 (view 모드) */
  data?: CorrActionResultResponse;
  /** 파일 상세 모달 열기 상태 설정 함수 */
  setIsFileModalOpen?: (open: boolean) => void;
  /** 기본 접힘 여부 */
  folded?: boolean;
  /** 취소 핸들러 */
  onCancel?: () => void;
  /** 파일 설정 함수 */
  setFiles?: (files: (CorrActionFileInfo | File)[]) => void;
}

// ========== 합동안전보건점검 관련 타입 ==========

/** 합동안전보건점검 조치 항목 응답 DTO */
export interface JointSafetyHealthInspActionResponse {
  /** 합동안전보건점검 조치 번호 */
  jointSafetyHealthInspActionNo?: number;
  /** 합동안전보건점검 번호 */
  jointSafetyHealthInspNo?: number;
  /** 점검 결과 (GOOD: 양호, BAD: 미흡) */
  inspResult?: string;
  /** 점검 내용 */
  inspContent?: string;
  /** 점검 문서 ID */
  inspDocId?: string;
  /** 점검 파일 목록 */
  inspFileList?: FileResponse[];
  /** 개선 기한 */
  improveDate?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 조치 상태 (IN_PROGRESS: 진행중, COMPLETED: 완료) */
  actionStatus?: string;
  /** 조치 상태명 */
  actionStatusName?: string;
  /** 개선 대책 */
  improveMsrsDesc?: string;
  /** 개선 문서 ID */
  improveDocId?: string;
  /** 개선 파일 목록 */
  improveFileList?: FileResponse[];
  /** 조치 등록일 */
  actionRegDt?: string;
  /** 조치일 */
  actionDt?: string;
  /** 저장 타입 (I: 신규, U: 수정, D: 삭제) - 프론트엔드 전용 */
  saveType?: 'I' | 'U' | 'D';
  /** 새 점검 파일 (등록/수정 시 사용) - 프론트엔드 전용 */
  newInspFiles?: FileResponse[];
}

/** 합동안전보건점검 응답 DTO */
export interface JointSafetyHealthInspResponse {
  /** 합동안전보건점검 번호 */
  jointSafetyHealthInspNo?: number;
  /** 계약번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 점검 상태 (IN_PROGRESS: 진행중, COMPLETED: 완료) */
  inspStatus?: string;
  /** 점검 상태명 */
  inspStatusName?: string;
  /** 점검명 */
  inspName?: string;
  /** 점검일 */
  inspDate?: string;
  /** 검토자 정보 */
  reviewerInfo?: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 조치 항목 목록 */
  actions?: JointSafetyHealthInspActionResponse[];
  /** 미흡 건수 (목록 조회용) */
  badCount?: number;
  /** 조치완료 건수 (목록 조회용) */
  actionCompletedCount?: number;
  /** 미조치 건수 (목록 조회용) */
  beforeActionCount?: number;
}

/** 합동안전보건점검 조치 항목 에러 타입 */
export interface JointSafetyHealthInspActionError {
  inspResult?: string;
  inspContent?: string;
  inspDocId?: string;
  improveDate?: string;
  actionUserInfo?: string;
}

/** 합동안전보건점검 등록/수정 요청 */
export interface JointSafetyHealthInspRequest {
  /** 계약번호 */
  contractNo: number;
  /** 점검명 */
  inspName: string;
  /** 점검일 */
  inspDate: string;
  /** 검토자 정보 */
  reviewerInfo?: string | null;
  /** 참여자 정보 */
  participantInfo?: string | null;
  /** 조치 항목 목록 */
  actions: JointSafetyHealthInspActionRequest[];
}

/** 합동안전보건점검 조치 항목 요청 */
export interface JointSafetyHealthInspActionRequest {
  /** 합동안전보건점검 조치 번호 (수정 시) */
  jointSafetyHealthInspActionNo?: number | null;
  /** 점검 결과 (GOOD: 양호, BAD: 미흡) */
  inspResult: string;
  /** 점검 내용 */
  inspContent: string;
  /** 점검 문서 ID */
  inspDocId?: string | null;
  /** 개선 기한 */
  improveDate?: string | null;
  /** 조치자 정보 */
  actionUserInfo?: string | null;
  /** 저장 타입 (I: 신규, U: 수정, D: 삭제) */
  saveType?: 'I' | 'U' | 'D' | null;
}

/** 합동안전보건점검 개선조치 결과 요청 */
export interface JointSafetyHealthInspActionResultRequest {
  /** 개선 대책 */
  improveMsrsDesc: string;
  /** 개선 문서 ID */
  improveDocId?: string | null;
}

// 작업중지권 목록 응답
export interface StopWorkAuthResponse {
  stopWorkAuthNo: number; // 작업중지권 번호
  contractName: string; // 계약명
  reportDt: string; // 신고일시
  place: string; // 장소
  stopWorkContent: string; // 작업중지 내용
  reporterInfo: string; // 신고자 정보
  actionResult: string; // 조치결과 코드
  actionResultName: string; // 조치결과명
}

// 작업중지권 조치 내역
export interface StopWorkAuthAction {
  stopWorkAuthActionNo: number; // 조치 번호
  actionDt: string; // 조치일시
  actionUserInfo: string; // 조치자 정보
  actionResult: string; // 조치결과 코드 (ADOPTED/NOT_ADOPTED/NONE)
  actionResultName: string; // 조치결과명
  actionResultContent: string; // 조치내용
  actionDocId: string; // 조치 첨부파일 문서ID
}

// 작업중지권 상세 응답
export interface StopWorkAuthDetailResponse {
  stopWorkAuthNo: number; // 작업중지권 번호
  contractNo: number; // 계약 번호
  contractName: string; // 계약명
  reportDt: string; // 신고일시
  place: string; // 장소
  stopWorkContent: string; // 작업중지 내용
  reporterInfo: string; // 신고자 정보
  stopWorkDocId: string; // 신고 첨부파일 문서ID
  regNo: number; // 등록자 번호
  regOrgName: string; // 등록부
  regDt: string; // 등록일시
  actions: StopWorkAuthAction[]; // 조치 내역 목록
}

// 작업중지권 목록 응답
export interface StopWorkAuthListResponse {
  page: number; // 페이지 번호
  size: number; // 페이지 크기
  totalCount: number; // 전체 개수
  totalPageCount: number; // 전체 페이지 수
  content: StopWorkAuthResponse[]; // 목록
  noneCount: number; // 확인 전 개수
  adoptedCount: number; // 채택 개수
  notAdoptedCount: number; // 미채택 개수
}

// 작업중지권 상세 폼 데이터
export interface StopWorkAuthDetailFormData {
  // 작업중지권 정보 (읽기 전용)
  contractNo: number | null; // 계약 번호
  contractName: string; // 계약명
  reportDt: string; // 신고일시
  place: string; // 장소
  stopWorkContent: string; // 내용
  reporterInfo: string; // 신고자
  stopWorkDocId: string; // 신고 첨부파일 문서ID
  regOrgName: string; // 등록부
  regDt: string; // 등록일시

  // 확인·조치 내용 (입력 가능)
  actionDate: string; // 조치일
  actionTime: string; // 조치시간
  actionUserInfo: string; // 조치자
  actionResult: string; // 조치결과 (ADOPTED/NOT_ADOPTED)
  actionResultContent: string; // 조치 내용
  actionDocId: string; // 조치 첨부파일 문서ID
  file: File[] | null; // 파일 업로드
}

// ======================== 재난대응조직 (Disaster Response Organization) ========================

// 재난대응조직 파일 정보
export interface DisasterResponseOrgFileInfo {
  fileNo: number;
  docId: string;
  fileNm: string;
  fileSize: number;
  fileExt: string;
}

// 비상연락망 아이템
export interface EmergencyContactItem {
  id?: number; // 행 식별용 (프론트 전용)
  emergencyContactType: string; // 비상연락망유형코드 (max 20)
  emergencyContactTypeName?: string; // 비상연락망유형명 (조회 시 포함)
  position: string; // 직위 (max 30)
  name: string; // 성명 (max 30)
  emergencyTelNo: string; // 비상연락처 (max 30)
  remark?: string; // 비고 (max 30)
}

// 구성기준 및 임무 아이템
export interface CriteriaDutyItem {
  id?: number; // 행 식별용 (프론트 전용)
  orgCriteriaType: string; // 조직구성기준유형코드 (max 20)
  orgCriteriaTypeName?: string; // 조직구성기준유형명 (조회 시 포함)
  respInfo: string; // 책임자정보 (max 500)
  duty: string; // 임무 (max 500)
  remark?: string; // 비고 (max 500)
}

// 재난대응조직 요청 DTO
export interface DisasterResponseOrgRegDto {
  attachDocId?: string; // 첨부파일 문서ID
  emergencyContacts?: EmergencyContactItem[]; // 비상연락망 목록
  criteriaDuties?: CriteriaDutyItem[]; // 구성기준 및 임무 목록
}

// 재난대응조직 응답 DTO
export interface DisasterResponseOrgResDto {
  disasterResponseOrgNo: number; // 재난대응조직번호
  attachDocId?: string; // 첨부파일 문서ID
  attachFileInfos: DisasterResponseOrgFileInfo[]; // 첨부파일 정보 목록
  emergencyContacts: EmergencyContactItem[]; // 비상연락망 목록
  criteriaDuties: CriteriaDutyItem[]; // 구성기준 및 임무 목록
  regDt: string; // 등록일시
  modDt?: string; // 수정일시
}

// 재난대응조직 폼 데이터 (프론트엔드 전용)
export interface DisasterOrgFormData {
  disasterResponseOrgNo: number | null;
  attachDocId: string;
  regDt: string;
  modDt: string;
  file: File[] | null;
  emergencyContacts: EmergencyContactItem[];
  criteriaDuties: CriteriaDutyItem[];
}

// Legacy 타입 별칭 (하위 호환성)
export type OrgCriteriaDutyItem = CriteriaDutyItem;

// ======================== 순회점검 (Round Inspection) ========================

/** 순회점검 파일 정보 */
export interface RoundInspFileInfo {
  /** 파일 번호 */
  fileNo?: string;
  /** 문서 ID */
  docId?: string;
  /** 원본 파일명 */
  origFileName?: string;
  /** 저장 파일명 */
  saveFileName?: string;
  /** 파일 경로 */
  filePath?: string;
  /** 파일 크기 */
  fileSize?: number;
  /** 파일 확장자 */
  fileExt?: string;
  /** 삭제 여부 */
  deletedYn?: 'Y' | 'N';
  /** 파일 객체 (신규 업로드 시) */
  file?: File;
  /** 파일 이름 (신규 업로드 시) */
  name?: string;
}

/** 순회점검 점검·개선 항목 */
export interface RoundInspImproveItem {
  /** 점검·개선 항목 번호 (PK) */
  roundInspImproveNo?: number | null;
  /** 점검 결과 */
  inspResult?: 'GOOD' | 'BAD' | '';
  /** 조치 상태 */
  actionStatus?: 'COMPLETED' | '';
  /** 점검 내용 (프론트용) */
  inspContent?: string;
  /** 개선 내용 (백엔드 필드명) */
  improveContent?: string;
  /** 점검 첨부파일 문서 ID */
  inspDocId?: string;
  /** 개선 기한 */
  improveDate?: string;
  /** 조치자 정보 */
  actionUserInfo?: string;
  /** 점검 첨부파일 목록 */
  inspFileList?: RoundInspFileInfo[];
  /** 신규 점검 첨부파일 목록 */
  newInspFiles?: RoundInspFileInfo[];
  /** 저장 타입 (I: 신규, U: 수정, D: 삭제) */
  saveType?: 'I' | 'U' | 'D';
  /** 개선 대책 */
  improveActionContent?: string;
  /** 개선 이미지 문서 ID */
  improveDocId?: string;
  /** 조치 등록일 */
  actionRegDt?: string;
  /** 조치 상태명 */
  actionStatusName?: string;
}

/** 순회점검 API 응답 (상세) */
export interface RoundInspResponse {
  /** 순회점검 번호 (PK) */
  roundInspNo?: number | null;
  /** 계약 번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 회사명 */
  coName?: string;
  /** 점검 상태 (IN_PROGRESS: 진행중, COMPLETED: 완료) */
  inspStatus?: 'IN_PROGRESS' | 'COMPLETED' | '';
  /** 점검 상태명 */
  inspStatusName?: string;
  /** 점검명 */
  inspName?: string;
  /** 점검일 */
  inspDate?: string;
  /** 검토자 정보 */
  reviewerInfo?: string;
  /** 참여자 정보 */
  participantInfo?: string;
  /** 등록자명 */
  regName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 점검·개선 항목 목록 */
  improves?: RoundInspImproveItem[];
}

/** 순회점검 API 응답 (목록 아이템) */
export interface RoundInspListItem {
  /** 순회점검 번호 (PK) */
  roundInspNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 점검명 */
  inspName?: string;
  /** 점검일 */
  inspDate?: string;
  /** 미흡 건수 */
  badCount?: number;
  /** 조치 완료 건수 */
  actionCompletedCount?: number;
  /** 미조치 건수 */
  beforeActionCount?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록일 */
  regDt?: string;
  /** 점검 상태명 */
  inspStatusName?: string;
}

/** 순회점검 목록 API 응답 */
export interface RoundInspListResponse {
  content: RoundInspListItem[];
  totalCount: number;
}

/** 순회점검 폼 데이터 (등록/수정) */
export interface RoundInspFormData {
  roundInspNo?: number | null;
  contractNo?: string;
  contractName?: string;
  inspStatus?: 'IN_PROGRESS' | 'COMPLETED' | '';
  inspStatusName?: string;
  inspName?: string;
  inspDate?: string;
  reviewerInfo?: string;
  participantInfo?: string;
  regName?: string;
  regDt?: string;
}

/** 개선조치 입력 데이터 */
export interface RoundInspCorrectiveActionData {
  /** 개선 대책 */
  improveActionContent: string;
  /** 개선 이미지 파일 목록 */
  newImproveFiles: RoundInspFileInfo[];
}

/** 순회점검 점검·개선 항목 에러 */
export interface RoundInspImproveError {
  [key: string]: string | undefined;
  inspResult?: string;
  inspContent?: string;
  improveDate?: string;
  actionUserInfo?: string;
  inspDocId?: string;
}

// ========== 안전보건교육 관련 타입 ==========

/** 안전보건교육 참석자 응답 DTO */
export interface SafetyHealthEduAttendeeResponse {
  /** 안전보건교육 참석자 번호 */
  safetyHealthEduAttendeeNo?: number;
  /** 안전보건교육 번호 */
  safetyHealthEduNo?: number;
  /** 업체명 */
  coName?: string;
  /** 직종명 */
  occupationName?: string;
  /** 참석자명 */
  attendeeName?: string;
}

/** 안전보건교육 응답 DTO */
export interface SafetyHealthEduResponse {
  /** 안전보건교육 번호 */
  safetyHealthEduNo?: number;
  /** 계약번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 교육과정 코드 */
  eduCourseType?: string;
  /** 교육과정명 */
  eduCourseTypeName?: string;
  /** 교육명 */
  eduName?: string;
  /** 대상 코드 */
  eduTargetType?: string;
  /** 대상명 */
  eduTargetTypeName?: string;
  /** 개별교육 유형 코드 */
  indivEduType?: string;
  /** 개별교육 유형명 */
  indivEduTypeName?: string;
  /** 개별 교육내용 */
  indivEduContent?: string;
  /** 교육장소 */
  eduPlace?: string;
  /** 교육일 */
  eduDate?: string;
  /** 교육시작시간 */
  eduStartTime?: string;
  /** 교육종료시간 */
  eduEndTime?: string;
  /** 교육시간(분) */
  eduTimeMin?: number;
  /** 강사정보 */
  instructorInfo?: string;
  /** 참석인원 */
  attendeeCnt?: number;
  /** 교육내용 */
  eduContent?: string;
  /** 사진첨부 문서 ID */
  photoAttachDocId?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 참석자서명 문서 ID */
  attendeeSignDocId?: string;
  /** 삭제여부 */
  delYn?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 참석자 목록 */
  attendeeList?: SafetyHealthEduAttendeeResponse[];
  /** 사진첨부 파일 목록 */
  photoAttachFileList?: AttachFileResponse[];
  /** 첨부 파일 목록 */
  attachFileList?: AttachFileResponse[];
  /** 참석자서명 파일 목록 */
  attendeeSignFileList?: AttachFileResponse[];
}

/** 안전보건교육 목록 조회 응답 */
export interface SafetyHealthEduListResponse {
  /** 안전보건교육 목록 */
  content: SafetyHealthEduResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 안전보건교육 참석자 등록 요청 */
export interface SafetyHealthEduAttendeeRequest {
  /** 안전보건교육 참석자 번호 (수정 시 사용) */
  safetyHealthEduAttendeeNo?: number;
  /** 안전보건교육 번호 (FK) */
  safetyHealthEduNo?: number;
  /** 업체명 */
  coName?: string;
  /** 직종명 */
  occupationName?: string;
  /** 참석자명 */
  attendeeName: string;
}

/** 안전보건교육 등록/수정 요청 */
export interface SafetyHealthEduRequest {
  /** 안전보건교육 번호 (수정 시) */
  safetyHealthEduNo?: number;
  /** 계약번호 */
  contractNo: number;
  /** 교육과정유형 코드 */
  eduCourseType: string;
  /** 교육대상유형 코드 */
  eduTargetType: string;
  /** 개별교육유형 코드 */
  indivEduType?: string;
  /** 교육장소 */
  eduPlace?: string;
  /** 교육일 */
  eduDate: string;
  /** 교육시작시간 */
  eduStartTime: string;
  /** 교육종료시간 */
  eduEndTime?: string;
  /** 강사정보 */
  instructorInfo?: string;
  /** 교육시간(분) */
  eduTimeMin?: number;
  /** 교육명 */
  eduName?: string;
  /** 참석인원 */
  attendeeCnt?: number;
  /** 교육내용 */
  eduContent?: string;
  /** 개별 교육내용 */
  indivEduContent?: string;
  /** 사진첨부 문서 ID */
  photoAttachDocId?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 참석자서명 문서 ID */
  attendeeSignDocId?: string;
  /** 참석자 목록 */
  attendeeList?: SafetyHealthEduAttendeeRequest[];
}

/** 안전보건교육 폼 데이터 */
export interface SafetyHealthEduFormData {
  /** 안전보건교육 번호 */
  safetyHealthEduNo?: number | null;
  /** 계약번호 */
  contractNo?: string;
  /** 계약명 */
  contractName?: string;
  /** 교육과정 코드 */
  eduCourseType?: string;
  /** 교육과정명 */
  eduCourseTypeName?: string;
  /** 대상 코드 */
  eduTargetType?: string;
  /** 대상명 */
  eduTargetTypeName?: string;
  /** 개별교육 유형 코드 */
  indivEduType?: string;
  /** 개별교육 유형명 */
  indivEduTypeName?: string;
  /** 개별 교육내용 */
  indivEduContent?: string;
  /** 교육장소 */
  eduPlace?: string;
  /** 교육일 */
  eduDate?: string;
  /** 교육시작시간 */
  eduStartTime?: string;
  /** 교육종료시간 */
  eduEndTime?: string;
  /** 교육시간(분) */
  eduTimeMin?: number;
  /** 강사정보 */
  instructorInfo?: string;
  /** 교육명 */
  eduName?: string;
  /** 참석인원 */
  attendeeCnt?: number;
  /** 교육내용 */
  eduContent?: string;
  /** 사진첨부 문서 ID */
  photoAttachDocId?: string;
  /** 첨부파일 문서 ID */
  attachDocId?: string;
  /** 참석자서명 문서 ID */
  attendeeSignDocId?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 사진 파일 목록 */
  photoFileList?: AttachFileResponse[];
  /** 첨부 파일 목록 */
  attachFileList?: AttachFileResponse[];
  /** 서명 파일 목록 */
  signFileList?: AttachFileResponse[];
}

// ========== 회원가입 관련 타입 ==========

/** 초대 토큰 검증 응답 */
export interface InviteTokenResponse {
  /** 사용자 번호 */
  userNo?: number;
  /** 사용자 이름 */
  userName?: string;
  /** 사용자 이메일 */
  userEmail?: string;
  /** 부서명 */
  deptName?: string;
  /** 회사명 */
  coName?: string;
  /** 전화번호 */
  userTelNo?: string;
  /** 토큰 만료일시 */
  expireDt?: string;
}

/** SMS 인증번호 발송 요청 */
export interface SmsSendRequest {
  /** 초대 토큰 */
  inviteToken: string;
  /** 휴대폰 번호 */
  phone: string;
}

/** SMS 인증번호 발송 응답 */
export interface SmsSendResponse {
  /** 발송 성공 여부 */
  success: boolean;
  /** 메시지 */
  message?: string;
  /** 인증번호 만료 시간 (초) */
  expireSeconds?: number;
}

/** SMS 인증번호 검증 요청 */
export interface SmsVerifyRequest {
  /** 초대 토큰 */
  inviteToken: string;
  /** 휴대폰 번호 */
  phone: string;
  /** 인증번호 */
  certCode: string;
}

/** SMS 인증번호 검증 응답 */
export interface SmsVerifyResponse {
  /** 인증 성공 여부 */
  verified: boolean;
  /** 인증 완료 토큰 */
  verifyToken?: string;
}

// ========== 계정 복구 관련 타입 ==========

/** 아이디 찾기 SMS 인증 요청 */
export interface IdFindSmsVerifyRequest {
  /** 사용자 이름 */
  userName: string;
  /** 휴대폰 번호 */
  phone: string;
  /** 인증번호 */
  certCode: string;
}

/** 아이디 찾기 SMS 인증 응답 */
export interface IdFindSmsVerifyResponse {
  /** 인증 성공 여부 */
  verified: boolean;
  /** 사용자 아이디(이메일) */
  userId?: string;
}

/** 비밀번호 찾기 SMS 발송 요청 */
export interface PasswordFindSmsSendRequest {
  /** 사용자 아이디(이메일) */
  userId: string;
  /** 사용자 이름 */
  userName: string;
  /** 휴대폰 번호 */
  phone: string;
}

/** 비밀번호 찾기 SMS 인증 요청 */
export interface PasswordFindSmsVerifyRequest {
  /** 사용자 아이디(이메일) */
  userId: string;
  /** 사용자 이름 */
  userName: string;
  /** 휴대폰 번호 */
  phone: string;
  /** 인증번호 */
  certCode: string;
}

/** 비밀번호 찾기 SMS 인증 응답 */
export interface PasswordFindSmsVerifyResponse {
  /** 인증 성공 여부 */
  verified: boolean;
  /** 비밀번호 재설정 토큰 */
  resetToken?: string;
}

/** 비밀번호 재설정 요청 */
export interface PasswordResetRequest {
  /** 비밀번호 재설정 토큰 */
  resetToken: string;
  /** 새 비밀번호 */
  newPassword: string;
  /** 새 비밀번호 확인 */
  newPasswordConfirm: string;
}

/** 비밀번호 재설정 응답 */
export interface PasswordResetResponse {
  /** 처리 성공 여부 */
  success: boolean;
  /** 메시지 */
  message?: string;
}

/** 회원가입 완료 요청 */
export interface JoinCompleteRequest {
  /** 초대 토큰 */
  inviteToken: string;
  /** 인증 완료 토큰 */
  verifyToken: string;
  /** 휴대폰 번호 */
  phone: string;
  /** 비밀번호 */
  password: string;
  /** 이용약관 동의 */
  agreeTerms: boolean;
  /** 개인정보 처리방침 동의 */
  agreePrivacy: boolean;
  /** 제3자 정보제공 동의 */
  agreeThirdParty?: boolean;
}

/** 회원가입 완료 응답 */
export interface JoinCompleteResponse {
  /** 가입 완료 여부 */
  success: boolean;
  /** 사용자 이름 */
  userName?: string;
  /** 메시지 */
  message?: string;
}

// ========== 사고보고 관련 타입 ==========

/** 사고보고 파일 정보 */
export interface AcdntReportFileInfo {
  /** 파일 번호 */
  fileNo: string;
  /** 원본 파일명 */
  origFileName: string;
}

/** 사고 근로자 정보 */
export interface AcdntWorkerInfo {
  /** 사고 근로자 번호 */
  acdntWorkerNo?: number | null;
  /** 근로자명 */
  workerName: string;
  /** 출생년도 */
  workerBirthDate: string;
  /** 작업 투입일수 */
  workInputDayCnt: string;
  /** 회사 번호 */
  coNo?: number | null;
  /** 회사명 */
  coName: string;
  /** 피해규모 코드 */
  acdntDamageLevel: string;
  /** 피해규모명 */
  acdntDamageLevelName?: string;
}

/** 사고보고 목록 아이템 */
export interface AcdntReportListItem {
  /** 사고보고 번호 */
  acdntReportNo: number;
  /** 계약 번호 */
  contractNo: number;
  /** 계약명 */
  contractName: string;
  /** 사고일 */
  acdntDate: string;
  /** 사고시간 */
  acdntTime: string;
  /** 장소 */
  acdntPlace: string;
  /** 발생회사명 */
  occurrenceCoName: string;
  /** 분류 코드 */
  acdntKind: string;
  /** 분류명 */
  acdntKindName: string;
  /** 신고자 정보 */
  reporterInfo: string;
}

/** 사고보고 상세 응답 */
export interface AcdntReportDetailResponse {
  /** 사고보고 번호 */
  acdntReportNo: number | null;
  /** 계약 번호 */
  contractNo: number | null;
  /** 계약명 */
  contractName: string;
  /** 사고일 */
  acdntDate: string;
  /** 사고시간 */
  acdntTime: string;
  /** 신고자 정보 */
  reporterInfo: string;
  /** 신고일 */
  reportDate: string;
  /** 신고시간 */
  reportTime: string;
  /** 발생회사 번호 */
  occurrenceCoNo: number | null;
  /** 발생회사명 */
  occurrenceCoName: string;
  /** 장소 */
  acdntPlace: string;
  /** 분류 코드 */
  acdntKind: string;
  /** 분류명 */
  acdntKindName?: string;
  /** 기인물 코드 */
  acdntCauseObjectType: string;
  /** 기인물명 */
  acdntCauseObjectTypeName?: string;
  /** 사고경위 */
  acdntCircumstances: string;
  /** 사고보고(수급인) 문서 ID */
  acdntReportDocId: string;
  /** 사고보고(수급인) 파일 목록 */
  acdntReportFileList: AcdntReportFileInfo[];
  /** 사고조사결과(도급인) 문서 ID */
  acdntInvestigationResultDocId: string;
  /** 사고조사결과(도급인) 파일 목록 */
  acdntInvestigationResultFileList: AcdntReportFileInfo[];
  /** 재발방지대책(수급인) 문서 ID */
  preventionMsrsDocId: string;
  /** 재발방지대책(수급인) 파일 목록 */
  preventionMsrsFileList: AcdntReportFileInfo[];
  /** 사고 근로자 목록 */
  workerList: AcdntWorkerInfo[];
  /** 등록자 번호 */
  regNo: number | null;
  /** 등록자 조직명 */
  regOrgName: string;
  /** 등록부서명 */
  regCoName: string;
  /** 등록일시 */
  regDt: string;
}

/** 사고보고 목록 응답 */
export interface AcdntReportListResponse {
  /** 사고보고 목록 */
  content: AcdntReportListItem[];
  /** 전체 개수 */
  totalCount: number;
}

/** 사고보고 분류별 건수 응답 */
export interface AcdntReportStatusCountResponse {
  /** 전체 건수 */
  totalCount: number;
  /** 인적 사고 건수 */
  humanCount: number;
  /** 물적 사고 건수 */
  materialCount: number;
  /** 인적+물적 사고 건수 */
  humanMaterialCount: number;
}

// ======================== 공지사항 (Notice) ========================

/** 공지사항 목록 아이템 */
export interface NoticeListItem {
  /** 공지사항 번호 */
  noticeNo: number;
  /** 제목 */
  title: string;
  /** 등록일시 */
  regDt: string;
}

/** 공지사항 목록 조회 응답 */
export interface NoticeListResponse {
  /** 페이지 번호 */
  page: number;
  /** 페이지 크기 */
  size: number;
  /** 전체 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 공지사항 목록 */
  content: NoticeListItem[];
}

/** 공지사항 첨부파일 정보 */
export interface NoticeFileInfo {
  /** 파일 번호 */
  fileNo: string;
  /** 저장 파일명 */
  fileName: string;
  /** 원본 파일명 */
  origFileName: string;
  /** 파일 경로 */
  filePath: string;
  /** 파일 크기 */
  fileSize: number;
  /** 파일 타입 */
  fileType: string;
  /** 정렬 순서 */
  sortOrder: number;
  /** 문서 ID */
  docId: string;
}

// ======================== 공지사항관리 (NoticeManager) ========================

/** 공지사항관리 목록 아이템 */
export interface NoticeManagerListItem {
  /** 공지사항 번호 */
  noticeNo: number;
  /** 제목 */
  title: string;
  /** 팝업 노출여부 */
  popupYn: string;
  /** 등록일시 */
  regDt: string;
}

/** 공지사항관리 목록 조회 응답 */
export interface NoticeManagerListResponse {
  /** 페이지 번호 */
  page: number;
  /** 페이지 크기 */
  size: number;
  /** 전체 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 공지사항관리 목록 */
  content: NoticeManagerListItem[];
}

/** 공지사항관리 상세 조회 응답 */
export interface NoticeManagerDetailResponse {
  /** 공지사항 번호 */
  noticeNo: number;
  /** 제목 */
  title: string;
  /** 내용 */
  content: string;
  /** 팝업 노출여부 (Y/N) */
  popupYn: string;
  /** 팝업 노출 시작일시 */
  popupStartDt: string | null;
  /** 팝업 노출 종료일시 */
  popupEndDt: string | null;
  /** 등록부서명 */
  regOrgName: string;
  /** 첨부문서 ID */
  attachDocId: string | null;
  /** 첨부파일 목록 */
  fileInfos: NoticeFileInfo[];
  /** 등록일시 */
  regDt: string;
  /** 수정일시 */
  modDt: string | null;
}

/** 공지사항 상세 조회 응답 */
export interface NoticeDetailResponse {
  /** 공지사항 번호 */
  noticeNo: number;
  /** 제목 */
  title: string;
  /** 내용 */
  content: string;
  /** 첨부파일 목록 */
  fileInfos: NoticeFileInfo[];
  /** 등록일시 */
  regDt: string;
  /** 등록부 */
  regOrgName: string;
}

// ======================== 규정 및 관련법령 (RegulatoryLaw) ========================

/** 규정 및 관련법령 유형 */
export type RuleRelStatuteType = 'STATUTE' | 'GH_RULE' | 'OPER_STANDARD';

/** 규정 및 관련법령 목록 아이템 */
export interface RegulatoryLawListItem {
  /** 규정및관련법령번호 */
  ruleRelStatuteNo: number;
  /** 구분 코드 */
  ruleRelStatuteType: RuleRelStatuteType;
  /** 구분명 (법령, GH 규정·지침, 운영 기준) */
  ruleRelStatuteTypeName: string;
  /** 문서제목 */
  docTitle: string;
  /** 등록부서명 */
  regOrgName: string;
  /** 등록일시 */
  regDt: string;
  /** 첨부파일문서ID */
  docId: string | null;
  /** 첨부파일 개수 */
  fileCount: number;
  /** 첫 번째 파일번호 */
  firstFileNo: string | null;
}

/** 규정 및 관련법령 목록 조회 응답 */
export interface RegulatoryLawListResponse {
  /** 현재 페이지 번호 */
  page: number;
  /** 페이지 당 데이터 개수 */
  size: number;
  /** 전체 데이터 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 데이터 리스트 */
  content: RegulatoryLawListItem[];
}

/** 규정 및 관련법령 첨부파일 정보 */
export interface RegulatoryLawFileInfo {
  /** 파일번호 */
  fileNo: string;
  /** 원본 파일명 */
  origFileName: string;
  /** 파일 크기 */
  fileSize?: number;
}

/** 규정 및 관련법령 상세 응답 */
export interface RegulatoryLawDetail {
  /** 규정및관련법령번호 */
  ruleRelStatuteNo: number;
  /** 구분 코드 */
  ruleRelStatuteType: RuleRelStatuteType;
  /** 구분명 */
  ruleRelStatuteTypeName: string;
  /** 문서제목 */
  docTitle: string;
  /** 내용 */
  content: string | null;
  /** 첨부파일문서ID */
  docId: string | null;
  /** 첨부파일 목록 */
  fileInfos: RegulatoryLawFileInfo[];
  /** 등록부서번호 */
  regOrgNo: number;
  /** 등록부서명 */
  regOrgName: string;
  /** 등록일시 */
  regDt: string;
}

/** 규정 및 관련법령 등록/수정 요청 */
export interface RegulatoryLawRegRequest {
  /** 구분 (필수) */
  ruleRelStatuteType: RuleRelStatuteType;
  /** 문서제목 (필수, 최대 50자) */
  docTitle: string;
  /** 내용 (선택, 최대 500자) */
  content?: string;
  /** 첨부파일문서ID (필수) */
  docId: string;
}

// ======================== 기타 의무이행 (EtcDutyImpl) ========================

/** 기타의무이행유형 코드 */
export type EtcDutyImplType =
  | 'HYGIENE_REST_FAC' // 위생 및 휴게시설 설치
  | 'ASBESTOS_SURVEY' // 석면조사
  | 'WORK_ENV_MEASURE' // 작업환경측정
  | 'MSDS' // 물질안전보건자료
  | 'HAZARD_MACH_PROT' // 위험기계, 기구 등에 대한 방호조치
  | 'SAFETY_HEALTH_SIGN' // 안전보건표지의 설치 및 부착
  | 'ETC'; // 기타

/** 기타 의무이행 목록 아이템 */
export interface EtcDutyImplListItem {
  /** 기타의무이행번호 */
  etcDutyImplNo: number;
  /** 계약번호 */
  contractNo: number;
  /** 계약명 */
  contractName: string;
  /** 기타의무이행유형 코드 */
  etcDutyImplType: EtcDutyImplType;
  /** 기타의무이행유형명 */
  etcDutyImplTypeName: string;
  /** 이행사항명 */
  implMatterName: string;
  /** 등록부서명 */
  regOrgName: string;
  /** 등록일시 (ISO 8601) */
  regDt: string;
}

/** 기타 의무이행 목록 조회 응답 */
export interface EtcDutyImplListResponse {
  /** 현재 페이지 번호 */
  page: number;
  /** 페이지 당 데이터 개수 */
  size: number;
  /** 전체 데이터 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 데이터 리스트 */
  content: EtcDutyImplListItem[];
}

/** 기타 의무이행 첨부파일 정보 */
export interface EtcDutyImplFileInfo {
  /** 파일번호 */
  fileNo: string;
  /** 문서ID */
  docId: string;
  /** 저장 파일명 */
  fileName: string;
  /** 원본 파일명 */
  origFileName: string;
  /** 파일크기 */
  fileSize: number;
  /** 파일타입 */
  fileType: string;
}

/** 기타 의무이행 상세 조회 응답 */
export interface EtcDutyImplDetailResponse {
  /** 기타의무이행번호 */
  etcDutyImplNo: number;
  /** 계약번호 */
  contractNo: number;
  /** 계약명 */
  contractName: string;
  /** 기타의무이행유형 코드 */
  etcDutyImplType: EtcDutyImplType;
  /** 기타의무이행유형명 */
  etcDutyImplTypeName: string;
  /** 이행사항명 */
  implMatterName: string;
  /** 특이사항 */
  exceptionMatter: string | null;
  /** 문서ID */
  docId: string | null;
  /** 첨부파일 목록 */
  fileInfos: EtcDutyImplFileInfo[];
  /** 등록부서명 */
  regOrgName: string;
  /** 등록일시 (ISO 8601) */
  regDt: string;
}

/** 기타 의무이행 검색 폼 데이터 */
export interface EtcDutyImplSearchFormData {
  /** 검색어 */
  searchText: string;
  /** 검색 유형 (IMPL_MATTER_NAME: 이행사항명, EXCEPTION_MATTER: 특이사항) */
  searchType: string;
  /** 일자 검색 타입 (REG_DT : 등록일) */
  searchDateType: string;
  /** 검색 시작일 */
  searchStartDate: string;
  /** 검색 종료일 */
  searchEndDate: string;
  /** 기타 의무이행 유형 */
  etcDutyImplType: string;
  /** 계약명 */
  contractName: string;
  /** 계약번호 */
  contractNo: string | number;
  /** 조직번호 (검색용) */
  orgNo: string | number;
  /** 1단계 조직번호 */
  level1OrgNo: string | number;
  /** 2단계 조직번호 */
  level2OrgNo: string | number;
  /** 3단계 조직번호 */
  level3OrgNo: string | number;
}

/** 기타 의무이행 상세 폼 데이터 */
export interface EtcDutyImplFormData {
  /** 기타의무이행번호 */
  etcDutyImplNo: number | null;
  /** 계약번호 */
  contractNo: string | number;
  /** 계약명 */
  contractName: string;
  /** 기타의무이행유형 코드 */
  etcDutyImplType: EtcDutyImplType | '';
  /** 기타의무이행유형명 */
  etcDutyImplTypeName: string;
  /** 이행사항명 */
  implMatterName: string;
  /** 특이사항 */
  exceptionMatter: string;
  /** 문서ID */
  docId: string;
  /** 기존 첨부파일 목록 (API 응답 원본) */
  fileInfos: EtcDutyImplFileInfo[];
  /** 기존 첨부파일 목록 (FileUpload용 변환) */
  attachFileList: CorrActionFileInfo[];
  /** 새 첨부파일 목록 */
  newAttachFiles: (CorrActionFileInfo | File)[];
  /** 등록부서명 */
  regOrgName: string;
  /** 등록일시 */
  regDt: string;
}

/** 기타 의무이행 등록/수정 요청 DTO */
export interface EtcDutyImplReqDto {
  /** 계약번호 (필수) */
  contractNo: number;
  /** 기타의무이행유형 (필수, max 20) */
  etcDutyImplType: string;
  /** 이행사항명 (필수, max 200) */
  implMatterName: string;
  /** 특이사항 (선택, max 4000) */
  exceptionMatter?: string;
  /** 첨부파일 문서ID (필수, max 50) */
  docId: string;
  /** 삭제 첨부파일 NO  */
  deleteFileNos?: string[];
}

// ========== 안전보건자료실 관련 타입 ==========
/** 안전보건자료실 검색 폼 데이터 */
export interface SafetyHealthReportSearchFormData {
  /** 검색어 */
  searchText: string;
  /** 검색 유형 (DATA_NAME: 자료명, REMARK: 비고) */
  searchType: string;
  /** 날짜 검색 타입 (REG_DT : 등록일) */
  searchDateType: string;
  /** 검색 시작일 */
  searchStartDate: string;
  /** 검색 종료일 */
  searchEndDate: string;
  /** 계약명 */
  contractName: string;
  /** 계약번호 */
  contractNo: string | number;
  /** 조직번호 (검색용) */
  orgNo: string | number;
  /** 1단계 조직번호 */
  level1OrgNo: string | number;
  /** 2단계 조직번호 */
  level2OrgNo: string | number;
  /** 3단계 조직번호 */
  level3OrgNo: string | number;
  /** 자료 유형 (GH_SAFETY_DOC :GH 안전서류, SUB_CNTR_SAFETY_DOC: 수급인 안전서류, ETC: 기타) */
  safetyHealthRepoType: string;
  /** 구분 (ALL: 전체 , CONTRACT: 계약관련) */
  safetyHealthRepoSection: string;
}

// ========== 안전보건자료실 관련 타입 ==========
/** 안전보건자료실 목록 아이템 */
export interface SafetyHealthReportListItem {
  /** 안전보건자료실 번호 */
  safetyHealthRepoNo: number;
  /** 계약번호 */
  contractNo: number;
  /** 계약명 */
  contractName: string;
  /** 안전보건자료실유형 */
  safetyHealthRepoType: string;
  /** 안전보건자료실유형명 */
  safetyHealthRepoTypeName: string;
  /** 안전보건자료실구분 */
  safetyHealthRepoSection: string;
  /** 자료명 */
  dataName: string;
  /** 비고 */
  remark: string;
  /** 등록부서명 */
  regOrgName: string;
  /** 등록자명 */
  regUserName: string;
  /** 등록일시 (ISO 8601) */
  regDt: string;
}

/** 안전보건자료실 목록 조회 응답 */
export interface SafetyHealthReportListResponse {
  /** 현재 페이지 번호 */
  page: number;
  /** 페이지 당 데이터 개수 */
  size: number;
  /** 전체 데이터 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 데이터 리스트 */
  content: SafetyHealthReportListItem[];
}

/** 안전보건자료실 첨부파일 정보 */
export interface SafetyHealthReportFileInfo {
  /** 파일번호 */
  fileNo: string;
  /** 문서ID */
  docId: string;
  /** 저장 파일명 */
  fileName: string;
  /** 원본 파일명 */
  origFileName: string;
  /** 파일크기 */
  fileSize: number;
  /** 파일타입 */
  fileType: string;
}

/** 안전보건자료실 상세 조회 응답 */
export interface SafetyHealthReportDetailResponse {
  /** 안전보건자료실 번호 */
  safetyHealthRepoNo: number;
  /** 계약번호 */
  contractNo: number;
  /** 계약명 */
  contractName: string;
  /** 안전보건자료실유형 */
  safetyHealthRepoType: string;
  /** 안전보건자료실유형명 */
  safetyHealthRepoTypeName: string;
  /** 자료명 */
  dataName: string;
  /** 비고 */
  remark: string;
  /** 문서ID */
  docId: string | null;
  /** 첨부파일 목록 */
  fileInfos: SafetyHealthReportFileInfo[];
  /** 등록부서명 */
  regOrgName: string;
  /** 등록자명 */
  regUserName: string;
  /** 등록일시 (ISO 8601) */
  regDt: string;
}

// ========== 산업안전보건관리비 관련 타입 ==========

/** 산업안전보건관리비 계획 항목 응답 DTO */
export interface IndSafetyMgtCostPlanItemResponse {
  /** 산업안전보건관리비 계획 항목 번호 */
  indSafetyMgtCostPlanItemNo?: number;
  /** 산업안전보건관리비 항목 유형 */
  indSafetyMgtCostItemType?: string;
  /** 산업안전보건관리비 항목 유형 명 */
  indSafetyMgtCostItemTypeName?: string;
  /** 계획 금액 */
  planAmt?: number;
}

/** 산업안전보건관리비 계획 응답 DTO */
export interface IndSafetyMgtCostPlanResponse {
  /** 산업안전보건관리비 계획 번호 */
  indSafetyMgtCostPlanNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약 명 */
  contractName?: string;
  /** 회사 번호 */
  coNo?: number;
  /** 회사 명 */
  coName?: string;
  /** 계상 금액 */
  appropAmt?: number;
  /** 증빙서류 문서 아이디 */
  proofDocId?: string;
  /** 증빙서류 파일 목록 */
  proofFileList?: FileResponse[];
  /** 등록 일시 */
  regDt?: string;
  /** 산업안전보건관리비 계획 항목 목록 */
  itemList?: IndSafetyMgtCostPlanItemResponse[];
}

/** 산업안전보건관리비 목록 아이템 응답 DTO */
export interface IndSafetyMgtCostListItemResponse {
  /** 계약 번호 */
  contractNo?: number;
  /** 계약 명 */
  contractName?: string;
  /** 계획 번호 */
  indSafetyMgtCostPlanNo?: number;
  /** 계상된 안전관리비 */
  appropAmt?: number;
  /** 증빙서류 문서 아이디 */
  proofDocId?: string;
  /** 증빙서류 파일 목록 */
  proofFileList?: FileResponse[];
  /** 등록일 (계획 등록일 기준) */
  regDt?: string;
  /** 최근 집행월 */
  useMonth?: string;
  /** 누계 사용금액 */
  totalUseAmt?: number;
  /** 집행율 */
  execRate?: number;
  /** 사용내역서 문서아이디 */
  useStmtDocId?: string;
  /** 사용내역서 파일 목록 */
  useStmtFileList?: FileResponse[];
}

/** 산업안전보건관리비 집행 항목 응답 DTO */
export interface IndSafetyMgtCostExecItemResponse {
  /** 산업안전보건관리비 집행 항목 번호 */
  indSafetyMgtCostExecItemNo?: number;
  /** 산업안전보건관리비 집행 번호 */
  indSafetyMgtCostExecNo?: number;
  /** 산업안전보건관리비 항목 유형 */
  indSafetyMgtCostItemType?: string;
  /** 산업안전보건관리비 항목 유형 명 */
  indSafetyMgtCostItemTypeName?: string;
  /** 전월 누계 */
  prevUseAmt?: number;
  /** 계획 금액 */
  planAmt?: number;
  /** 사용 금액 */
  useAmt?: number;
  /** 누계 */
  totalUseAmt?: number;
}

/** 산업안전보건관리비 집행 목록 아이템 응답 DTO */
export interface IndSafetyMgtCostExecListItemResponse {
  /** 산업안전보건관리비 집행 번호 */
  indSafetyMgtCostExecNo?: number;
  /** 산업안전보건관리비 계획 번호 */
  indSafetyMgtCostPlanNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약 명 */
  contractName?: string;
  /** 사용월 (YYYY-MM) */
  useMonth?: string;
  /** 작성자 정보 */
  writerInfo?: string;
  /** 확인자 정보 */
  verifierInfo?: string;
  /** 사용내역서 문서 아이디 */
  useStmtDocId?: string;
  /** 확정 여부 */
  confirmYn?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 부서명 */
  regOrgName?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정 일시 */
  modDt?: string;
  /** 당월 사용 금액 */
  useAmt?: number;
  /** 전월 누계 */
  prevUseAmt?: number;
}

/** 산업안전보건관리비 집행 목록 조회 응답 */
export interface IndSafetyMgtCostExecListResponse {
  pageInfo?: PaginationResponse<IndSafetyMgtCostExecListItemResponse>;
  /** 계상된 안전관리비 */
  recentAppropAmt?: number;
}

/** 산업안전보건관리비 집행 상세 응답 DTO */
export interface IndSafetyMgtCostExecResponse {
  /** 산업안전보건관리비 집행 번호 */
  indSafetyMgtCostExecNo?: number;
  /** 산업안전보건관리비 계획 번호 */
  indSafetyMgtCostPlanNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약 명 */
  contractName?: string;
  /** 사업장 명 */
  siteName?: string;
  /** 계약 금액 */
  contractAmt?: number;
  /** 계약 시작 기간 */
  startDt?: string;
  /** 계약 종료 기간 */
  endDt?: string;
  /** 회사 번호 */
  coNo?: number;
  /** 회사 명 */
  coName?: string;
  /** 대표자 명 */
  repName?: string;
  /** 사용월 (YYYY-MM) */
  useMonth?: string;
  /** 작성자 정보 */
  writerInfo?: string;
  /** 확인자 정보 */
  verifierInfo?: string;
  /** 사용내역서 문서 아이디 */
  useStmtDocId?: string;
  /** 확정 여부 */
  confirmYn?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 부서명 */
  regOrgName?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정 일시 */
  modDt?: string;
  /** 산업안전보건관리비 집행 항목 목록 */
  itemList?: IndSafetyMgtCostExecItemResponse[];
  /** 계상된 안전관리비 */
  appropAmt?: number;
  /** 사용내역서 파일 목록 */
  useStmtFileList?: FileResponse[];
  /** 사용월 목록 (기 등록된 사용월 목록) */
  useMonthList?: string[];
}

// ========== 안전보건활동 이행평가 관련 타입 ==========

/** 안전보건활동 이행평가 세부평가내용 응답 DTO */
export interface SafetyHealthActImplEvalDetailResponse {
  /** 세부평가내용 번호 */
  safetyHealthActImplEvalDetailNo?: number;
  /** 항목 번호 */
  safetyHealthActImplEvalItemNo?: number;
  /** 세부평가 내용 */
  detailContent?: string;
  /** 배점 */
  scoring?: number;
  /** 정렬순서 */
  sortOrder?: number;
  /** 전시여부 */
  displayYn?: string;
  /** 평점 */
  score?: number;
}

/** 안전보건활동 이행평가 항목 응답 DTO */
export interface SafetyHealthActImplEvalItemResponse {
  /** 항목 번호 */
  safetyHealthActImplEvalItemNo?: number;
  /** 항목명 */
  itemName?: string;
  /** 정렬순서 */
  sortOrder?: number;
  /** 전시여부 */
  displayYn?: string;
  /** 세부평가내용 목록 */
  details?: SafetyHealthActImplEvalDetailResponse[];
}

/** 안전보건활동 이행평가 응답 DTO */
export interface SafetyHealthActImplEvalResponse {
  /** 안전보건활동 이행평가 번호 */
  safetyHealthActImplEvalNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 회사 번호 (수급인) */
  coNo?: number;
  /** 회사명 (수급인) */
  coName?: string;
  /** 사업장 명 */
  siteName?: string;
  /** 현장소재지 */
  siteLocation?: string;
  /** 현장책임자 정보 */
  siteManagerInfo?: string;
  /** 평가일자 */
  evalDate?: string;
  /** 평가자 정보 */
  evaluatorInfo?: string;
  /** 확인자 정보 */
  verifierInfo?: string;
  /** 총점 */
  totalScore?: number;
  /** 평가등급 (S/A/B/C/D) */
  evalGrade?: string;
  /** 확정 여부 */
  confirmYn?: string;
  /** 삭제 여부 */
  delYn?: string;
  /** 등록자 */
  regNo?: number;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 평가항목 목록 (계층 구조) */
  items?: SafetyHealthActImplEvalItemResponse[];
}

/** 안전보건활동 이행평가 목록 아이템 응답 DTO */
export interface SafetyHealthActImplEvalListItemResponse {
  /** 안전보건활동 이행평가 번호 */
  safetyHealthActImplEvalNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 회사 번호 (수급인) */
  coNo?: number;
  /** 회사명 (수급인) */
  coName?: string;
  /** 평가일자 */
  evalDate?: string;
  /** 평가등급 (S/A/B/C/D) */
  evalGrade?: string;
  /** 총점 */
  totalScore?: number;
  /** 사업장 확인자 */
  verifierInfo?: string;
  /** 등록부서명 */
  regOrgName?: string;
  /** 등록 일시 */
  regDt?: string;
  /** 확정 여부 */
  confirmYn?: string;
}

/** 안전보건활동 이행평가 목록 조회 응답 */
export interface SafetyHealthActImplEvalListResponse {
  /** 현재 페이지 번호 */
  page?: number;
  /** 페이지 당 데이터 개수 */
  size?: number;
  /** 전체 데이터 개수 */
  totalCount?: number;
  /** 전체 페이지 수 */
  totalPageCount?: number;
  /** 데이터 리스트 */
  content?: SafetyHealthActImplEvalListItemResponse[];
}

// ========== 중대재해 이행점검 체크리스트 템플릿 관련 타입 ==========

/** 중대재해 이행점검 체크리스트 템플릿 점검항목 응답 DTO */
export interface SeriousAcdntCmpChklstTemplateItemResponse {
  /** 체크리스트 템플릿 점검항목 번호 */
  chklstTemplateItemNo?: number;
  /** 체크리스트 템플릿 분류 번호 */
  chklstTemplateCatNo?: number;
  /** 점검항목 명 */
  chklstItemName?: string;
  /** 평가 기준 */
  evalCriteria?: string;
  /** 정렬 순서 */
  sortOrder?: number;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
}

/** 중대재해 이행점검 체크리스트 템플릿 분류 응답 DTO */
export interface SeriousAcdntCmpChklstTemplateCatResponse {
  /** 체크리스트 템플릿 분류 번호 */
  chklstTemplateCatNo?: number;
  /** 체크리스트 템플릿 번호 */
  chklstTemplateNo?: number;
  /** 분류 명 */
  catName?: string;
  /** 정렬 순서 */
  sortOrder?: number;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 하위 분류 목록 (점검분야) */
  childCategoryList?: SeriousAcdntCmpChklstTemplateCatResponse[];
  /** 점검항목 목록 */
  itemList?: SeriousAcdntCmpChklstTemplateItemResponse[];
}

/** 중대재해 이행점검 체크리스트 템플릿 조직 매핑 응답 DTO */
export interface SeriousAcdntCmpChklstTemplateOrgResponse {
  /** 체크리스트 템플릿 번호 */
  chklstTemplateNo?: number;
  /** 조직 번호 */
  orgNo?: number;
  /** 조직명 */
  orgName?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
}

/** 중대재해 이행점검 체크리스트 템플릿 응답 DTO */
export interface SeriousAcdntCmpChklstTemplateResponse {
  /** 체크리스트 템플릿 번호 */
  chklstTemplateNo?: number;
  /** 체크리스트 템플릿 명 */
  templateName?: string;
  /** 체크리스트 템플릿 명 (목록 조회용) */
  chklstTemplateName?: string;
  /** 답변 방식 (YES_NO, GOOD_BAD) */
  replyType?: string;
  /** 답변 방식명 */
  replyTypeName?: string;
  /** 점검표 작성 방식 (FILE: 파일 업로드, MANUAL: 직접 작성) */
  chklstTemplateType?: 'FILE' | 'MANUAL';
  /** 점검표 첨부파일 doc_id */
  chklstTemplateDocId?: string;
  /** 점검표 첨부파일 목록 (chklstTemplateType = FILE 인 경우 채워짐) */
  chklstTemplateFileList?: Array<{
    fileNo?: string;
    origFileName?: string;
    fileName?: string;
    fileSize?: number;
    fileType?: string;
  }>;
  /** 이행실적 사용 여부 */
  implPerfUseYn?: 'Y' | 'N';
  /** 비고 사용 여부 */
  remarkUseYn?: 'Y' | 'N';
  /** 사용 여부 */
  useYn?: 'Y' | 'N';
  /** 비고 */
  templateDesc?: string;
  /** 비고 (목록/상세 조회용) */
  remark?: string;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 소관부서 목록 */
  orgList?: SeriousAcdntCmpChklstTemplateOrgResponse[];
  /** 소관부서명 (목록 조회용) */
  orgNames?: string;
  /** 카테고리 목록 (계층 구조) */
  categoryList?: SeriousAcdntCmpChklstTemplateCatResponse[];
  /** 첫 번째 대상부서명 (목록 조회용) */
  firstOrgName?: string;
  /** 대상부서 매핑 개수 (목록 조회용) */
  orgMappingCount?: number;
  /** 대상부서 조직번호 목록 (상세 조회용) */
  orgNoList?: number[];
  /** 소관부서 표시명 (예: "안전관리부 외 2") */
  orgDisplayName?: string;
  /** 최근 배포 일시 */
  lastDeployDt?: string;
}

/** 중대재해 이행점검 체크리스트 템플릿 목록 조회 응답 */
export interface SeriousAcdntCmpChklstTemplateListResponse {
  /** 템플릿 목록 */
  content: SeriousAcdntCmpChklstTemplateResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 중대재해 이행점검 체크리스트 템플릿 등록/수정 요청 */
export interface SeriousAcdntCmpChklstTemplateRequest {
  /** 템플릿 명칭 (최대 100자) */
  templateName: string;
  /** 사용여부 (Y/N, 기본값 Y) */
  useYn?: 'Y' | 'N';
  /** 비고 (최대 500자) */
  templateDesc?: string;
  /** 소관부서 조직번호 목록 */
  orgNoList?: number[];
}

/** 중대재해 이행점검 체크리스트 템플릿 점검항목 요청 */
export interface SeriousAcdntCmpChklstTemplateItemRequest {
  /** 점검항목 명 */
  chklstItemName: string;
  /** 평가 기준 */
  evalCriteria?: string | null;
  /** 정렬 순서 */
  sortOrder: number;
}

/** 중대재해 이행점검 체크리스트 템플릿 카테고리 요청 (대분류/점검분야 동일 레벨) */
export interface SeriousAcdntCmpChklstTemplateCatRequest {
  /** 카테고리 명 */
  catName: string;
  /** 정렬 순서 */
  sortOrder: number;
  /** 카테고리 타입 (MAJOR: 대분류, FIELD: 점검분야) */
  chklstCatType?: 'MAJOR' | 'FIELD';
  /** 점검항목 목록 (점검분야인 경우에만) */
  itemList?: SeriousAcdntCmpChklstTemplateItemRequest[];
}

// ========== 현장소통지원 관련 타입 ==========

/** 현장소통지원 응답 DTO */
export interface SiteCommSupportResponse {
  /** 현장소통지원 번호 */
  siteCommSupportNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 소통유형 코드 */
  commType?: string;
  /** 소통유형명 */
  commTypeName?: string;
  /** 제목 */
  title?: string;
  /** 내용 */
  content?: string;
  /** 첨부파일 문서 ID */
  docId?: string;
  /** 작성자 정보 */
  writerInfo?: string;
  /** 답변상태 코드 */
  replyStatus?: string;
  /** 답변상태명 */
  replyStatusName?: string;
  /** 답변 내용 */
  replyContent?: string;
  /** 답변 첨부파일 문서 ID */
  replyDocId?: string;
  /** 답변 등록자 번호 */
  replyRegNo?: number;
  /** 답변자 정보 */
  replyWriterInfo?: string;
  /** 답변 등록자명 */
  replyRegName?: string;
  /** 답변 등록일시 */
  replyRegDt?: string;
  /** 답변 수정자 번호 */
  replyModNo?: number;
  /** 답변 수정자명 */
  replyModName?: string;
  /** 답변 수정일시 */
  replyModDt?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록 부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정자명 */
  modName?: string;
  /** 수정일시 */
  modDt?: string;
  /** 첨부파일 목록 */
  fileInfos?: FileResponse[];
  /** 답변 첨부파일 목록 */
  replyFileInfos?: FileResponse[];
}

/** 현장소통지원 목록 조회 응답 */
export interface SiteCommSupportListResponse {
  /** 현재 페이지 번호 */
  page: number;
  /** 페이지 당 데이터 개수 */
  size: number;
  /** 전체 데이터 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 데이터 리스트 */
  content: SiteCommSupportResponse[];
  /** 상태별 건수 */
  statusCount?: {
    beforeReplyCount: number;
    repliedCount: number;
  };
}

// ========== 아차사고 관련 타입 ==========

/** 아차사고 상세 응답 DTO */
export interface NearMissResponse {
  /** 아차사고 번호 */
  nearMissNo?: number;
  /** 계약 번호 */
  contractNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 발생일 (YYYY-MM-DD) */
  occurrenceDate?: string;
  /** 발생시간 (HH:mm:ss) */
  occurrenceTime?: string;
  /** 아차사고 유형 코드 */
  nearMissType?: string;
  /** 아차사고 유형명 */
  nearMissTypeName?: string;
  /** 장소 */
  place?: string;
  /** 설비 해당여부 (Y/N) */
  equipmentYn?: string;
  /** 설비 내용 */
  equipmentContent?: string;
  /** 공종 ID */
  constrTypeId?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업종류 ID */
  workTypeId?: string;
  /** 작업종류명 */
  workTypeName?: string;
  /** 제보자 정보 */
  reporterInfo?: string;
  /** 유해위험요인 */
  hazRiskFctr?: string;
  /** 내용 */
  nearMissContent?: string;
  /** 재발방지대책 */
  preventionMsrs?: string;
  /** 비고 */
  remark?: string;
  /** 파일 문서 ID */
  nearMissDocId?: string;
  /** 첨부파일 목록 */
  fileInfos?: FileResponse[];
  /** 등록자명 */
  regName?: string;
  /** 등록 부서명 */
  regOrgName?: string;
  /** 등록 부서 번호 */
  regOrgNo?: string;
  /** 등록일시 */
  regDt?: string;
}

/** 아차사고 목록 아이템 */
export interface NearMissListItem {
  /** 아차사고 번호 */
  nearMissNo?: number;
  /** 계약명 */
  contractName?: string;
  /** 발생일 */
  occurrenceDate?: string;
  /** 발생시간 */
  occurrenceTime?: string;
  /** 장소 */
  place?: string;
  /** 아차사고 유형명 */
  nearMissTypeName?: string;
  /** 공종명 */
  constrTypeName?: string;
  /** 작업종류명 */
  workTypeName?: string;
  /** 제보자 정보 */
  reporterInfo?: string;
}

/** 아차사고 목록 조회 응답 */
export interface NearMissListResponse {
  /** 현재 페이지 번호 */
  page: number;
  /** 페이지 당 데이터 개수 */
  size: number;
  /** 전체 데이터 개수 */
  totalCount: number;
  /** 전체 페이지 수 */
  totalPageCount: number;
  /** 데이터 리스트 */
  content: NearMissListItem[];
}

// ========== 중대재해 이행점검 체크리스트 관련 타입 ==========

/** 중대재해 이행점검 체크리스트 응답 DTO */
export interface SeriousAcdntCmpChklstResponse {
  /** 체크리스트 번호 (PK) */
  chklstNo?: number;
  /** 체크리스트 템플릿 번호 (FK) */
  chklstTemplateNo?: number;
  /** 체크리스트 명 */
  chklstName?: string;
  /** 점검표 작성 방식 (FILE: 파일 업로드, MANUAL: 직접 작성) */
  chklstType?: 'FILE' | 'MANUAL';
  /** 점검표 첨부파일 doc_id (chklstType = FILE 인 경우 채워짐) */
  chklstDocId?: string;
  /** 답변 방식 (YES_NO, GOOD_BAD) */
  replyType?: string;
  /** 사용 여부 */
  useYn?: 'Y' | 'N';
  /** 비고 */
  remark?: string;
  /** 체크리스트 연도 (배포연도) */
  chklstYear?: number;
  /** 점검기한 시작일 */
  inspStartDate?: string;
  /** 점검기한 종료일 */
  inspEndDate?: string;
  /** 배포 일시 */
  deployDt?: string;
  /** 삭제 여부 */
  delYn?: 'Y' | 'N';
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 차수 (같은 템플릿 + 같은 연도 기준 배포순 카운팅) */
  chklstOrder?: number;
  /** 템플릿 명 */
  templateName?: string;
  /** 등록자명 */
  regName?: string;
  /** 첫 번째 대상부서명 */
  firstOrgName?: string;
  /** 매핑된 조직 수 */
  orgMappingCount?: number;
  /** 대상부서 표시명 (예: "안전관리부 외 2") */
  orgDisplayName?: string;
  /** 카테고리 수 (대분류) */
  categoryCount?: number;
  /** 총 점검항목 수 */
  totalItemCount?: number;
  /** 매핑된 조직 목록 (상세 조회) */
  orgList?: SeriousAcdntCmpChklstOrgResponse[];
  /** 분류 목록 (상세 조회) */
  categoryList?: SeriousAcdntCmpChklstCatResponse[];
  /** 점검 이력 목록 (상세 조회) */
  actionList?: SeriousAcdntCmpChklstActionResponse[];
  /** 대상부서 조직번호 목록 (이행점검 상세 조회용) */
  orgNoList?: number[];
  /** 현재 조직명 (조직별 상세 조회용) */
  currentOrgName?: string;
}

/** 중대재해 이행점검 체크리스트 조직 매핑 응답 DTO */
export interface SeriousAcdntCmpChklstOrgResponse {
  /** 체크리스트 번호 */
  chklstNo?: number;
  /** 조직 번호 */
  orgNo?: number;
  /** 조직명 */
  orgName?: string;
  /** 최근 점검일시 */
  lastInspDt?: string;
  /** 이행점검 번호 (최근 점검) */
  seriousAcdntCmpInspNo?: number;
}

/** 중대재해 이행점검 체크리스트 분류 응답 DTO */
export interface SeriousAcdntCmpChklstCatResponse {
  /** 체크리스트 분류 번호 */
  chklstCatNo?: number;
  /** 체크리스트 번호 */
  chklstNo?: number;
  /** 상위 분류 번호 */
  parentCatNo?: number;
  /** 분류 명 */
  catName?: string;
  /** 정렬 순서 */
  sortOrder?: number;
  /** 상위 분류명 */
  parentCatName?: string;
  /** 하위 분류 수 */
  childCatCount?: number;
  /** 점검항목 수 */
  itemCount?: number;
  /** 하위 분류 목록 (점검분야) */
  childCategoryList?: SeriousAcdntCmpChklstCatResponse[];
  /** 점검항목 목록 */
  itemList?: SeriousAcdntCmpChklstItemResponse[];
}

/** 중대재해 이행점검 체크리스트 점검항목 응답 DTO */
export interface SeriousAcdntCmpChklstItemResponse {
  /** 체크리스트 점검항목 번호 */
  chklstItemNo?: number;
  /** 체크리스트 분류 번호 */
  chklstCatNo?: number;
  /** 점검항목 명 */
  chklstItemName?: string;
  /** 평가 기준 */
  evalCriteria?: string;
  /** 정렬 순서 */
  sortOrder?: number;
  /** 분류명 */
  catName?: string;
  /** 상위 분류명 (대분류) */
  parentCatName?: string;
}

/** 중대재해 이행점검 체크리스트 목록 조회 응답 */
export interface SeriousAcdntCmpChklstListResponse {
  /** 체크리스트 목록 */
  content: SeriousAcdntCmpChklstResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 중대재해 이행점검 응답 DTO */
export interface SeriousAcdntCmpChklstActionResponse {
  /** 이행점검 번호 */
  chklstActionNo?: number;
  /** 체크리스트 번호 */
  chklstNo?: number;
  /** 조직 번호 */
  orgNo?: number;
  /** 점검 내용 */
  actionContent?: string;
  /** 점검 일시 */
  actionDt?: string;
  /** 첨부파일 문서 아이디 */
  docId?: string;
  /** 삭제 여부 */
  delYn?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 조직명 (점검부서) */
  orgName?: string;
  /** 체크리스트 명 */
  chklstName?: string;
  /** 등록자명 */
  regName?: string;
  /** 수정자명 */
  modName?: string;
  /** 첨부파일 목록 */
  attachFileList?: FileResponse[];
}

// ====== 부서별 사업장 관리 (Department Site Management) ======

/** 관련 계약 응답 */
export interface RelatedContractResponse {
  /** 계약 번호 */
  contractNo: number;
  /** 계약 유형 */
  contractType: string;
  /** 계약 유형명 */
  contractTypeName: string;
  /** 계약명 */
  contractName: string;
  /** 계약 부서 번호 */
  orgNo: number;
}

/** 부서별 사업장 관리 목록 아이템 */
export interface DeptSiteMgtListItem {
  /** 사업장 번호 */
  siteNo: number;
  /** 조직 번호 */
  orgNo: number;
  /** 조직명 */
  orgName: string;
  /** 1단계 조직 번호 (본부) */
  hqOrgNo?: number;
  /** 1단계 조직명 (본부) */
  hqOrgName?: string;
  /** 2단계 조직 번호 (처) */
  officOrgNo?: number;
  /** 2단계 조직명 (처) */
  officOrgName?: string;
  /** 3단계 조직 번호 (부) */
  deptOrgNo?: number;
  /** 3단계 조직명 (부) */
  deptOrgName?: string;
  /** 사업장명 */
  siteName: string;
  /** 사업장 유형 */
  siteType?: string;
  /** 사업장 주소 */
  siteAddr: string;
  /** 관련 계약 건수 */
  relateCtrt: number;
  /** 등록자명 */
  regName: string;
  /** 등록 일시 */
  regDt: string;
}

/** 부서별 사업장 관리 상세 응답 */
export interface DeptSiteMgtResponse {
  /** 사업장 번호 */
  siteNo: number;
  /** 조직 번호 */
  orgNo: number;
  /** 조직명 */
  orgName: string;
  /** 1단계 조직 번호 (본부) */
  hqOrgNo?: number;
  /** 1단계 조직명 (본부) */
  hqOrgName?: string;
  /** 2단계 조직 번호 (처) */
  officOrgNo?: number;
  /** 2단계 조직명 (처) */
  officOrgName?: string;
  /** 3단계 조직 번호 (부) */
  deptOrgNo?: number;
  /** 3단계 조직명 (부) */
  deptOrgName?: string;
  /** 사업장명 */
  siteName: string;
  /** 사업장 유형 */
  siteType: string;
  /** 사업장 주소 */
  siteAddr: string;
  /** 문서 아이디 */
  docId?: string;
  /** 비고 */
  remark?: string;
  /** 등록자명 */
  regName: string;
  /** 등록 일시 */
  regDt: string;
  /** 수정자명 */
  modName?: string;
  /** 수정 일시 */
  modDt?: string;
  /** 관련 계약 건수 */
  relateCtrt: number;
  /** 관련 계약 목록 */
  relateCtrtList?: RelatedContractResponse[];
}

/** 부서별 사업장 관리 검색 요청 */
export interface DeptSiteMgtSearchDto {
  /** 검색 텍스트 */
  searchText?: string;
  /** 검색 타입 */
  searchType?: string;
  /** 검색 시작일 */
  searchStartDate?: string;
  /** 검색 종료일 */
  searchEndDate?: string;
  /** 구분 (사업장 유형) */
  coTypeCd?: string;
  /** 조직 번호 (1단계) */
  orgNo?: string;
  /** 2단계 조직 번호 */
  level2OrgNo?: string;
  /** 3단계 조직 번호 */
  level3OrgNo?: string;
}

/** 부서별 사업장 관리 등록/수정 요청 */
export interface DeptSiteMgtRegDto {
  /** 조직 번호 */
  orgNo: number;
  /** 사업장명 */
  siteName: string;
  /** 사업장 유형 */
  siteType: string;
  /** 사업장 주소 */
  siteAddr: string;
  /** 문서 아이디 */
  docId?: string;
  /** 비고 */
  remark?: string;
}

// ====== 도급사업안전관리 ======

export interface SubcontractSafetySearchDto {
  page?: number;
  size?: number;
  orgNo?: number | string;
  searchType?: string;
  searchText?: string;
  searchKeyword?: string;
  searchDateType?: string;
  searchStartDate?: string;
  searchEndDate?: string;
  regStartDt?: string;
  regEndDt?: string;
}

export interface DeptConstrBizSearchDto extends SubcontractSafetySearchDto {
  constrBizSection?: string;
}

export interface DeptConstrBizListItem {
  constrBizNo: number;
  siteCd: string;
  constrBizSection: string;
  constrName: string;
  orgNo: number;
  orgName?: string;
  takingChargePp: string;
  totalConstrCost?: number;
  processRate?: number;
  beginConstrPrearrangementDate?: string;
  completionOfConstrPrearrangementDate?: string;
  siteOfficeBasicAddr?: string;
  siteOfficeDetailedAddr?: string;
  editable?: boolean;
  deletable?: boolean;
  regName?: string;
  regDt?: string;
}

export interface DeptConstrBizResponse extends DeptConstrBizListItem {
  supervisionDirectorDirectManagementYn?: 'Y' | 'N' | string;
  supervisionDirectorCoName?: string;
  supervisionDirectorNamePosition?: string;
  supervisionDirectorContactPlace?: string;
  safetyOfficerDirectManagementYn?: 'Y' | 'N' | string;
  safetyOfficerCoName?: string;
  safetyOfficerNamePosition?: string;
  safetyOfficerContactPlace?: string;
  builderSiteHeadChiefCoName?: string;
  builderSiteHeadChiefNamePosition?: string;
  builderSiteHeadChiefContactPlace?: string;
  builderSafetyOfficerCoName?: string;
  builderSafetyOfficerNamePosition?: string;
  builderSafetyOfficerContactPlace?: string;
  remark?: string;
  modName?: string;
  modDt?: string;
}

export interface DeptConstrBizRegDto {
  constrBizSection: string;
  constrName: string;
  orgNo: number;
  takingChargePp: string;
  totalConstrCost: number;
  processRate?: number | null;
  beginConstrPrearrangementDate?: string | null;
  completionOfConstrPrearrangementDate?: string | null;
  siteOfficeBasicAddr?: string | null;
  siteOfficeDetailedAddr?: string | null;
  supervisionDirectorDirectManagementYn: 'Y' | 'N';
  supervisionDirectorCoName?: string | null;
  supervisionDirectorNamePosition?: string | null;
  supervisionDirectorContactPlace?: string | null;
  safetyOfficerDirectManagementYn: 'Y' | 'N';
  safetyOfficerCoName?: string | null;
  safetyOfficerNamePosition?: string | null;
  safetyOfficerContactPlace?: string | null;
  builderSiteHeadChiefCoName?: string | null;
  builderSiteHeadChiefNamePosition?: string | null;
  builderSiteHeadChiefContactPlace?: string | null;
  builderSafetyOfficerCoName?: string | null;
  builderSafetyOfficerNamePosition?: string | null;
  builderSafetyOfficerContactPlace?: string | null;
  remark?: string | null;
}

export interface PublicCorporationSiteSearchDto extends SubcontractSafetySearchDto {
  publicCorporationSiteSection?: string;
  possessionYn?: string;
}

export interface PublicCorporationSiteListItem {
  publicCorporationSiteNo: number;
  siteCd: string;
  publicCorporationSiteSection: string;
  siteName: string;
  possessionYn: string;
  orgNo: number;
  orgName?: string;
  manager: string;
  locationBasicAddr?: string;
  locationDetailedAddr?: string;
  editable?: boolean;
  deletable?: boolean;
  regName?: string;
  regDt?: string;
}

export interface PublicCorporationSiteResponse extends PublicCorporationSiteListItem {
  remark?: string;
  modName?: string;
  modDt?: string;
}

export interface PublicCorporationSiteRegDto {
  publicCorporationSiteSection: string;
  siteName: string;
  possessionYn: string;
  orgNo: number;
  manager: string;
  locationBasicAddr?: string | null;
  locationDetailedAddr?: string | null;
  remark?: string | null;
}

export interface FacilitySectionStatuteDto {
  facilitySection: string;
  statute: string;
}

export interface DeptFacilitySearchDto extends SubcontractSafetySearchDto {
  facilitySection?: string;
}

export interface DeptFacilityListItem {
  facilityNo: number;
  siteCd: string;
  facilitySectionStatuteList: FacilitySectionStatuteDto[];
  facilityName: string;
  takingChargeDeptOrgNo: number;
  takingChargeDeptOrgName?: string;
  manager: string;
  scale?: string;
  mgtAuthority?: string;
  editable?: boolean;
  deletable?: boolean;
  regName?: string;
  regDt?: string;
}

export interface DeptFacilityResponse extends DeptFacilityListItem {
  regDeptOrgNo?: number;
  regDeptOrgName?: string;
  remark?: string;
  modName?: string;
  modDt?: string;
}

export interface DeptFacilityRegDto {
  facilitySectionStatuteList: FacilitySectionStatuteDto[];
  facilityName: string;
  takingChargeDeptOrgNo: number;
  manager: string;
  scale?: string | null;
  mgtAuthority?: string | null;
  remark?: string | null;
}

// ====== 재난안전관리계획서 (Disaster Manual) ======

/** 재난안전관리계획서 목록 아이템 */
export interface DisasterManualListItem {
  /** 매뉴얼 번호 */
  manualNo: number;
  /** 기관 번호 */
  orgNo: number;
  /** 기관명 */
  orgName: string;
  /** 본부 조직번호 */
  hqOrgNo?: number;
  /** 본부 조직명 */
  hqOrgName?: string;
  /** 처(단) 조직번호 */
  officOrgNo?: number;
  /** 처(단) 조직명 */
  officOrgName?: string;
  /** 부 조직번호 */
  deptOrgNo?: number;
  /** 부 조직명 */
  deptOrgName?: string;
  /** 매뉴얼명 */
  manualName: string;
  /** 매뉴얼 연도 */
  manualYear: number;
  /** 매뉴얼 내용 */
  manualContent?: string;
  /** 문서 아이디 */
  docId?: string;
  /** 비고 */
  remark?: string;
  /** 등록자명 */
  regName?: string;
  /** 등록 일시 */
  regDt: string;
  /** 파일 개수 */
  fileCount?: number;
  /** 첫 번째 파일 번호 (다운로드용) */
  firstFileNo?: string;
}

/** 재난안전관리계획서 상세 응답 */
export interface DisasterManualResponse {
  /** 매뉴얼 번호 */
  manualNo: number;
  /** 기관 번호 */
  orgNo: number;
  /** 기관명 */
  orgName: string;
  /** 본부 조직번호 */
  hqOrgNo?: number;
  /** 본부 조직명 */
  hqOrgName?: string;
  /** 처(단) 조직번호 */
  officOrgNo?: number;
  /** 처(단) 조직명 */
  officOrgName?: string;
  /** 부 조직번호 */
  deptOrgNo?: number;
  /** 부 조직명 */
  deptOrgName?: string;
  /** 매뉴얼명 */
  manualName: string;
  /** 매뉴얼 연도 */
  manualYear: number;
  /** 매뉴얼 내용 */
  manualContent?: string;
  /** 문서 아이디 */
  docId?: string;
  /** 비고 */
  remark?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록 일시 */
  regDt: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정자명 */
  modName?: string;
  /** 수정 일시 */
  modDt?: string;
  /** 등록자 조직명 */
  regOrgName?: string;
  /** 등록자 조직 레벨 */
  regOrgLevel?: number;
  /** 형제 부서 매뉴얼 목록 */
  siblingManuals?: DisasterManualResponse[];
}

/** 재난안전관리계획서 검색 요청 */
export interface DisasterManualSearchDto {
  /** 검색 텍스트 */
  searchText?: string;
  /** 검색 타입 */
  searchType?: string;
  /** 검색 시작일 */
  searchStartDate?: string;
  /** 검색 종료일 */
  searchEndDate?: string;
  /** 조직 번호 (최하위) */
  orgNo?: string;
  /** 1단계 조직 번호 */
  level1OrgNo?: string;
  /** 2단계 조직 번호 */
  level2OrgNo?: string;
  /** 3단계 조직 번호 */
  level3OrgNo?: string;
  /** 매뉴얼 유형 */
  manualType?: string;
  /** 적용범위 */
  applyScope?: string;
}

/** 재난안전관리계획서 등록/수정 요청 */
export interface DisasterManualRegDto {
  /** 매뉴얼 번호 (수정 시 사용) */
  manualNo?: number;
  /** 기관 번호 */
  orgNo: number;
  /** 매뉴얼명 */
  manualName: string;
  /** 연도 */
  manualYear: number;
  /** 매뉴얼 내용 */
  manualContent?: string;
  /** 문서 아이디 */
  docId?: string;
  /** 비고 */
  remark?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 수정자 번호 */
  modNo?: number;
}

// ====== 중대재해 이행점검 공지사항 (SeriousAcdntCmpInspNotice) ======

/** 중대재해 이행점검 공지사항 응답 DTO */
export interface SeriousAcdntCmpInspNoticeResponse {
  /** 공지사항 번호 */
  chklstNoticeNo?: number;
  /** 제목 */
  title?: string;
  /** 내용 */
  content?: string;
  /** 공지 시작일시 */
  noticeStartDt?: string;
  /** 공지 종료일시 */
  noticeEndDt?: string;
  /** 팝업노출 여부 */
  noticeYn?: 'Y' | 'N';
  /** 삭제 여부 */
  delYn?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록 일시 */
  regDt?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정 일시 */
  modDt?: string;
  /** 첨부파일 문서 아이디 */
  docId?: string;
  /** 등록자명 */
  regName?: string;
  /** 수정자명 */
  modName?: string;
  /** 첨부파일 목록 */
  attachFileList?: FileResponse[];
}

// ========== 시스템 변경 요청 관리 관련 타입 ==========

/** 시스템 변경 요청 응답 DTO */
export interface SrResponse {
  /** 요청 번호 */
  srId?: string;
  /** 메뉴명 */
  menuName?: string;
  /** 시스템 변경 요청 유형 코드 (ERROR: 오류 / IMPROVEMENT: 개선) */
  srType?: string;
  /** 시스템 변경 요청 유형명 */
  srTypeName?: string;
  /** 시스템 변경 요청 상태 코드 (WAITING: 접수대기 / RECEIVED: 접수완료 / IN_PROGRESS: 조치 중 / COMPLETED: 조치완료 / CLOSED: 종료) */
  srStatus?: string;
  /** 시스템 변경 요청 상태명 */
  srStatusName?: string;
  /** 요청자 번호 */
  regNo?: number;
  /** 요청자명 */
  regName?: string;
  /** 요청일 */
  regDt?: string;
  /** 처리자 번호 */
  modNo?: number;
  /** 처리자명 */
  modName?: string;
  /** 처리일 */
  modDt?: string;
}

/** 시스템 변경 요청 목록 조회 응답 */
export interface SrListResponse {
  /** 시스템 변경 요청 목록 */
  content: SrResponse[];
  /** 전체 개수 */
  totalCount: number;
}

/** 시스템 변경 요청 처리이력 응답 DTO */
export interface SrHistoryResponse {
  /** 처리이력 번호 */
  srHistoryNo?: number;
  /** 시스템 변경 요청 상태 코드 (WAITING: 접수대기 / RECEIVED: 접수완료 / IN_PROGRESS: 조치 중 / COMPLETED: 조치완료 / CLOSED: 종료) */
  srStatus?: string;
  /** 시스템 변경 요청 상태명 */
  srStatusName?: string;
  /** 처리 내용 */
  content?: string;
  /** 등록자 번호 */
  regNo?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록자 부서번호 */
  regOrgNo?: number;
  /** 등록자 부서명 */
  regOrgName?: string;
  /** 등록일시 */
  regDt?: string;
}

/** 시스템 변경 요청 상세 조회 응답 DTO */
export interface SrInfoResponse {
  /** 시스템 변경 요청 아이디 */
  srId?: string;
  /** 메뉴 아이디 */
  menuId?: string;
  /** 메뉴명 */
  menuName?: string;
  /** 시스템 변경 요청 상태 코드 (WAITING: 접수대기 / RECEIVED: 접수완료 / IN_PROGRESS: 조치 중 / COMPLETED: 조치완료 / CLOSED: 종료) */
  srStatus?: string;
  /** 시스템 변경 요청 상태명 */
  srStatusName?: string;
  /** 내용 */
  content?: string;
  /** 시스템 변경 요청 유형 코드 (ERROR: 오류 / IMPROVEMENT: 개선) */
  srType?: string;
  /** 시스템 변경 요청 유형명 */
  srTypeName?: string;
  /** 첨부파일 문서ID */
  docId?: string;
  /** 첨부파일 목록 */
  fileInfos?: FileResponse[];
  /** 등록자 번호 */
  regNo?: number;
  /** 등록자명 */
  regName?: string;
  /** 등록자 부서번호 */
  regOrgNo?: number;
  /** 등록자 부서명 */
  regOrgName?: string;
  /** 수정자 번호 */
  modNo?: number;
  /** 수정자명 */
  modName?: string;
  /** 수정자 부서번호 */
  modOrgNo?: number;
  /** 수정자 부서명 */
  modOrgName?: string;
  /** 등록일시 */
  regDt?: string;
  /** 수정일시 */
  modDt?: string;
  /** 처리이력 목록 */
  historyList?: SrHistoryResponse[];
}

// ========== 안전작업허가서 관련 ==========

/** 안전작업허가서 상태별 건수 */
export interface SafetyWorkPermitStatusCount {
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
}

/** 안전작업허가서 목록 조회 응답 */
export interface SafetyWorkPermitListResponse {
  content: SafetyWorkPermitListItem[];
  totalCount: number;
  statusCount?: SafetyWorkPermitStatusCount;
}

/** 안전작업허가서 목록 항목 */
export interface SafetyWorkPermitListItem {
  safetyWorkPermitNo: number;
  contractName?: string;
  hazWorkTypeName?: string;
  hazWorkKindName?: string;
  permitName?: string;
  startDt?: string;
  endDt?: string;
  regName?: string;
  regDt?: string;
  approverInfo?: string;
  apprvStatusName?: string;
}

/** 파일 업로드 응답 */
export interface FileUploadResponse {
  docId?: string;
}
