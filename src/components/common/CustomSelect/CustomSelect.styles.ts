import Text from '@/components/common/Text';
import { StyledSelectProps } from '@/types/styled';
import {
  Autocomplete,
  FormControl,
  MenuItem,
  OutlinedInput,
  Select,
} from '@mui/material';
import styled from 'styled-components';

type FieldState = { $error?: unknown; $disabled?: boolean };

const getBackgroundColor = ({ $disabled }: FieldState) =>
  $disabled ? 'var(--color-gray-100)' : 'var(--color-white)';

const getRootBackgroundColor = ({ $disabled }: FieldState) =>
  $disabled ? 'var(--color-gray-100)' : 'transparent';

const getFocusBorderColor = ({ $error }: FieldState) =>
  $error ? 'var(--color-error)' : 'var(--color-gray-800)';

const getFieldsetBorderColor = ({ $error, $disabled }: FieldState) => {
  if ($error) return 'var(--color-error)';
  if ($disabled) return 'var(--color-gray-300) !important';
  return 'var(--color-gray-400)';
};

const getDisabledTextFill = ({ $disabled }: FieldState) =>
  $disabled ? 'var(--color-gray-500)' : 'var(--color-font)';

//export const StyledSelectWrap = styled.div`
export const StyledSelectWrap = styled.div.withConfig({
  // DOM에 전달하고 싶지 않은 prop을 이 배열에 추가
  shouldForwardProp: (prop) =>
    !['enum', 'parentKey', 'url', 'showAllIfNoParentKey', 'tag'].includes(prop),
})<StyledSelectProps>`
  flex: ${({ $size }) => ($size === 'auto' ? '1' : 'none')};
`;

export const StyledFormControlWrap = styled.div<StyledSelectProps>`
  align-items: flex-start;
  gap: 4px;
  display: ${({ $size }) =>
    !$size || $size === 'auto' ? 'flex' : 'inline-flex'};
`;

export const StyledFormControl = styled(FormControl)<StyledSelectProps>`
  width: ${({ $size }) => {
    if (!$size || $size === 'auto') {
      return '100%';
    }
    if ($size === 'xsmall') {
      return '132px';
    }
    if ($size === 'small') {
      return '146px';
    }
    if ($size === 'medium') {
      return '206px';
    }
    if ($size === 'large') {
      return '428px';
    }
    return $size;
  }};
  height: 36px;
  background-color: ${getBackgroundColor};

  &::placeholder {
    color: var(--color-gray-500) !important;
    font-size: var(--font-size);
  }

  & .MuiSelect-select {
    padding: 0;
  }

  & .MuiOutlinedInput-root {
    background-color: ${getRootBackgroundColor};
    height: 36px;
    font-size: var(--font-size);
    min-width: 55px;

    &:hover:not(.Mui-disabled) .MuiOutlinedInput-notchedOutline {
      border-color: var(--color-gray-800);
    }

    &.Mui-focused .MuiOutlinedInput-notchedOutline {
      border-color: ${getFocusBorderColor};
    }

    fieldset {
      border-width: 1px !important;
      border-color: ${getFieldsetBorderColor} !important;
    }

    &.Mui-disabled .MuiOutlinedInput-input {
      color: var(--color-gray-500) !important;
      -webkit-text-fill-color: ${getDisabledTextFill};
    }

    &.Mui-disabled .MuiOutlinedInput-input::placeholder {
      color: var(--color-gray-500) !important;
    }
  }
`;

export const StyledSelect = styled(Select)`
  text-align: left;
  line-height: 1.5;
  width: 100%;

  .MuiOutlinedInput-input {
    padding: 6px 12px;
    color: var(--color-font);
    padding-right: 40px;
  }

  &.Mui-disabled {
    background-color: var(--color-gray-100);
  }
  &.Mui-disabled .MuiOutlinedInput-input {
    color: var(--color-gray-500) !important;
    -webkit-text-fill-color: var(--color-gray-500) !important;
    background-color: var(--color-gray-100);
  }

  &.Mui-disabled .MuiOutlinedInput-input::placeholder {
    color: var(--color-gray-500) !important;
  }
`;

export const StyledOutlinedInput = styled(OutlinedInput)`
  width: 100%;
`;

export const StyledAutocomplete = styled(Autocomplete)`
  width: 100%;
  text-align: left;
  line-height: 1.5;

  & .MuiOutlinedInput-root {
    padding: 6px 40px 6px 12px !important;
    font-size: var(--font-size);
    line-height: 1.5;
    position: relative;
    overflow: visible;
  }

  & .MuiAutocomplete-input {
    padding: 0 !important;
    font-size: var(--font-size);
    line-height: 1.5;
    color: var(--color-font);
  }

  & .MuiAutocomplete-endAdornment {
    position: absolute;
    right: 4px !important;
    top: 48%;
    transform: translateY(-50%);
    margin-right: 0px;
  }

  & .MuiAutocomplete-popupIndicator {
    display: block;
    position: absolute;
    right: -4px;
    top: 50%;
    transform: translateY(-50%);
    //margin-right: 12px;
    //margin-top: 3px;
  }

  & .MuiAutocomplete-clearIndicator {
    display: none;
    visibility: unset;
  }

  & .MuiAutocomplete-tag {
    font-size: var(--font-size);
    line-height: 1.5;
  }

  & .MuiChip-label {
    font-size: var(--font-size);
    line-height: 1.5;
  }
` as typeof Autocomplete;

export const StyledIconWrapper = styled.div<{ $isClickable?: boolean }>`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  margin-right: 12px;
  margin-top: 3px;
  pointer-events: ${({ $isClickable }) => ($isClickable ? 'auto' : 'none')};
`;

export const StyledPlaceholder = styled(Text)`
  color: var(--color-gray-500);
`;

export const StyledFilterBox = styled.li`
  padding: 12px 12px 8px;
  background-color: var(--color-white);
  position: sticky;
  top: 0;
  z-index: 1;
`;

export const StyledNoData = styled.li`
  padding: 20px 12px 24px;
  background-color: var(--color-white);
`;

export const StyledMenuItem = styled(MenuItem)`
  text-align: left;
  font-size: var(--font-size) !important;
  height: 36px;
  padding: 9px 11px;
  color: var(--color-font);

  &.MuiMenuItem-root.Mui-selected {
    background-color: unset;
    font-weight: 600;
    color: var(--color-main-700);
    -webkit-text-fill-color: var(--color-main-700);
  }

  &.Mui-focusVisible {
    background-color: var(--color-main-700);
    color: var(--color-white);
  }

  &:hover {
    background-color: var(--color-main-100) !important;
  }
`;

const scrollbarSx = {
  scrollbarWidth: 'thin' as const,
  '&::-webkit-scrollbar': {
    width: '4px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'var(--color-white)',
    borderRadius: '4px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'var(--color-gray-400)',
    borderRadius: '4px',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'var(--color-gray-500)',
  },
};

export const menuProps = {
  PaperProps: {
    sx: {
      marginTop: '4px',
      color: 'var(--color-black)',
      border: '1px solid var(--color-gray-400)',
      boxShadow: 'none',
      backgroundColor: 'var(--color-white)',
      ...scrollbarSx,
      '.MuiMenu-list': {
        paddingTop: '0px',
        paddingBottom: '0px',
      },
    },
  },
};

export const autocompleteProps = {
  slotProps: {
    paper: {
      sx: {
        marginTop: '4px',
        color: 'var(--color-black)',
        border: '1px solid var(--color-gray-400)',
        boxShadow: 'none',
        backgroundColor: 'var(--color-white)',
      },
    },
  },
  ListboxProps: {
    sx: {
      paddingTop: '0px',
      paddingBottom: '0px',
      ...scrollbarSx,
      '& .MuiAutocomplete-option': {
        textAlign: 'left',
        fontSize: 'var(--font-size) !important',
        height: '36px',
        padding: '9px 11px',
        color: 'var(--color-font)',
        '&.Mui-focused': {
          backgroundColor: 'var(--color-main-100) !important',
        },
        '&[aria-selected="true"]': {
          backgroundColor: 'unset',
          fontWeight: '600',
          color: 'var(--color-main-700)',
        },
        '&[aria-selected="true"].Mui-focused': {
          backgroundColor: 'var(--color-main-100) !important',
          fontWeight: '600',
          color: 'var(--color-main-700)',
        },
      },
    },
  },
};
