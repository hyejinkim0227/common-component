import ScrollBox from '@/components/layout/containers/ScrollBox';
import Popover from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';
import React from 'react';
import styled from 'styled-components';

interface LayerPopupProps {
  trigger: React.ReactNode | ((isOpen: boolean) => React.ReactNode);
  children: React.ReactNode;
  [key: string]: any;
}

/**
 * 레이어 팝업 컴포넌트
 *
 * @param {React.ReactNode | Function} trigger - 팝업을 열기 위한 트리거 요소 (열림 상태를 인자로 받는 함수 가능)
 * @param {React.ReactNode} children - 팝업 내부에 표시될 컨텐츠
 */
const LayerPopup = ({ trigger, children, ...props }: LayerPopupProps) => {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const isOpen = Boolean(anchorEl);

  return (
    <>
      <TriggerWrapper onClick={openPopover} role='button' tabIndex={0}>
        {typeof trigger === 'function' ? trigger(isOpen) : trigger}
      </TriggerWrapper>
      <Popover
        target={anchorEl}
        handleClose={closePopover}
        originEl={true}
        isHeader={false}
        {...props}
      >
        <ScrollBox padding='8px 0px' {...(props.scrollProps || {})}>
          {children}
        </ScrollBox>
      </Popover>
    </>
  );
};

export default LayerPopup;

const TriggerWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline: none;
  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;

