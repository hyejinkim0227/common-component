import styled from 'styled-components';
import { StyledTooltipProps } from '@/types/styled';

export const TooltipWrapper = styled.div`
  display: block;
  position: relative;
  width: 18px;
  height: 18px;
`;

export const TooltipTrigger = styled.div`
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

export const TooltipContent = styled.div<StyledTooltipProps>`
  max-width: ${(props) => props.$maxWidth || '380px'};
  pointer-events: none;
  user-select: none;
`;

export const TooltipArrow = styled.div<StyledTooltipProps>`
  position: absolute;
  width: 0;
  height: 0;

  ${(props) => {
    switch (props.$position) {
      case 'top':
        return `
          bottom: -12px;
          border-left: 12px solid transparent;
          border-right: 12px solid transparent;
          border-top: 12px solid var(--color-gray-900);
        `;
      case 'left':
        return `
          right: -12px;
          border-top: 12px solid transparent;
          border-bottom: 12px solid transparent;
          border-left: 12px solid var(--color-gray-900);
        `;
      case 'right':
        return `
          left: -12px;
          border-top: 12px solid transparent;
          border-bottom: 12px solid transparent;
          border-right: 12px solid var(--color-gray-900);
        `;
      case 'bottom':
      default:
        return `
          top: -12px;
          border-left: 12px solid transparent;
          border-right: 12px solid transparent;
          border-bottom: 12px solid var(--color-gray-900);
        `;
    }
  }}
`;

export const TooltipBox = styled.div`
  background-color: var(--color-gray-900);
  border-radius: 12px;
  padding: 24px;
  position: relative;
  //max-height: 120px;
`;

export const TooltipText = styled.div`
  color: var(--color-gray-100);
  line-height: 18.2px;
  letter-spacing: 0;
  white-space: pre-wrap;
  text-align: left;
`;
