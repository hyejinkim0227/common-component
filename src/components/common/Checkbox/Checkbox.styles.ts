import { StyledCheckboxProps } from '@/types/styled';
import styled from 'styled-components';

import Flex from '@/components/layout/containers/Flex';

export const CheckBoxWrap = styled.div<StyledCheckboxProps>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
  label {
    cursor: pointer;
  }
`;

export const StyledCheckbox = styled.div`
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;

  svg {
    pointer-events: none;
  }
`;

export const StyledCheckboxGroup = styled(Flex)`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  /* padding: 20px;
  background-color: var(--color-gray-100);
  border: 1px solid var(--color-gray-400); */
  margin-top: 10px;
  border-radius: 4px;
`;
