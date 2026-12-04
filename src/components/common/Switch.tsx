import { useState } from 'react';
import styled from 'styled-components';

import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';

type SwitchProps = AuthOptionalProps & {
  selected?: boolean;
  disabled?: boolean;
  onChange?: () => void;
  /** 스위치의 접근 가능한 이름 */
  'aria-label'?: string;
  /** 스위치 이름으로 쓸 요소의 id */
  'aria-labelledby'?: string;
};

const Switch = ({
  selected,
  disabled,
  onChange,
  auth,
  fallback = null,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: SwitchProps) => {
  const { can } = useAuthority(auth);

  const [isToggleOn, setIsToggleOn] = useState(selected);

  if (auth && !can) return fallback;

  const handleSwitchChange = () => {
    if (disabled) {
      return;
    }
    setIsToggleOn(!isToggleOn);
    if (onChange) {
      onChange();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSwitchChange();
    }
  };

  return (
    <ToggleWrap
      onClick={handleSwitchChange}
      onKeyDown={handleKeyDown}
      role='switch'
      aria-checked={isToggleOn}
      aria-disabled={disabled}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      tabIndex={disabled ? -1 : 0}
    >
      <Toggle $isToggleOn={isToggleOn}>
        <ToggleButton $isToggleOn={isToggleOn}></ToggleButton>
      </Toggle>
    </ToggleWrap>
  );
};

export default Switch;

export const ToggleWrap = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Toggle = styled.div<{ $isToggleOn?: boolean }>`
  transition: all 0.3s;
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 100px;
  outline: none;
  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
  padding: 0 3px;
  ${(props) =>
    props.$isToggleOn
      ? 'background-color: var(--color-main-600)'
      : 'background-color: var(--color-gray-300)'};
`;

export const ToggleButton = styled.div<{ $isToggleOn?: boolean }>`
  transition: all 0.3s;
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  margin-top: 3px !important;
  background-color: var(--color-white);

  transform: ${(props) =>
    props.$isToggleOn ? 'translateX(20px)' : 'translateX(0px)'};
`;
