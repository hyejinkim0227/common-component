import type { ReactNode } from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';

interface TableToolbarProps {
  totalCount: number;
  selectedCount?: number;
  showCounts?: boolean;
  onDownload?: () => void;
  onAdd?: () => void;
  downloadLabel?: string;
  addLabel?: string;
  downloadDisabled?: boolean;
  addDisabled?: boolean;
  actions?: ReactNode;
}

const countFormat = new Intl.NumberFormat('ko-KR');

export default function TableToolbar({
  totalCount,
  selectedCount,
  showCounts = true,
  onDownload,
  onAdd,
  downloadLabel = '엑셀 다운로드',
  addLabel = '등록',
  downloadDisabled,
  addDisabled,
  actions,
}: TableToolbarProps) {
  return (
    <Bar role='group' aria-label='목록 도구'>
      {showCounts && (
        <Counts role='status'>
          <span>
            조회 <strong>{countFormat.format(totalCount)}</strong>건
          </span>
          {selectedCount !== undefined && (
            <span>
              선택 <strong>{countFormat.format(selectedCount)}</strong>건
            </span>
          )}
        </Counts>
      )}
      {(onDownload || onAdd || actions) && (
        <Actions>
          {actions}
          {onDownload && (
            <Button onClick={onDownload} disabled={downloadDisabled}>
              {downloadLabel}
            </Button>
          )}
          {onAdd && (
            <Button type='primary' onClick={onAdd} disabled={addDisabled}>
              {addLabel}
            </Button>
          )}
        </Actions>
      )}
    </Bar>
  );
}

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  color: var(--color-font);
`;

const Counts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-variant-numeric: tabular-nums;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;
