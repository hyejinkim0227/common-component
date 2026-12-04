import styled from 'styled-components';
import { GridProps } from '@/types/components';

const Grid = ({
  gap, //간격: px, em, rem, %, vw,
  columns = [], //그리드 컬럼 갯수 및 너비
  rows = [], //그리드 행 높이
  children,
  style,
  ...props
}: GridProps) => {
  return (
    <StyledGrid $columns={columns} $rows={rows} $gap={gap} style={style} {...props}>
      {children}
    </StyledGrid>
  );
};
export default Grid;
const StyledGrid = styled.div<{
  $gap?: string;
  $columns?: (number | string)[];
  $rows?: (number | string)[];
}>`
  display: grid;
  width: 100%;
  justify-items: stretch;
  align-items: stretch;
  gap: ${(props) => props.$gap};
  ${({ $columns }) =>
    $columns &&
    `grid-template-columns: ${$columns
      .map((col) => (typeof col === 'number' ? `${col}fr` : col))
      .join(' ')};`}
  ${({ $rows }) =>
    $rows &&
    `grid-template-rows: ${$rows
      .map((row) => (typeof row === 'number' ? `${row}fr` : row))
      .join(' ')};`}
`;
