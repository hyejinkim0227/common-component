import { Children, cloneElement, isValidElement, ReactNode } from 'react';
import styled from 'styled-components';

interface FlexProps {
  align?: string;
  gap?: string;
  justify?: string;
  column?: boolean;
  lineBreak?: boolean;
  ratio?: (number | string)[];
  children?: ReactNode;
  inline?: boolean;
  width?: string;
  [key: string]: any;
}

const Flex = ({
  align = 'center', //수직정렬 : flex-start, flex-end, stretch
  gap = '4px', //간격: px, em, rem, %, vw, vh
  justify = 'flex-start', //수평정렬 : flex-end, center, space-betwwen, space-around
  column = false, //축변경 true: 수직배치
  lineBreak = false, //행 2줄이상
  ratio = [], //자식노드 비율
  children,
  inline,
  width, //flex컨테이너 너비
  ...props
}: FlexProps) => {
  return (
    <StyledFlex
      $column={column}
      $lineBreak={lineBreak}
      $align={align}
      $gap={gap}
      $justify={justify}
      $inline={inline}
      $width={width}
      {...props}
    >
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;

        const newStyle = { ...child.props.style };

        if (ratio.length > 0) {
          const currentRatio = ratio[index];
          newStyle.flex =
            typeof currentRatio === 'number' ? currentRatio : 'none';
          newStyle.width =
            typeof currentRatio === 'string' ? currentRatio : undefined;
        }

        return cloneElement(child, {
          key: `${child?.key}_${index}`,
          style: newStyle,
        });
      })}
    </StyledFlex>
  );
};
export default Flex;
const StyledFlex = styled.div<{
  $column?: boolean;
  $lineBreak?: boolean;
  $align?: string;
  $gap?: string;
  $justify?: string;
  $inline?: boolean;
  $width?: string;
}>`
  display: ${(props) => (props.$inline ? 'inline-flex' : 'flex')};
  flex-direction: ${(props) => (props.$column ? 'column' : 'row')};
  flex-wrap: ${(props) => (props.$lineBreak ? 'wrap' : 'nowrap')};
  align-items: ${(props) => props.$align};
  justify-content: ${(props) => props.$justify};
  gap: ${(props) => (props.$gap ? props.$gap : null)};
  width: ${(props) => props.$width || 'auto'};
`;
