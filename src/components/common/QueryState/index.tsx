import type { ReactNode } from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/Loading';
import NoContent from '@/components/common/NoContent';

export type QueryStatus =
  | 'loading'
  | 'empty'
  | 'no-results'
  | 'error'
  | 'success';

interface QueryStateProps {
  status: QueryStatus;
  children?: ReactNode;
  message?: string;
  onRetry?: () => void;
}

const messages = {
  loading: '목록을 불러오는 중입니다.',
  empty: '등록된 데이터가 없습니다.',
  'no-results': '검색 조건에 맞는 결과가 없습니다.',
  error: '목록을 불러오지 못했습니다. 다시 시도해 주세요.',
};

export default function QueryState({
  status,
  children,
  message,
  onRetry,
}: QueryStateProps) {
  if (status === 'success') return <>{children}</>;

  const text = message ?? messages[status];

  return (
    <StateArea>
      {status === 'loading' ? (
        <SpinnerArea>
          <LoadingSpinner label={text} />
        </SpinnerArea>
      ) : (
        <>
          <div role={status === 'error' ? 'alert' : 'status'}>
            <NoContent placeholder={text} />
          </div>
          {status === 'error' && onRetry && (
            <Button type='primaryLine' onClick={onRetry}>
              다시 시도
            </Button>
          )}
        </>
      )}
    </StateArea>
  );
}

const StateArea = styled.div`
  min-height: 120px;
  padding: 16px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 12px;
  border: 1px solid var(--color-border-table);
  background: var(--color-white);
`;

const SpinnerArea = styled.div`
  width: 48px;
  height: 48px;
`;
