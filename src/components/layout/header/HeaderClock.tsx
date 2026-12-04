import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

import HeaderIcon from './HeaderIcon';

interface HeaderClockProps {
  /** 고정 시각을 표시할 때 사용합니다. 없으면 현재 시각이 1초마다 갱신됩니다. */
  value?: Date | string;
}

/** 헤더 현재 시각 */
export default function HeaderClock({ value }: HeaderClockProps) {
  const [now, setNow] = useState(() => dayjs(value));

  useEffect(() => {
    if (value) {
      setNow(dayjs(value));
      return;
    }
    const timer = window.setInterval(() => setNow(dayjs()), 1000);
    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <Clock>
      <HeaderIcon name='time' size={16} color='var(--color-primary)' />
      <time dateTime={now.toISOString()}>{now.format('YYYY-MM-DD HH:mm:ss')}</time>
    </Clock>
  );
}

const Clock = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
  padding: 8px;
  font-size: var(--font-size);
  line-height: 1.3;
  color: var(--color-gray-800);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
`;
