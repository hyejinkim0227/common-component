import { StyledTableProps } from '@/types/styled';
import styled from 'styled-components';

import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';

export { VisuallyHiddenCaption } from '@/components/common/VisuallyHidden';

export const TableListWrap = styled.div`
  width: 100%;
`;

export const TableTop = styled.div`
  display: flex;
  align-items: flex-end;
  margin-bottom: 16px;
`;

export const ButtonWrap = styled(Flex)`
  margin-left: auto;
  gap: 8px;
`;

export const TableWrap = styled.div<{
  $verticalAlign?: 'top' | 'middle' | 'bottom';
  $bodyMaxHeight?: string;
}>`
  border-top: 1px solid var(--color-gray-800);
  border-bottom: 1px solid var(--color-gray-800);
  overflow-x: auto;

  /* 본문 최대 높이가 지정되면 세로 스크롤 + 헤더/합계 고정 */
  ${({ $bodyMaxHeight }) =>
    $bodyMaxHeight
      ? `
    max-height: ${$bodyMaxHeight};
    overflow-y: auto;

    /* 헤더 상단 고정. border-collapse 로 사라지는 경계선은 box-shadow 로 보완 */
    thead th {
      position: sticky;
      top: 0;
      z-index: 2;
      box-shadow: inset 0 -1px 0 var(--color-gray-300);
    }
    /* 그룹 헤더(2행)일 때 두 번째 행은 첫 행 높이(42px)만큼 내려 고정 */
    thead tr:nth-of-type(2) th {
      top: 42px;
    }
  `
      : ''}

  table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    th,
    td {
      vertical-align: ${({ $verticalAlign }) =>
        $verticalAlign || 'middle'} !important;
      border-bottom: 1px solid var(--color-gray-300);
    }
    tbody {
      position: relative;
    }
    th {
      text-align: center !important;
      height: 42px;
      padding: 4px 16px;
      font-weight: 600;
      word-break: keep-all;

      + td {
        border-left: 1px solid var(--color-gray-300);
      }

      background-color: var(--color-gray-100);
    }

    td {
      height: 45px;
      padding: 4px 16px;
      background-color: var(--color-white);
    }

    tr {
      &:first-of-type {
        border-bottom: 1px solid var(--color-gray-300);
      }

      &:last-of-type {
        td {
          border-bottom: none;
        }
      }

      /* 마지막 행이 보조 행이면, 보조 행까지 병합된 윗행 셀도 표 하단에 닿으므로 선을 없앤다 */
      &:has(+ tr.sub-row:last-of-type) td[rowspan] {
        border-bottom: none;
      }
    }
  }
`;

export const RowHover = styled.tr<{ $disabled?: boolean }>`
  &:hover {
    td {
      background-color: ${({ $disabled }) =>
        $disabled ? 'var(--color-white)' : 'var(--color-main-100)'};
    }
  }
`;

export const CheckboxColumn = styled.th`
  width: 40px;
  padding: 0;
`;

export const Cell = styled.td<StyledTableProps>`
  text-align: ${({ $align }) => $align || 'left'};
`;

export const HeaderCell = styled.th<StyledTableProps>`
  text-align: ${({ $align }) => $align || 'left'};
  width: ${({ $width }) => $width || 'auto'};
  position: relative;
  background-color: var(--color-gray-100);
  height: 42px;
  padding: 12px 16px;
  font-weight: 600;

  &.rqd:after {
    content: '*';
    display: inline-block;
    width: 7px;
    color: var(--color-error);
  }
`;
export const HeaderName = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  word-break: keep-all;
  position: relative;
`;

export const TotalInfoRow = styled.div`
  /* Add styles if needed */
`;

export const NoContentWrap = styled.div`
  min-height: 200px;
  height: auto;
  display: flex;
  width: 100%;
  position: relative;
  justify-content: center;
  align-items: center;
`;

export const BottomWrap = styled.div`
  margin-top: 16px;
`;

export const SortArrow = styled.div`
  display: inline-block;
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%);
  width: 10px;
  height: 16px;
  margin-left: 4px;
  opacity: 0;

  th:hover & {
    opacity: 1;
  }

  th:hover .arrow-up,
  th:hover .arrow-down {
    opacity: 1;
  }
`;

export const SortArrowUp = styled.div`
  width: 8px;
  height: 8px;
  display: flex;
  position: absolute;
  top: 0;
  cursor: pointer;
`;

export const SortArrowDown = styled.div`
  width: 8px;
  height: 8px;
  display: flex;
  position: absolute;
  top: 8px;
  cursor: pointer;
`;

export const TotalRows = styled(Text)`
  margin-right: 20px;
  font-weight: bold;
  > span {
    color: var(--color-main-600);
  }
`;
