// 공통 타입 정의

export type ColorType =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'error'
  | 'warning'
  | 'info';
export type SizeType = 'xsmall' | 'small' | 'medium' | 'large';
export type StatusType =
  | 'active'
  | 'inactive'
  | 'pending'
  | 'completed'
  | 'cancelled';

export interface BaseEntity {
  id?: string | number;
  regDt?: string;
  modDt?: string;
  regId?: string;
  modId?: string;
  useYn?: 'Y' | 'N';
}

export interface CodeItem {
  code: string;
  codeNm: string;
  value?: string;
  description?: string;
  sort?: number;
  useYn?: 'Y' | 'N';
}

export interface Option {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface FormField {
  name: string;
  label: string;
  type:
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'select'
    | 'textarea'
    | 'date'
    | 'time'
    | 'checkbox'
    | 'radio';
  required?: boolean;
  placeholder?: string;
  options?: Option[];
  validation?: Record<string, any>;
}

export interface TableColumn {
  field: string;
  headerName: string;
  width?: number;
  sortable?: boolean;
  filterable?: boolean;
  type?: 'string' | 'number' | 'date' | 'boolean' | 'actions';
  renderCell?: (params: any) => React.ReactNode;
}

export interface FilterOption {
  field: string;
  operator:
    | 'eq'
    | 'ne'
    | 'gt'
    | 'gte'
    | 'lt'
    | 'lte'
    | 'like'
    | 'in'
    | 'between';
  value: any;
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

// 파일 관련
export interface FileInfo {
  id?: string;
  fileName: string;
  originalName: string;
  fileSize: number;
  fileType: string;
  filePath: string;
  uploadDt?: string;
}

// 메뉴 관련
export interface MenuItem {
  id: string;
  name: string;
  type: 'MENU' | 'BUTTON' | 'TAB';
  path?: string;
  isShow: boolean;
  children?: MenuItem[] | null;
}

// 권한 관련
export interface Authority {
  menuId: string;
  read?: boolean;
  write?: boolean;
  delete?: boolean;
  execute?: boolean;
}

// 공통 코드 응답 DTO
export interface CommonCode {
  cd: string;
  cdNm: string;
}

// 계약 상태: 준비, 진행, 중지, 종료
export type ContractStatus = 'READY' | 'IN_PROGRESS' | 'SUSPENDED' | 'CLOSED';

// 계약 방식: 일괄도급, 분할도급, 수의계약, 지명경쟁/제한경쟁, 장기계약
export type ContractMethod =
  | 'LUMP_SUM'
  | 'DIVIDED'
  | 'PRIVATE'
  | 'LIMITED_COMPETE'
  | 'LONG_TERM';

// 계약 유형: 공사, 용역, 위탁, 물품구매
export type ContractType =
  | 'CONSTRUCTION'
  | 'SERVICE'
  | 'OUTSOURCING'
  | 'PRODUCT_PURCHASE';

// 계약 정보
export interface Contract {
  contractNo: number;
  contractName: string;
  contractStatus?: ContractStatus;
  contractMethod?: ContractMethod;
  siteAddr?: string | null;
  orgNo?: number;
  contractAmt?: number;
  contractType?: ContractType;
  startDt?: string;
  endDt?: string;
}

// 검토 의견
export interface ReviewComment {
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
