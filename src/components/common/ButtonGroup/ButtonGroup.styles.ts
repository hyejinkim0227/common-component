import styled, { css } from 'styled-components';
import { StyledButtonGroupProps } from '@/types/styled';

export const StyledButtonGroup = styled.div`
  display: flex;
`;

export const StyledButton = styled.button<StyledButtonGroupProps>`
  cursor: pointer;
  min-width: 52px;
  height: 36px;
  padding: 0 8.36px;
  background-color: var(--color-white);
  border-radius: 0;
  line-height: 2;
  transition: all 0.2s ease-in-out;
  border: 1px solid var(--color-gray-400);
  word-break: keep-all;

  & + & {
    margin-left: -1px;
  }
  &:first-of-type {
    border-radius: 4px 0 0 4px;
  }

  &:last-of-type {
    border-radius: 0 4px 4px 0;
  }

  ${(props) =>
    props.$selected &&
    css`
      position: relative;
      z-index: 1;
      color: var(--color-main-600);
      background: var(--color-main-100);
      border-color: var(--color-main-600);
    `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
