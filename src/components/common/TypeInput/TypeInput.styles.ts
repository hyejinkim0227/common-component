import { StyledInputProps } from '@/types/styled';
import styled from 'styled-components';

import TextField from '@mui/material/TextField';

// 외부 컨테이너
export const StyledInputWrap = styled.div<StyledInputProps>`
  flex: ${({ $size }) => ($size === 'auto' ? '1' : 'none')};
`;

export const TypeInputWrapper = styled.div<StyledInputProps>`
  position: relative;
  align-items: center;
  display: ${({ $size }) =>
    $size && $size !== 'auto' ? 'inline-flex' : 'flex'};
  gap: 4px;
`;
type FieldState = { $error?: unknown; disabled?: boolean };

const getFocusBorderColor = ({ $error }: FieldState) =>
  $error ? 'var(--color-error)' : 'var(--color-gray-800)';
const getFieldsetBorderColor = ({ $error, disabled }: FieldState) => {
  if ($error) return 'var(--color-error)';
  if (disabled) return 'var(--color-gray-300) !important';
  return 'var(--color-gray-400)';
};
const getBackgroundColor = ({ disabled }: FieldState) =>
  disabled ? 'var(--color-gray-100)' : 'var(--color-white)';

export const StyledTextField = styled(TextField)<
  StyledInputProps & { $align?: string }
>`
  & + button {
    margin-left: 6px;
  }

  margin: 0;
  width: ${({ $size }) => {
    if (!$size || $size === 'auto') {
      return '100%';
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

  .MuiOutlinedInput-root {
    position: relative;
    border: 1px solid;
    border-color: ${getFieldsetBorderColor};
    border-radius: 4px;
    background-color: ${getBackgroundColor};
    min-height: 36px;
    padding: 0;

    &::placeholder {
      color: var(--color-gray-500);
      font-size: var(--font-size);
    }

    &.Mui-focused {
      box-shadow: none;
      border-color: ${getFocusBorderColor};
    }

    .MuiInputBase-input {
      padding: 7px 12px;
      text-align: ${({ $align }) => $align || 'left'};

      &::placeholder {
        text-align: left;
      }
    }
  }

  .MuiOutlinedInput-notchedOutline {
    border: none;
  }

  .MuiOutlinedInput-input {
    font-size: var(--font-size);
  }

  &::placeholder {
    color: var(--color-gray-500);
    font-size: var(--font-size);
  }

  &.Mui-error {
    border-color: var(--color-error);
    color: var(--color-error);
  }

  &.Mui-disabled {
    color: var(--color-gray-500);
  }
`;

// 자동완성 컨테이너
export const AutoCompleteList = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 10;
  background-color: #fff;
  border-radius: 4px;
  border: 1px solid var(--color-gray-300);
  border-top: none;
  list-style: none;
  margin: 0;
  padding: 5px 0;
  max-height: 160px;
  overflow-y: auto;
`;

// 자동완성 항목 스타일
export const AutoCompleteItem = styled.li`
  padding: 8px 12px;
  cursor: pointer;
  border-bottom: 1px solid var(--color-gray-100);

  &:hover {
    background-color: var(--color-gray-100);
  }
`;
