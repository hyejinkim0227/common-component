import styled from 'styled-components';

// 동그라미 마커 컴포넌트
const CircleMarker = ({
  color = '#000000',
  size = 12,
  borderColor = 'white',
  borderWidth = 2,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  color?: string;
  size?: number;
  borderColor?: string;
  borderWidth?: number;
}) => {
  return (
    <MarkerDot
      $color={color}
      $size={size}
      $borderColor={borderColor}
      $borderWidth={borderWidth}
      className={className}
      {...props}
    />
  );
};

const MarkerDot = styled.div<{
  $color: string;
  $size: number;
  $borderColor: string;
  $borderWidth: number;
}>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
  border: ${({ $borderWidth, $borderColor }) =>
    `${$borderWidth}px solid ${$borderColor}`};
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
  //transition: transform 0.2s ease;

  // &:hover {
  //   transform: scale(1.2);
  // }
`;

export default CircleMarker;
