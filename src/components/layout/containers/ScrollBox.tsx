import { CustomScrollProps } from '@/types/components';
import styled, { css } from 'styled-components';

const scrollThumb = 'rgba(107, 114, 128, 0.5)';

export const scrollBoxScrollbar = css`
  scrollbar-width: thin;
  scrollbar-color: ${scrollThumb} transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${scrollThumb};
    border-radius: 999px;
  }
`;

const ScrollBox = ({
  height = '100%',
  padding,
  children,
  showScroll = false,
  ...props
}: CustomScrollProps) => {
  return (
    <StyledScrollBox
      $height={height}
      $padding={padding}
      $showScroll={showScroll}
      {...props}
    >
      {children}
    </StyledScrollBox>
  );
};
export default ScrollBox;

const StyledScrollBox = styled.div<{
  $height?: string;
  $padding?: string;
  $showScroll?: boolean;
}>`
  height: 100%;
  width: 100%;
  max-height: ${(props) => props.$height};
  padding: ${(props) => props.$padding};
  overflow-y: auto;
  overflow-x: hidden;
  -ms-overflow-style: none;
  scrollbar-width: ${({ $showScroll }) => ($showScroll ? 'thin' : 'none')};

  &::-webkit-scrollbar {
    display: ${({ $showScroll }) => ($showScroll ? 'block' : 'none')};
    width: ${({ $showScroll }) => ($showScroll ? '6px' : '0')};
  }

  &::-webkit-scrollbar-thumb {
    background-color: ${scrollThumb};
    border-radius: 999px;
  }
`;
