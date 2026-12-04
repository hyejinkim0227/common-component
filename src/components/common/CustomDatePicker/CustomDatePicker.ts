import styled from 'styled-components';
import Flex from '@/components/layout/containers/Flex';

export const getDatePickerWidth = (size) => {
  if (!size || size === 'auto') return '100%';
  if (size === 'small') return '146px';
  if (size === 'medium') return '206px';
  if (size === 'large') return '428px';
  return size; // 사용자 지정 값 (예: '300px')
};

export const CalendarHeaderText = styled(Flex)`
  svg {
    transition: transform 0.2s;
  }
  &.active svg {
    transform: rotate(-180deg);
  }
`;

export const CalendarHeaderContainer = styled(Flex)`
  width: 100%;
  padding: 15px 20px 0;
  justify-content: space-between;
`;

export const ButtonGroupWrapper = styled.div`
  margin-right: 16px;
`;

export const RangeSeparator = styled.span`
  padding: 0 4px;
`;

export const StyledDatePickerWrap = styled.div<{ $size?: string }>`
  flex: ${({ $size }) => ($size === 'auto' ? '1' : 'none')};
`;

export const StyledDatePickerFormControl = styled(Flex)`
  align-items: flex-start;
  gap: 0px;
  width: ${({ $size, $type }) =>
    $type === 'single' ? getDatePickerWidth($size) : 'auto'};

  & > div {
    flex: ${({ $type }) => ($type === 'single' ? '1' : 'none')};
    display: flex;
    align-items: center;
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
    inputProps: {} as Record<string, unknown>,
    sx: {
      backgroundColor: () =>
        disabled ? 'var(--color-gray-100)' : 'var(--color-white)',
      width: getDatePickerWidth(size),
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
    'aria-label': '날짜 선택',
  },
});
