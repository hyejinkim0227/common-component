import { StyledRadioProps } from '@/types/styled';
import styled from 'styled-components';

const RadioWrap = styled.fieldset<StyledRadioProps>`
  display: flex;
  align-items: center;
  gap: 10px 20px;
  ${(props) =>
    props.$vertical &&
    `
   flex-direction: column;
   align-items: flex-start;
   `};
`;

const StyledRadio = styled.input`
  margin: 0;
  vertical-align: middle;
  appearance: none;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-400);
  border-radius: 50%;
  width: 16px;
  height: 16px;
  flex-shrink: 0;

  &:checked {
    background-color: var(--color-main-600);
    border: 3px solid var(--color-white);
    box-shadow: 0 0 0 1px var(--color-main-600);

    &:disabled {
      background-color: var(--color-gray-700);
      border: 3px solid var(--color-white);
      box-shadow: 0 0 0 1px var(--color-gray-700);
    }
  }

  &:disabled {
    background-color: var(--color-gray-100);
    cursor: not-allowed;
  }

  &:disabled + span {
    opacity: 0.7;
  }
`;

const Label = styled.label<StyledRadioProps>`
  display: flex;
  align-items: center;
  flex-direction: ${(props) => props.$vertical && 'column'};
  gap: 4px 8px;
  cursor: ${(props) => (props.$disabled ? 'not-allowed' : 'pointer')};

  &:has(> :only-child) {
    gap: 0;
  }
`;

export { Label, RadioWrap, StyledRadio };
