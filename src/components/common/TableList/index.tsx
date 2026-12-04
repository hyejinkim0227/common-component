/**
 * TableList 컴포넌트
 *
 * @param {Array<Object>} columns - 테이블의 컬럼 정의 배열
 *   - id: 컬럼 식별자
 *   - headerName: 헤더에 표시될 텍스트
 *   - tooltip: 헤더에 표시할 툴팁 텍스트 (선택사항)
 *   - tooltipPosition: 툴팁 위치 ('top', 'bottom') 기본값: 'bottom'
 *   - tooltipMaxLength: 컬럼 툴팁 텍스트 최대 글자 수 (선택사항)
 *   - align: 정렬 방향 ('left', 'center', 'right')
 *   - width: 컬럼 너비
 *   - render: 커스텀 렌더링 함수
 *   - children: 그룹 헤더의 자식 컬럼들
 * @param {Array<Object>} rows - 표시할 테이블 행 데이터
 * @param {Array<string|number>} selectedItem - 초기 체크된 행의 고유 키 목록
 * @param {function} onClickRow - 행 클릭 시 호출되는 콜백 함수 (row 객체를 인자로 전달)
 * @param {function} onSelectItem - 선택된 행 리스트가 바뀔 때 호출되는 콜백 함수
 * @param {function} onClickSort - 정렬 아이콘 클릭 시 컬럼 id를 인자로 넘기는 콜백
 * @param {boolean} loading - 데이터 로딩 상태
 * @param {React.ReactNode} top - 테이블 상단에 표시할 요소
 * @param {React.ReactNode} bottom - 테이블 하단에 표시할 요소
 * @param {number} totalRows - 전체 행 개수 (총 N개 표시용)
 * @param {string} tooltip - 테이블에 대한 추가 설명 툴팁 텍스트 (선택사항)
 * @param {string} tooltipPosition - 툴팁 위치 ('top', 'bottom') 기본값: 'bottom'
 * @param {number} tooltipMaxLength - 테이블 툴팁 텍스트 최대 글자 수 (기본값: 150자)
 * @param {React.ReactNode} buttons - 상단 우측 버튼 요소
 * @param {string} rowKey - 각 row의 고유 식별자로 사용할 필드명
 * @param {function} renderSubRow - 행 아래에 붙일 보조 행 렌더 함수 (null 반환 시 보조 행 없음)
 *   - rowSpanWithSubRow 가 true 인 컬럼, 체크박스/삭제 버튼 셀은 보조 행까지 세로로 병합된다
 * @param {object} props - 기타 전달될 추가 속성
 */
import Checkbox from '@/components/common/Checkbox';
import IconButton from '@/components/common/IconButton';
import Tooltip from '@/components/common/Tooltip';
import IconAddBtn from '@/components/icons/addBtn';
import IconDeleteBtn from '@/components/icons/deleteBtn';
import IconSorting from '@/components/icons/sorting';
import {
  Fragment,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { LoadingSpinner } from '@/components/common/Loading';
import NoContent from '@/components/common/NoContent';
import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import { useAuthority } from '@/hooks/useAuthority';
import { useCurrentMenuName } from '@/hooks/useCurrentMenuName';
import {
  BottomWrap,
  ButtonWrap,
  Cell,
  CheckboxColumn,
  HeaderCell,
  HeaderName,
  NoContentWrap,
  RowHover,
  SortArrow,
  TableListWrap,
  TableTop,
  TableWrap,
  TotalRows,
  VisuallyHiddenCaption,
} from './TableList.styles';

export interface TableColumn {
  id: string;
  headerName: string;
  required?: boolean;
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom';
  tooltipMaxLength?: number;
  tooltipMaxWidth?: string;
  align?: 'left' | 'center' | 'right';
  width?: string;
  ellipsis?: number; // 줄 수 제한
  render?: (row: any, index: number) => ReactNode;
  children?: TableColumn[];
  rowSpanWithSubRow?: boolean; // 보조 행(renderSubRow)까지 세로 병합 여부
}

interface TableListProps {
  columns?: TableColumn[];
  rows?: any[];
  selectedItem?: (string | number)[];
  onClickRow?: (row: any) => void;
  onSelectItem?: (selectedRows: any[]) => void;
  onClickSort?: ((columnId: string) => void) | false;
  onAddRow?: () => void;
  onRemoveRow?: (index: number) => void;
  isRemoveDisabled?: boolean | ((index: number, row: any) => boolean);
  loading?: boolean;
  top?: ReactNode;
  bottom?: ReactNode;
  topRows?: ReactNode;
  bottomRows?: ReactNode;
  totalRows?: string | number | null;
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom';
  tooltipMaxLength?: number;
  page?: number;
  pageRows?: number;
  buttons?: ReactNode;
  placeholder?: string;
  caption?: string;
  rowKey?: string;
  disableKey?: string;
  clickableRows?: boolean;
  style?: React.CSSProperties;
  verticalAlign?: 'top' | 'middle' | 'bottom';
  auth?: any;
  fallback?: React.ReactNode;
  disabled?: boolean;
  // 본문 최대 높이. 지정하면 표 본문에 세로 스크롤이 생기고 헤더/합계 행이 고정된다.
  // (예: '520px'). 미지정 시 기존과 동일하게 전체가 늘어난다.
  bodyMaxHeight?: string | number;
  // 행별 클래스명을 반환하는 함수. 그룹 헤더 행 등에 배경색을 주는 용도.
  rowClassName?: (row: any, index: number) => string | undefined;
  // 행 아래에 붙일 보조 행. null 을 반환하면 보조 행을 그리지 않는다.
  renderSubRow?: (row: any, index: number) => ReactNode | null;
  [key: string]: any;
}

const TableList = ({
  columns = [], //컬럼 정의
  rows = [], //테이블 행 리스트
  selectedItem = [], //체크된 행의 id (초기값, 갱신x)
  onClickRow, //행 클릭시 행 데이터를 반환
  onSelectItem, //체크된 행 데이터를 반환
  onClickSort = false, //sort 버튼이 위치한 컬럼id를 반환
  onAddRow, //행 추가시 호출되는 함수
  onRemoveRow, //행 삭제시 호출되는 함수
  isRemoveDisabled, //행 삭제 버튼 비활성화 여부 (boolean 또는 함수)
  loading = false,
  top, //테이블 상단에 위치하는 컴포넌트
  bottom, //테이블 하단에 위치하는 컴포넌트
  topRows, //테이블 tbody 최상단에 위치하는 커스텀 행
  bottomRows, //테이블 tbody 최하단에 위치하는 커스텀 행 (합계 행 등)
  totalRows, //데이터 총 개수
  tooltip, //테이블 상단에 표시할 툴팁 텍스트
  tooltipPosition = 'bottom', //툴팁 위치
  tooltipMaxLength, //테이블 툴팁 텍스트 최대 글자 수
  page, // 페이지 인덱스
  pageRows, // 페이지 행 개수
  buttons,
  placeholder = '조회된 내용이 없습니다.',
  caption, // 표의 목적을 설명하는 캡션 (스크린리더 전용, 화면에는 표시되지 않음). 생략 시 현재 메뉴명으로 대체
  rowKey = 'id', // 각 row를 구분할 고유 식별 필드명
  disableKey, // 체크박스 비활성화 여부를 판단할 필드명
  clickableRows = false,
  verticalAlign, // td의 vertical-align 설정
  scrollContainerRef, // 스크롤 컨테이너 ref
  infiniteScrollTarget, // 무한 스크롤 타겟 element
  auth,
  fallback = null,
  disabled = false,
  bodyMaxHeight,
  rowClassName,
  renderSubRow,
  ...props
}: TableListProps) => {
  const { can } = useAuthority(auth);
  // caption을 명시적으로 넘기지 않으면 현재 메뉴명을 표의 접근성용 caption으로 사용
  const currentMenuName = useCurrentMenuName();
  const resolvedCaption = caption || currentMenuName;

  // 그룹 헤더가 있는지 여부 판단
  const hasGroups = columns.some(
    (col) => Array.isArray(col.children) && col.children.length > 0,
  );
  // 헤더 행 수 결정 (1: 기본, 2: 그룹 포함)
  const headerRowCount = hasGroups ? 2 : 1;
  // 그룹 컬럼 자식만(flat) 모은 리스트
  const leafColumns = columns.reduce<TableColumn[]>((acc, col) => {
    if (Array.isArray(col.children) && col.children.length) {
      acc.push(...col.children);
    } else {
      acc.push(col);
    }
    return acc;
  }, []);

  const [selectRows, setSelectRows] = useState(() => {
    return rows.filter((row) => selectedItem.includes(row[rowKey]));
  });

  const selectedRowsOnCurrentPage = selectRows.filter((selectedRow) =>
    rows.some((row) => row[rowKey] === selectedRow[rowKey]),
  );

  const totalRowsNum =
    typeof totalRows === 'number'
      ? totalRows
      : Number.parseInt(totalRows || '0', 10);
  const currentPageRowsLength =
    pageRows && totalRows
      ? Math.min(pageRows, totalRowsNum - pageRows * (page - 1))
      : rows.length; // 페이징 처리가 없을때 전체 셀렉 카운트 방식 변경

  //내외부 상태 동기화 (useCallback으로 메모이제이션하여 무한 루프 방지)
  const syncSelectedItem = useCallback(
    (value: any[]) => {
      setSelectRows(value);
      onSelectItem?.(value);
    },
    [onSelectItem],
  );
  //전체 체크 클릭시
  const handleChangeCheckAll = () => {
    if (
      selectedRowsOnCurrentPage.length !==
      rows.filter((row) => !(disableKey && !row[disableKey])).length
    ) {
      // disabled 아닌 항목만 선택
      const enabledRows = rows.filter(
        (row) => !(disableKey && !row[disableKey]),
      );

      // 현재 페이지에 없는 선택된 항목들만 유지
      const nonPageSelectedRows = selectRows.filter(
        (selectedRow) =>
          !rows.some((row) => row[rowKey] === selectedRow[rowKey]),
      );

      // 현재 페이지의 새로운 선택 항목들과 기존의 다른 페이지 선택 항목들을 합침
      syncSelectedItem([...nonPageSelectedRows, ...enabledRows]);
    } else {
      // 현재 페이지의 선택만 해제하고 다른 페이지의 선택은 유지
      const nonPageSelectedRows = selectRows.filter(
        (selectedRow) =>
          !rows.some((row) => row[rowKey] === selectedRow[rowKey]),
      );
      syncSelectedItem(nonPageSelectedRows);
    }
  };
  //행 체크 클릭시
  const handleChangeCheck = (item: any) => {
    if (!selectRows.some((_row) => _row[rowKey] === item[rowKey])) {
      syncSelectedItem([...selectRows, item]);
    } else {
      syncSelectedItem(
        selectRows.filter((_row) => _row[rowKey] !== item[rowKey]),
      );
    }
  };

  const handleRemoveRow = (row: any, index: number) => {
    syncSelectedItem(selectRows.filter((_row) => _row[rowKey] !== row[rowKey]));
    onRemoveRow?.(index);
  };

  const isChecked = (item: any) => {
    return selectRows.some((_row) => _row[rowKey] === item[rowKey]);
  };

  //외부에서 전달된 rows이 변경될 때마다 selectRows 초기화 (무한 루프 방지)
  const prevRowsRef = useRef(rows);
  useEffect(() => {
    // rows가 실제로 변경되었는지 확인 (참조가 아닌 길이와 내용 비교)
    const rowsChanged = prevRowsRef.current !== rows;

    if (rowsChanged) {
      prevRowsRef.current = rows;

      // selectedItem이 있으면 해당 항목들로 초기화, 없으면 빈 배열로 초기화
      const initialSelectedRows =
        selectedItem.length > 0
          ? rows.filter((row) => selectedItem.includes(row[rowKey]))
          : [];

      // 이전 selectRows와 비교하여 실제로 변경되었을 때만 동기화
      const selectRowsChanged =
        selectRows.length !== initialSelectedRows.length ||
        selectRows.some(
          (row, idx) => row[rowKey] !== initialSelectedRows[idx]?.[rowKey],
        );

      if (selectRowsChanged) {
        syncSelectedItem(initialSelectedRows);
      }
    }
  }, [rows, selectedItem, rowKey, syncSelectedItem, selectRows]);

  // --- colspan 계산 ---
  const colSpanCount = leafColumns.length + (onSelectItem || onAddRow ? 1 : 0);

  // util : Cell 렌더링 함수 분리
  const renderCell = (
    row: any,
    col: TableColumn,
    index: number,
    onClickRow?: (row: any) => void,
  ) => {
    if (col.render) {
      return col.render(row, index);
    }
    if (col.id === 'No') {
      return (
        (totalRows as number) - (pageRows || 0) * ((page || 1) - 1) - index
      );
    }
    return (
      <Text
        ellipsis={col.ellipsis || 1}
        // onClick={() => onClickRow?.(row)}
        title={row[col.id]}
        // style={{ cursor: onClickRow ? 'pointer' : 'auto' }}
      >
        {row[col.id]}
      </Text>
    );
  };

  const handleCheckDisabled = (row: any) => {
    return disableKey && !row[disableKey];
  };

  // util : row 렌더링 함수 분리
  const renderRow = (row: any, index: number) => {
    const subRow = renderSubRow?.(row, index) ?? null;
    // 보조 행이 있으면 병합 대상 셀을 2행으로 늘린다
    const subRowSpan = subRow ? 2 : undefined;

    const renderRowItem = () => (
      <>
        {onSelectItem && (
          <Cell $align='center' rowSpan={subRowSpan}>
            <Checkbox
              className={'row-checkbox'}
              aria-label={`${index + 1}번째 행 선택`}
              onChange={(v, e) => {
                e.stopPropagation();
                handleChangeCheck(row);
              }}
              checked={isChecked(row)}
              disabled={handleCheckDisabled(row)}
            />
          </Cell>
        )}
        {leafColumns.map((col) => (
          <Cell
            key={col.id}
            $align={col.align}
            rowSpan={col.rowSpanWithSubRow ? subRowSpan : undefined}
          >
            {renderCell(row, col, index, onClickRow)}
          </Cell>
        ))}
        {onAddRow && !onSelectItem && (
          <Cell $align='center' rowSpan={subRowSpan}>
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveRow(row, index);
              }}
              aria-label='행 삭제'
              disabled={
                typeof isRemoveDisabled === 'function'
                  ? isRemoveDisabled(index, row)
                  : isRemoveDisabled
              }
            >
              <IconDeleteBtn />
            </IconButton>
          </Cell>
        )}
      </>
    );

    const key = `${row[rowKey]}_${index}`;
    const style = { cursor: onClickRow ? 'pointer' : 'auto' };
    const onClick = (e: React.MouseEvent) => {
      if (auth && !can) return;
      const existsCheckbox = !!(e.target as HTMLElement).querySelector(
        '.row-checkbox',
      );
      if (!existsCheckbox) {
        onClickRow?.(row);
      }
    };

    const rowClass = rowClassName?.(row, index);

    // 보조 행: 병합되지 않은 컬럼 영역 전체를 한 셀로 차지한다
    const subRowItem = subRow && (
      <tr className='sub-row'>
        <Cell
          colSpan={leafColumns.filter((col) => !col.rowSpanWithSubRow).length}
          style={{ padding: 0 }}
        >
          {subRow}
        </Cell>
      </tr>
    );

    const mainRow =
      onClickRow || clickableRows ? (
        <RowHover
          key={key}
          onClick={onClick}
          style={style}
          className={rowClass}
          data-row-key={row[rowKey]}
          $disabled={disabled}
        >
          {renderRowItem()}
        </RowHover>
      ) : (
        <tr
          key={key}
          onClick={onClick}
          style={style}
          className={rowClass}
          data-row-key={row[rowKey]}
        >
          {renderRowItem()}
        </tr>
      );

    if (!subRowItem) return mainRow;

    return (
      <Fragment key={key}>
        {mainRow}
        {subRowItem}
      </Fragment>
    );
  };

  // 메인 렌더
  const renderBody = () => {
    if (loading) {
      return (
        <tr>
          <td
            colSpan={colSpanCount}
            style={{
              height: '200px',
              textAlign: 'center',
              verticalAlign: 'middle',
            }}
          >
            <LoadingSpinner />
          </td>
        </tr>
      );
    }

    if (rows.length > 0) {
      return (
        <>
          {topRows}
          {rows.map((row, index) => renderRow(row, index))}
          {bottomRows}
        </>
      );
    }

    return (
      <>
        {topRows}
        <tr>
          <td colSpan={colSpanCount}>
            <NoContentWrap>
              <NoContent placeholder={placeholder} />
            </NoContentWrap>
          </td>
        </tr>
        {bottomRows}
      </>
    );
  };

  return (
    <TableListWrap style={props.style}>
      {(top ||
        (totalRows !== undefined && totalRows !== null && totalRows !== '') ||
        buttons ||
        tooltip) && (
        <TableTop>
          <Flex gap='8px'>
            {tooltip && (
              <Tooltip
                content={tooltip}
                position={tooltipPosition}
                maxLength={tooltipMaxLength}
              />
            )}
            {totalRows !== undefined &&
              totalRows !== null &&
              totalRows !== '' && (
                <TotalRows>
                  총 <span>{totalRows}</span>개
                </TotalRows>
              )}
          </Flex>

          {top}
          {buttons && <ButtonWrap>{buttons}</ButtonWrap>}
        </TableTop>
      )}

      <TableWrap
        ref={scrollContainerRef}
        className='table-scroll-container'
        $verticalAlign={verticalAlign}
        $bodyMaxHeight={
          typeof bodyMaxHeight === 'number'
            ? `${bodyMaxHeight}px`
            : bodyMaxHeight
        }
      >
        <div className='table-scroll-table'>
          <table>
            {resolvedCaption && (
              <VisuallyHiddenCaption>{resolvedCaption}</VisuallyHiddenCaption>
            )}
            <thead>
              <tr>
                {onSelectItem && (
                  // 수정: 그룹 헤더가 있든 없든 rowSpan 적용
                  <CheckboxColumn
                    rowSpan={headerRowCount}
                    scope='col'
                    aria-label='전체 선택'
                  >
                    <Checkbox
                      aria-label='현재 페이지 전체 선택'
                      onChange={handleChangeCheckAll}
                      checked={
                        rows.length > 0 &&
                        selectedRowsOnCurrentPage.length ===
                          currentPageRowsLength
                      }
                    />
                  </CheckboxColumn>
                )}
                {columns.map((column) => {
                  const hasChildren =
                    Array.isArray(column.children) &&
                    column.children.length > 0;
                  return (
                    // 수정: 그룹 헤더용 rowSpan/colSpan 추가
                    <HeaderCell
                      key={column.id}
                      $align={column.align}
                      $width={column.width}
                      rowSpan={hasChildren ? 1 : headerRowCount}
                      colSpan={hasChildren ? column.children.length : undefined}
                      scope='col'
                      className={column.required ? 'rqd' : ''}
                    >
                      <HeaderName>
                        {column.headerName}
                        {column.tooltip && (
                          <Tooltip
                            content={column.tooltip}
                            position={column.tooltipPosition || tooltipPosition}
                            maxLength={column.tooltipMaxLength}
                            maxWidth={column.tooltipMaxWidth}
                          />
                        )}
                        {!hasChildren && onClickSort && (
                          <SortArrow
                            onClick={() => onClickSort(column.id)}
                            aria-label={`${column.headerName} 정렬`}
                            role='button'
                            tabIndex={0}
                          >
                            <IconSorting
                              type='up'
                              width='8px'
                              height='8px'
                              color='var(--color-gray-800)'
                            />
                            <IconSorting
                              type='down'
                              width='8px'
                              height='8px'
                              color='var(--color-gray-800)'
                            />
                          </SortArrow>
                        )}
                      </HeaderName>
                    </HeaderCell>
                  );
                })}
                {onAddRow && !onSelectItem && (
                  <CheckboxColumn
                    rowSpan={headerRowCount}
                    scope='col'
                    aria-label='행 추가'
                  >
                    <IconButton onClick={onAddRow} aria-label='행 추가'>
                      <IconAddBtn />
                    </IconButton>
                  </CheckboxColumn>
                )}
              </tr>
              {hasGroups && (
                // 수정: 그룹 헤더 자식 컬럼을 위한 두 번째 행
                <tr>
                  {columns.flatMap((column) =>
                    (column.children || []).map((child) => (
                      <HeaderCell
                        key={child.id}
                        $align={child.align}
                        $width={child.width}
                        scope='col'
                        className={child.required ? 'rqd' : ''}
                      >
                        <HeaderName>
                          {child.headerName}
                          {child.tooltip && (
                            <Tooltip
                              content={child.tooltip}
                              position={
                                child.tooltipPosition || tooltipPosition
                              }
                              maxLength={child.tooltipMaxLength}
                              maxWidth={child.tooltipMaxWidth}
                            />
                          )}
                          {onClickSort && (
                            <SortArrow
                              onClick={() => onClickSort(child.id)}
                              aria-label={`${child.headerName} 정렬`}
                              role='button'
                              tabIndex={0}
                            >
                              <IconSorting
                                type='up'
                                width='8px'
                                height='8px'
                                color='var(--color-gray-800)'
                              />
                              <IconSorting
                                type='down'
                                width='8px'
                                height='8px'
                                color='var(--color-gray-800)'
                              />
                            </SortArrow>
                          )}
                        </HeaderName>
                      </HeaderCell>
                    )),
                  )}
                </tr>
              )}
            </thead>
            <tbody>{renderBody()}</tbody>
          </table>
        </div>
      </TableWrap>

      {bottom && <BottomWrap>{bottom}</BottomWrap>}
    </TableListWrap>
  );
};

export default TableList;
