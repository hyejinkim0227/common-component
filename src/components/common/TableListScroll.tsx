import { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import { LoadingSpinner } from '@/components/common/Loading';
import { METHOD, useApi } from '@/hooks/useApi';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';
import TableList from './TableList';

interface TableListScrollProps extends AuthOptionalProps {
  getListFn?: any;
  rowKey: any;
  apiUrl?: string;
  columns: any;
  filter?: any;
  pagePerSize?: number;
  maxHeight?: number;
  [key: string]: any;
}

export default function TableListScroll({
  getListFn,
  rowKey, // 리스트 No에 해당하는 기준 키
  apiUrl = '', // api URL 정의
  columns, // 테이블 컬럼 정의
  filter, // API 호출 시 사용할 필터 값
  pagePerSize = 10, // 페이지당 데이터 개수 (기본값 10)
  maxHeight = 550, // 테이블 최대 높이 (기본값 550px)
  auth,
  fallback = null,
  ...tableListProps // TableList 컴포넌트에 전달할 나머지 props
}: TableListScrollProps) {
  const { can } = useAuthority(auth);

  // 상태 관리
  const [list, setList] = useState([]); // 테이블에 표시할 전체 데이터 리스트
  const [pageIndex, setPageIndex] = useState(1); // 현재 페이지 번호
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(true); // 추가 데이터 존재 여부
  const [loading, setLoading] = useState(false); // 로딩 상태

  const refetchList = useApi({
    method: METHOD.GET,
    url: apiUrl,
    data: {
      param: { page: pageIndex, size: pagePerSize, ...filter },
    },
    options: {
      query: {
        enabled: false,
      },
    },
  });

  // 데이터 로딩 함수 (무한 스크롤 트리거될 때 호출됨)
  const loadMoreData = useCallback(async () => {
    if (loading || !hasMore) return; // 이미 로딩 중이거나 더 이상 데이터가 없으면 실행하지 않음

    setLoading(true);

    try {
      // API 호출
      const res = apiUrl
        ? await refetchList.refetch()
        : await getListFn({ pageIndex, pagePerSize, ...filter });
      const resData = res.data.data;

      if (res.data.data && res.data.data?.content.length > 0) {
        // 기존 리스트 뒤에 새 데이터 추가
        setList((prevList) => {
          const newList = [...prevList, ...resData.content];
          // 전체 개수와 현재 리스트 길이를 비교해 hasMore 갱신
          setHasMore(res.data.data.totalCount > newList.length);
          return newList;
        });

        // TOTAL COUNT 세팅
        setTotalCount(res.data.data?.totalCount);

        // 페이지 인덱스 증가
        setPageIndex((prevIndex) => prevIndex + 1);
      } else {
        // 더 이상 데이터가 없을 경우
        setHasMore(false);
      }
    } catch (error) {
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, pageIndex, apiUrl, pagePerSize, filter]);

  // filter 값이 변경될 때마다 초기화
  useEffect(() => {
    setList([]);
    setPageIndex(1);
    setHasMore(true);
  }, [JSON.stringify(filter)]); // filter 객체를 문자열로 직렬화하여 참조 변경 방지

  // pageIndex가 초기화되었을 때 첫 페이지 데이터 로드
  useEffect(() => {
    if (pageIndex === 1 && list.length === 0 && hasMore) {
      loadMoreData();
    }
  }, [pageIndex, list.length, hasMore]);

  // 스크롤 컨테이너와 타겟 엘리먼트를 위한 ref
  const scrollContainerRef = useRef(null);
  const [target, setTarget] = useState(null);

  // 무한 스크롤을 위한 IntersectionObserver 설정
  useEffect(() => {
    if (!target || !scrollContainerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreData();
        }
      },
      {
        root: scrollContainerRef.current, // 스크롤 컨테이너를 root로 지정
        threshold: 0.1,
        rootMargin: '0px',
      },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [target, loadMoreData]);

  if (auth && !can) return fallback;

  // TableTop이 있는지 확인
  const hasTableTop =
    tableListProps.top ||
    tableListProps.totalRows !== undefined ||
    tableListProps.buttons ||
    tableListProps.tooltip;

  return (
    <TableListScrollWrap $maxHeight={maxHeight} $hasTableTop={Boolean(hasTableTop)}>
      <TableList
        key={rowKey}
        rowKey={rowKey}
        columns={columns}
        rows={list}
        loading={loading && list.length === 0} // 첫 로딩 시만 로딩 스피너 표시
        totalRows={totalCount}
        scrollContainerRef={scrollContainerRef}
        infiniteScrollTarget={
          hasMore && list.length > 0 ? (
            <div
              ref={setTarget} // 무한 스크롤 감지를 위한 target div
              style={{
                height: '50px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {/* 로딩 중일 때 스피너 표시 */}
              {loading && list.length > 0 && <LoadingSpinner />}
            </div>
          ) : null
        }
        {...tableListProps}
      />
    </TableListScrollWrap>
  );
}

const TableListScrollWrap = styled('div')<{ $maxHeight?: number; $hasTableTop?: boolean }>`
  .table-scroll-container {
    position: relative;

    &:before {
      content: '';
      position: absolute;
      top: 0;
      // top: ${({ $hasTableTop }) => ($hasTableTop ? '0' : '36px')};
      width: 100%;
      height: 44px;
      // border-top: 1px solid var(--color-gray-800);
      border-bottom: 1px solid var(--color-gray-300);
      background: var(--color-gray-100);
      z-index: 10;
    }
    .table-scroll-table {
      position: relative;
      max-height: ${({ $maxHeight }) => $maxHeight}px;
      overflow-y: auto;

      /* 스크롤바 스타일 */
      &::-webkit-scrollbar {
        width: 8px;
      }

      &::-webkit-scrollbar-track {
        background: var(--color-white);
        border-radius: 4px;
      }

      &::-webkit-scrollbar-thumb {
        background: var(--color-gray-400);
        border-radius: 4px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background: var(--color-gray-500);
      }

      /*  스크롤바 스타일 */
      scrollbar-width: thin;
      scrollbar-color: var(--color-gray-400) var(--color-white);
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;

    thead th {
      height: 42px;
      position: sticky;
      padding: 12px;
      top: 0;
      z-index: 1000;
      background-color: var(--color-gray-100);
      border-bottom: unset;
    }
  }
`;
