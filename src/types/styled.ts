// Styled Components 관련 타입 정의

export interface StyledButtonProps {
  $type?: string;
  $size?: string;
  $fullWidth?: boolean;
}

export interface StyledButtonGroupProps {
  $selected?: boolean;
}

export interface StyledCheckboxProps {
  disabled?: boolean;
}

export interface StyledInputProps {
  /** 문자열이면 에러 메시지가 있는 상태입니다. */
  $error?: boolean | string;
  $fullWidth?: boolean;
  $size?: string;
  disabled?: boolean;
}

export interface StyledTextProps {
  $color?: string;
  $type?: string;
  $weight?: string;
  $align?: string;
  $ellipsis?: boolean | number;
  $bullet?: boolean;
  $styled?: any;
  $whiteSpace?: 'normal' | 'nowrap' | 'pre' | 'pre-line' | 'pre-wrap';
}

export interface StyledModalProps {
  $size?: string;
  $isOpen?: boolean;
}

export interface StyledGridProps {
  $gap?: string;
  $justify?: string;
  $align?: string;
  $column?: boolean;
  $ratio?: number[];
}

export interface StyledAccordionProps {
  $expanded?: boolean;
  $disabled?: boolean;
}

export interface StyledTooltipProps {
  $position?: 'top' | 'bottom' | 'left' | 'right';
  $visible?: boolean;
  $maxWidth?: string;
}

export interface StyledRadioProps {
  $vertical?: boolean;
  $disabled?: boolean;
}

export interface StyledSelectProps {
  $size?: string;
  $error?: boolean;
  $disabled?: boolean;
}

export interface StyledTimePickerProps {
  $size?: string;
  $type?: 'single' | 'range';
}

export interface StyledTableProps {
  $align?: string;
  $width?: string;
}

export interface StyledNoContentProps {
  $align?: string;
}
