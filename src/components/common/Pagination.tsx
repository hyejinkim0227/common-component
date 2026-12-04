import { useState, useEffect, useRef } from 'react';
import ReactPaginate from 'react-paginate';
import styled from 'styled-components';

import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';
import IconArrow from '../icons/arrows';

type PaginationProps = AuthOptionalProps & {
  page?: number;
  onPageChange?: (page: number) => void;
  totalRows?: number;
  pageRows?: number;
};

export const CustomPagination = ({
  page,
  onPageChange,
  totalRows = 0,
  pageRows,
  auth,
  fallback = null,
}: PaginationProps) => {
  const { can } = useAuthority(auth);

  const [show, setShow] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // 페이지가 변경되면 호출되는 함수
  const itemsPerPage = pageRows ? Number(pageRows) : 0;
  const currentPage = page || 1;
  const pageCount = itemsPerPage > 0 ? Math.ceil(totalRows / itemsPerPage) : 0;

  useEffect(() => {
    if (totalRows > 0) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [totalRows]);

  useEffect(() => {
    // react-paginate가 ul에 role="navigation"을 하드코딩해서 출력하는데,
    // ul은 role 덮어쓰기가 허용되지 않는 값이라 W3C 마크업 검사에서 오류로 잡힘.
    // role만 제거해 네이티브 list 시맨틱으로 되돌림 (aria-label은 유지).
    wrapRef.current?.querySelector('ul.pagination')?.removeAttribute('role');
  }, [show, currentPage, pageCount]);

  if (auth && !can) return fallback;

  const handlePageChange = ({ selected }: { selected: number }) => {
    onPageChange?.(selected + 1);
  };

  const handleMoveToPage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > pageCount || nextPage === currentPage) {
      return;
    }

    onPageChange?.(nextPage);
  };

  return (
    <>
      {show && pageCount > 0 && (
        <PaginationWrap ref={wrapRef}>
          <button
            type='button'
            className='control-button'
            onClick={() => handleMoveToPage(1)}
            disabled={currentPage <= 1}
            aria-label='첫 페이지'
          >
            <IconArrow type='first' width='16px' height='16px' />
          </button>
          <ReactPaginate
            forcePage={currentPage - 1}
            pageCount={pageCount}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            previousLabel={<IconArrow type='prev' width='16px' height='16px' />}
            nextLabel={<IconArrow type='next' width='16px' height='16px' />}
            breakLabel='...'
            onPageChange={handlePageChange}
            containerClassName='pagination'
            pageClassName='page-item'
            pageLinkClassName='page-link'
            previousClassName='page-item nav-item'
            previousLinkClassName='page-link'
            nextClassName='page-item nav-item'
            nextLinkClassName='page-link'
            breakClassName='page-item break-item'
            breakLinkClassName='page-link'
            activeClassName='active'
            disabledClassName='disabled'
            renderOnZeroPageCount={null}
          />
          <button
            type='button'
            className='control-button'
            onClick={() => handleMoveToPage(pageCount)}
            disabled={currentPage >= pageCount}
            aria-label='마지막 페이지'
          >
            <IconArrow type='last' width='16px' height='16px' />
          </button>
        </PaginationWrap>
      )}
    </>
  );
};

export default CustomPagination;

const PaginationWrap = styled.div`
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  .pagination {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 0;
    padding: 0;

    .page-item {
      list-style: none;
    }

    .page-link {
      display: flex;
      width: 32px;
      height: 32px;
      align-items: center;
      justify-content: center;
      text-decoration: unset;
      color: inherit;
      cursor: pointer;
    }

    .active .page-link {
      background: var(--color-main-100);
      border-radius: 4px;
      color: var(--color-main-600);
      font-weight: 600;
    }
  }

  .control-button {
    display: flex;
    width: 32px;
    height: 32px;
    align-items: center;
    justify-content: center;
    border: 0;
    padding: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }

  .disabled .page-link,
  .control-button:disabled {
    opacity: 0.4;
    cursor: default;
    pointer-events: none;
  }
`;
