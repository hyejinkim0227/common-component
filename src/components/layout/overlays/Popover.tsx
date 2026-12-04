import Flex from '@/components/layout/containers/Flex';
import Popover from '@mui/material/Popover';
import type { HTMLAttributes, ReactNode } from 'react';
import styled, { css } from 'styled-components';

interface CustomPopoverProps extends HTMLAttributes<HTMLDivElement> {
  /** 팝오버를 연 요소. 없으면 닫힌 상태입니다. */
  target?: Element | null;
  handleClose?: () => void;
  /** true면 target 아래에 붙여서 엽니다. */
  originEl?: boolean;
  /** true면 헤더 아래 위치(top 76px)로 엽니다. */
  isHeader?: boolean;
  children?: ReactNode;
}

const CustomPopover = ({
  target,
  handleClose,
  originEl = false,
  isHeader = true,
  children,
  ...props
}: CustomPopoverProps) => {
  return (
    <StyledPopover
      open={Boolean(target)}
      anchorPosition={{ top: 0, left: 0 }}
      onClose={handleClose}
      $originEl={originEl}
      $isHeader={isHeader}
      {...(originEl
        ? {
            anchorEl: target,
            anchorReference: 'anchorEl' as const,
            anchorOrigin: {
              vertical: 'bottom' as const,
              horizontal: 'left' as const,
            },
          }
        : {
            anchorReference: 'anchorPosition' as const,
          })}
    >
      <div {...props}>{children}</div>
    </StyledPopover>
  );
};
export default CustomPopover;

const positionEl = css`
  top: 76px !important;
`;
const positionScreen = css`
  right: 32px;
  top: 76px !important;
  left: auto !important;
`;
const StyledPopover = styled(Popover)<{ $originEl?: boolean; $isHeader?: boolean }>`
  > .MuiPaper-root {
    ${({ $originEl, $isHeader }) =>
      $isHeader && ($originEl !== false ? positionEl : positionScreen)}
    color: inherit;
    border-radius: 8px;
    box-shadow: var(--shadow-content);
    background-color: var(--color-white);
    overflow-y: hidden;
  }
`;

export const PopoverHead = styled(Flex)`
  border-bottom: 1px solid var(--color-gray-300);
  padding-top: 24px;
  padding-left: 24px;
  padding-right: 24px;
  padding-bottom: 18px;
`;
export const PopoverBody = styled(Flex)`
  padding-left: 24px;
  padding-right: 24px;
`;
export const PopoverFooter = styled(Flex)`
  padding: 24px;
  border-top: 1px solid var(--color-gray-300);
`;
