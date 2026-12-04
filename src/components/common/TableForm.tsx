import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import { useAuthority } from '@/hooks/useAuthority';
import styled, { css } from 'styled-components';

interface TableFormProps {
  top?: React.ReactNode;
  bottom?: React.ReactNode;
  buttons?: React.ReactNode;
  type?: 'view' | 'edit' | 'create';
  children?: React.ReactNode;
  style?: React.CSSProperties;
  auth?: any;
  fallback?: React.ReactNode;
  [key: string]: any;
}

const TableForm: React.FC<TableFormProps> = ({
  top,
  bottom,
  buttons,
  type = 'create',
  children,
  auth,
  fallback = null,
  ...props
}) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  return (
    <StyledTable style={props.style}>
      {top && (
        <TableTop>
          {top}
          {buttons && <ButtonWrap>{buttons}</ButtonWrap>}
        </TableTop>
      )}
      <TableFormWrap {...props} $type={type}>
        {children}
      </TableFormWrap>
      {bottom}
    </StyledTable>
  );
};

export default TableForm;

interface TdProps {
  colSpan?: number;
  rowSpan?: number;
  align?: string;
  className?: string;
  children?: React.ReactNode;
}

export const Td: React.FC<TdProps> = ({
  colSpan,
  rowSpan,
  align,
  className,
  children,
}) => {
  const isString = typeof children === 'string';
  return (
    <td
      colSpan={colSpan}
      rowSpan={rowSpan}
      className={`${className || ''} ${align || ''}`}
    >
      {isString ? (
        <Text ellipsis={2} title={children}>
          {children}
        </Text>
      ) : (
        children
      )}
    </td>
  );
};
export const ButtonWrap = styled(Flex)`
  margin-left: auto;
  gap: 8px;
`;

export const TableTop = styled.div`
  display: flex;
  align-items: flex-end;
`;

const requiredStyle = css`
  &.rqd:after {
    content: '*';
    display: inline-block;
    width: 7px;
    color: var(--color-error);
  }
`;
const StyledTable = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 16px;
`;
const TableFormWrap = styled.div<{ $type?: string }>`
  width: 100%;
  border-top: 1px solid var(--color-gray-800);
  border-bottom: 1px solid var(--color-gray-800);
  table {
    width: 100%;
    border-collapse: collapse;
    thead {
      th {
        text-align: center;
      }
    }
    tbody {
      th,
      td {
        text-align: left;
      }
    }
    th,
    td {
      vertical-align: middle;
      border-bottom: 1px solid var(--color-gray-300);
      &.center {
        text-align: center;
      }
      &.right {
        text-align: right;
      }
      &.top {
        vertical-align: top;
      }
    }
    th {
      height: 42px;
      padding: 12px 16px;
      font-weight: 600;
      + td {
        text-align: left;
        border-left: 1px solid var(--color-gray-300);
      }
    }
    td {
      padding: 13px 16px;
      background-color: var(--color-white);
    }
    tr {
      &:first-of-type:not(:last-of-type) {
        border-bottom: 1px solid var(--color-gray-300);
      }
    }
    tbody:not(:has([rowspan], [colspan])) tr:last-of-type,
    thead:not(:has([rowspan], [colspan])) tr:last-of-type {
      th,
      td {
        border-bottom: none;
      }
    }

    th {
      background-color: var(--color-gray-100);
      ${(props) => props.$type !== 'view' && requiredStyle}
    }
  }
`;
