// 공통 컴포넌트 Props 타입 정의

import { Locale } from 'date-fns';
import { MouseEvent, ReactNode } from 'react';
import { AuthRule } from './auth';

// 공통 권한 옵션
export interface AuthOptionalProps {
  auth?: AuthRule;
  fallback?: ReactNode; // 권한 없을 때 대체 렌더링 (null이면 완전히 숨김)
}

// Button 컴포넌트
export interface ButtonProps extends AuthOptionalProps {
  type?: string;
  htmlType?: 'button' | 'submit' | 'reset';
  size?: string;
  fullWidth?: boolean;
  before?: ReactNode;
  after?: ReactNode;
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  [key: string]: any;
}

// ButtonGroup 컴포넌트
export interface ButtonGroupItem {
  value: string | number;
  label: string;
}

export interface ButtonGroupProps extends AuthOptionalProps {
  items?: ButtonGroupItem[];
  selectedItem?: string | number;
  onChange?: (value: string | number) => void;
  disabled?: boolean;
  [key: string]: any;
}

// ChipFilter 컴포넌트
export interface ChipFilterProps extends AuthOptionalProps {
  list?: Array<{ label: string; value: string | number }>;
  onSelect?: (item: any) => void;
}

// Pagination 컴포넌트
export interface PaginationProps extends AuthOptionalProps {
  page?: number;
  onPageChange?: (page: number) => void;
  totalRows?: number;
  pageRows?: number;
}

// Input 컴포넌트
export interface InputProps {
  type?: string;
  error?: boolean;
  value?: string;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (value?: string) => void;
  onBlur?: (value?: string) => void;
  onKeyDownEnter?: (value?: string) => void;
  /** 검색 아이콘 클릭 시 호출됩니다. 현재 입력값을 받습니다. */
  onClickEvent?: (value?: string) => void;
  maxLength?: number;
  size?: string;
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  fullWidth?: boolean;
  readOnly?: boolean;
  autoFocus?: boolean;
  style?: any;
  [key: string]: any;
}

// Text 컴포넌트
export interface TextProps extends AuthOptionalProps {
  color?: string;
  type?: string;
  tag?: string;
  weight?: string;
  align?: string;
  ellipsis?: boolean | number;
  bullet?: boolean;
  before?: ReactNode;
  after?: ReactNode;
  children: ReactNode;
  styled?: any;
  whiteSpace?: 'normal' | 'nowrap' | 'pre' | 'pre-line' | 'pre-wrap';
  [key: string]: any;
}

// Modal 컴포넌트
export interface ModalProps {
  isOpen?: boolean;
  handleClose: () => void;
  children: ReactNode;
  title: string;
  fixedBtn?: boolean;
  buttons?: ReactNode;
  size?: string;
  [key: string]: any;
}

// Grid 컴포넌트
export interface GridProps {
  gap?: string;
  columns?: (number | string)[];
  rows?: (number | string)[];
  children: ReactNode;
  style?: React.CSSProperties;
  [key: string]: any;
}

// Cell 컴포넌트
export interface CellProps {
  colSpan?: number;
  rowSpan?: number;
  children?: ReactNode;
}

// Checkbox 컴포넌트
export interface CheckboxProps extends AuthOptionalProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  error?: boolean | string;
  onChange?: (checked: boolean, event?: any) => void;
  top?: ReactNode;
  bottom?: ReactNode;
  before?: ReactNode;
  after?: ReactNode;
  [key: string]: any;
}

export interface CheckboxGroupOption {
  label: string;
  value: string;
}

export interface CheckboxGroupProps extends AuthOptionalProps {
  options?: CheckboxGroupOption[];
  selectedItems?: string[];
  onChange?: (values: string[], e?: any) => void;
  resetValue?: string;
  disabled?: boolean;
}

// Accordion 컴포넌트
export interface AccordionItemProps {
  placeholder?: string;
  align?: string;
}

// Accordion Props
export interface AccordionProps extends AuthOptionalProps {
  items?: Array<{ id: string | number; title: string; content: ReactNode }>;
  before?: ReactNode;
  placeholder?: string;
  title?: ReactNode;
  children?: ReactNode;
  defaultExpanded?: boolean;
  className?: string;
  style?: any;
}

// CustomTab 컴포넌트
export interface CustomTabProps extends AuthOptionalProps {
  tabMenu?: Array<{ name: string; value: any; content?: any }>;
  onSelectItem?: (value: any, index: number) => void;
  activeTab?: any;
  type?: 'default' | 'box';
  [key: string]: any;
}

// CustomColorPicker 컴포넌트
export interface CustomColorPickerProps extends AuthOptionalProps {
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean | string;
  placeholder?: string;
}

// CustomDatePicker 컴포넌트
export interface CustomDatePickerProps extends AuthOptionalProps {
  type?: 'single' | 'multiButtons' | string;
  disabled?: boolean;
  minDate?: Date | null;
  maxDate?: Date | null;
  referenceDate?: Date | null;
  value?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  error?: string | boolean | null;
  top?: ReactNode;
  bottom?: ReactNode;
  onChange?: (value: any) => void;
  size?: 'small' | 'medium' | 'large' | 'auto' | string;
  resetPeriodBtn?: boolean;
  views?: ('year' | 'month' | 'day')[];
  dateFormat?: 'yyyy-MM-dd' | 'yyyy-MM';
  shouldDisableDate?: (date: Date) => boolean;
  shouldDisableMonth?: (month: Date) => boolean;
  [key: string]: any;
}

// CustomTimePicker 컴포넌트
export interface CustomTimePickerProps extends AuthOptionalProps {
  type?: 'single' | 'range';
  disabled?: boolean;
  minTime?: Date | null;
  maxTime?: Date | null;
  value?: Date | string | null;
  startTime?: Date | string | null;
  endTime?: Date | string | null;
  error?: string | boolean | null;
  top?: ReactNode;
  bottom?: ReactNode;
  onChange?: (value: any) => void;
  adapterLocale?: Locale;
  size?: 'small' | 'medium' | 'large';
  [key: string]: any;
}

// AddressInput 컴포넌트
export interface AddressInputProps extends AuthOptionalProps {
  baseAddress?: string;
  detailAddress?: string;
  zipCode?: string;
  onAddressChange?: (
    baseAddress: string,
    detailAddress: string,
    zipCode: string,
  ) => void;
  error?: string | boolean;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
}

// NoContent 컴포넌트
export interface NoContentProps {
  placeholder?: string;
  align?: string;
}

// CustomScroll 컴포넌트
export interface CustomScrollProps {
  height?: string;
  padding?: string;
  children?: ReactNode;
  showScroll?: boolean;
  [key: string]: any;
}

// FileUpload 관련 컴포넌트
export interface FileNameProps {
  fileName: string;
  onClick?: () => void;
  /** 지정 시 파일명 우측에 문서 미리보기 아이콘 버튼을 렌더링한다 */
  previewFileNo?: string;
}

export interface FileUploadProps extends AuthOptionalProps {
  maxSize?: number;
  maxTotalSize?: number;
  maxCnt?: number;
  disabled?: boolean;
  accept?: string;
  placeholder?: string;
  error?: string;
  onChangeFileData?: (files: File[]) => void;
  defaultFiles?: File[];
}

// Image 컴포넌트
export interface ImageProps extends AuthOptionalProps {
  fileDocId?: string | number;
}

// Icon 컴포넌트
export interface IconProps {
  state?: string;
  width?: string;
  height?: string;
  color?: string;
}

// IconButton 컴포넌트
export interface IconButtonProps extends AuthOptionalProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
  disabled?: boolean;
  [key: string]: any;
}

// CodeCheckbox 컴포넌트
export interface CodeCheckboxProps extends AuthOptionalProps {
  emptyText?: string;
  parentKey?: string;
  url?: string;
  enum?: any[];
  param?: any;
  showAllIfNoParentKey?: boolean;
  label?: string;
  valueName?: string;
  value?: string;
  keyName?: string;
  selectedItems?: any[];
  onChange?: (value: any) => void;
  resetValue?: () => void;
  disabled?: boolean;
  [key: string]: any;
}

// CodeRadio 컴포넌트
export interface CodeRadioProps extends AuthOptionalProps {
  emptyText?: string;
  parentKey?: string;
  url?: string;
  enum?: any[];
  param?: any;
  showAllIfNoParentKey?: boolean;
  label?: string;
  valueName?: string;
  value?: string;
  keyName?: string;
  selectedValue?: any;
  onChange?: (value: any) => void;
  resetValue?: () => void;
  disabled?: boolean;
  sort?: string;
  excludeValues?: string[];
  [key: string]: any;
}

// TypeInput 컴포넌트
export interface TypeInputProps extends AuthOptionalProps {
  type?: string;
  error?: boolean | string;
  value?: string;
  disabled?: boolean;
  placeholder?: string;
  onChange?: (value?: string) => void;
  onBlur?: (value?: string) => void;
  onKeyDownEnter?: (value?: string) => void;
  /** 검색 아이콘 클릭 시 호출됩니다. 현재 입력값을 받습니다. */
  onClickEvent?: (value?: string) => void;
  returnFormattedValue?: boolean;
  maxLength?: number;
  size?: string;
  endAddon?: ReactNode;
  top?: ReactNode;
  bottom?: ReactNode;
  /** 입력창 앞에 둘 요소. 함수면 (현재 표시값, 표시값 변경 함수)를 받습니다. */
  before?: ReactNode | ((value: string, setValue: (value: string) => void) => ReactNode);
  /** 입력창 뒤에 둘 요소. 함수면 (현재 표시값, 표시값 변경 함수)를 받습니다. */
  after?: ReactNode | ((value: string, setValue: (value: string) => void) => ReactNode);
  autoCompleteList?: any[];
  onSelectAutoComplete?: (value: any) => void;
  style?: any;
  [key: string]: any;
}

// CodeSelect 컴포넌트
export interface CodeSelectProps extends AuthOptionalProps {
  type?: 'select' | 'autocomplete';
  size?: string;
  emptyText?: string;
  placeholder?: string;
  parentKey?: string | null;
  url?: string;
  enum?: any;
  param?: any;
  showAllIfNoParentKey?: boolean;
  label?: string;
  valueName?: string;
  value?: string;
  keyName?: string;
  selectedValue?: string | number | string[] | number[];
  onChange?: (value: string | number | string[] | number[]) => void;
  /** 선택 시 원본 객체 전체를 전달하는 콜백 (두 번째 인자로 value 전달) */
  onChangeWithData?: (data: any, value?: any) => void;
  resetValue?: () => void;
  disabled?: boolean;
  error?: boolean | string;
  multiple?: boolean;
  readOnly?: boolean;
  options?: Array<{ value: string | number; label: string }>;
  top?: ReactNode;
  bottom?: ReactNode;
  before?: ReactNode | ((selectedValue: any) => ReactNode);
  after?: ReactNode | ((selectedValue: any) => ReactNode);
  filter?: boolean;
  excludedValues?: (string | number)[];
  [key: string]: any;
}

// CodeTab 컴포넌트
export interface CodeTabProps extends AuthOptionalProps {
  parentKey?: string | null;
  url?: string;
  enum?: any;
  param?: any;
  showAllIfNoParentKey?: boolean;
  valueName?: string;
  keyName?: string;
  tabMenu?: any;
  [key: string]: any;
}

// TableForm 컴포넌트
export interface TableFormProps extends AuthOptionalProps {
  top?: React.ReactNode;
  bottom?: React.ReactNode;
  buttons?: React.ReactNode;
  type?: 'view' | 'edit' | 'create';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  [key: string]: any;
}

// TableListScroll 컴포넌트
export interface TableListScrollProps extends AuthOptionalProps {
  getListFn?: any;
  rowKey: any;
  apiUrl?: string;
  columns: any;
  filter?: any;
  pagePerSize?: number;
  maxHeight?: number;
  [key: string]: any;
}
// Radio 컴포넌트
export interface RadioProps extends AuthOptionalProps {
  children?: ReactNode;
  value?: any;
  checked?: any;
  disabled?: boolean;
  readOnly?: boolean;
  onChange?: (value: any) => void;
  verticalItem?: boolean;
  name?: string;
  [key: string]: any;
}

// RadioGroup 컴포넌트
export interface RadioGroupProps extends AuthOptionalProps {
  children?: ReactNode;
  onChange?: (value: any) => void;
  selectedValue?: any;
  error?: any;
  readOnly?: boolean;
  [key: string]: any;
}

// Textarea 컴포넌트
export interface TextareaProps extends AuthOptionalProps {
  rows?: number;
  maxLength?: number;
  value?: string;
  placeholder?: string;
  [key: string]: any;
}

// Switch 컴포넌트
export interface SwitchProps extends AuthOptionalProps {
  selected?: boolean;
  disabled?: boolean;
  onChange?: () => void;
}

// TimeDiffComponent
export interface TimeDiffComponentProps extends AuthOptionalProps {
  timeToCompare?: any;
}

// Tooltip 컴포넌트
export interface TooltipProps extends AuthOptionalProps {
  content?: string;
  position?: 'top' | 'bottom';
  maxWidth?: string;
  maxLength?: number;
}

// ContractOrgSearchFilter 컴포넌트
export interface ContractOrgSearchFilterProps {
  // 계약 선택 관련
  showContractSelector?: boolean;
  contractValue?: string;
  contractPlaceholder?: string;
  onContractClick?: () => void;

  // 조직 선택 관련
  level1Value?: string;
  level2Value?: string;
  level3Value?: string;
  onOrgChange: (level: 1 | 2 | 3, value: string, label?: string) => void;

  // 커스텀 텍스트
  placeholders?: {
    level1?: string;
    level2?: string;
    level3?: string;
  };

  // 레이아웃
  size?: 'small' | 'medium';
  contractInputSize?: 'small' | 'medium';
  wrapWithFilterGroup?: boolean;

  // 상태
  disabled?: boolean;
  readOnly?: boolean;
  showEmptyOption?: boolean;

  // 최대 레벨 (1, 2, 3 중 선택)
  maxLevel?: 1 | 2 | 3;
}

// OrgHierarchySelector 컴포넌트
export interface OrgHierarchySelectorProps {
  // 값
  hqValue?: string;
  officValue?: string;
  deptValue?: string;

  // 핸들러
  onHqChange: (value: string) => void;
  onOfficChange: (value: string) => void;
  onDeptChange: (value: string) => void;

  // 옵션
  size?: 'small' | 'medium' | string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;

  // 플레이스홀더
  placeholders?: {
    hq?: string;
    offic?: string;
    dept?: string;
  };

  // 레이아웃
  layout?: 'horizontal' | 'vertical';
}
