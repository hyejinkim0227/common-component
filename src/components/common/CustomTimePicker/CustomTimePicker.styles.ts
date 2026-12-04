import styled from 'styled-components';
import { StyledTimePickerProps } from '@/types/styled';

// `size` prop에 따른 너비를 계산하는 유틸리티 함수
export const getTimePickerWidth = (size) => {
  if (!size || size === 'auto') return '100%';
  if (size === 'small') return '146px';
  if (size === 'medium') return '206px';
  if (size === 'large') return '428px';
  return size; // 사용자 지정 값 (예: '300px')
};

export const RangeSeparator = styled.span`
  padding: 0 4px;
`;

export const StyledTimePickerWrap = styled.div<StyledTimePickerProps>`
  flex: ${({ $size }) => ($size === 'auto' ? '1' : 'none')};
`;

export const StyledTimePickerFormControl = styled.div<StyledTimePickerProps>`
  align-items: flex-start;
  gap: 4px;
  display: flex;
  width: ${({ $size, $type }) =>
    $type === 'single'
      ? getTimePickerWidth($size)
      : 'auto'}; /* single일 때만 컨테이너 너비 설정 */

  & > div {
    flex: ${({ $type }) =>
      $type === 'single' ? '1' : 'none'}; /* single일 때만 내부 div가 확장 */
    display: flex;

    gap: 0;
    min-width: 0;
  }
`;

export const getSlotProps = (disabled, isError, error, size) => ({
  layout: {
    sx: {
      '& .MuiDayCalendar-monthContainer + .MuiDayCalendar-monthContainer': {
        display: 'none',
      },
      '.MuiPickersDay-today': {
        backgroundColor: 'var(--color-primary-light)',
        borderColor: 'var(--color-primary) !important',
        color: 'var(--color-primary)',
      },
      '.MuiPickersDay-root': {
        fontWeight: 600,
        lineHeight: 1,
        '&:hover': {
          backgroundColor: 'var(--color-primary-light)',
        },
        '&:focus': {
          backgroundColor: 'var(--color-primary-light)',
          '&.Mui-selected': {
            backgroundColor: 'var(--color-primary)',
          },
        },
        '&.Mui-selected': {
          backgroundColor: 'var(--color-primary)',
          border: 'none',
          color: 'var(--color-white)',
          fontWeight: '700',
        },
        '&.Mui-selected:hover': {
          backgroundColor: 'var(--color-primary)',
          border: 'none',
          color: 'var(--color-white)',
        },
      },
      '.MuiPickersYear-root .Mui-selected': {
        backgroundColor: 'var(--color-primary)',
        fontWeight: 600,
        '&:focus': {
          backgroundColor: 'var(--color-primary)',
        },
      },
    },
  },
  textField: {
    size: 'small' as const,
    placeholder: 'hh:mm',
    sx: {
      backgroundColor: () =>
        disabled ? 'var(--color-gray-100)' : 'var(--color-white)',
      width: getTimePickerWidth(size),
      '.MuiOutlinedInput-input': {
        fontSize: '14px',
        padding: '0 0 0 12px',
        height: '36px',
        color: disabled ? 'var(--color-gray-500)' : 'var(--color-font)',
        WebkitTextFillColor: disabled
          ? 'var(--color-gray-500)'
          : 'var(--color-font)',
        '&::placeholder': {
          color: 'var(--color-gray-500)!important',
        },
      },
      '.MuiOutlinedInput-notchedOutline': {
        borderColor: () => {
          if (isError) return 'var(--color-error)';
          if (disabled) return 'var(--color-gray-300)!important';
          return 'var(--color-gray-400)';
        },
        borderWidth: '1px !important',
      },
      '&.Mui-focused.MuiOutlinedInput-notchedOutline': {
        borderColor: 'var(--color-gray-800) !important',
      },
      '&.Mui-error .MuiOutlinedInput-notchedOutline': {
        borderColor: 'var(--color-error) !important',
      },
      '.MuiFormHelperText-root': {
        margin: '4px 0 0 !important',
        fontSize: '12px !important',
        color: error
          ? 'var(--color-error) !important'
          : 'var(--color-gray-600) !important',
      },
      '.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: 'var(--color-gray-800) !important',
      },
    },
    InputProps: {
      sx: {
        '& .MuiInputAdornment-root': {
          marginLeft: 0,
        },
      },
    },
  },
  openPickerButton: {
    disableRipple: true,
    'aria-label': '시간 선택',
    sx: {
      '& svg': {
        width: '20px',
        height: '20px',
      },
    },
  },
});
