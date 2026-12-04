import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useAuthority } from '@/hooks/useAuthority';
import { useTabAwareInterval } from '@/hooks/useTabAwareInterval';
import { AuthOptionalProps } from '@/types/components';

dayjs.extend(relativeTime);

export function getTimeDiff(timeToCompare) {
  if (timeToCompare === 0) {
    return;
  }

  const convertTime = dayjs.isDayjs(timeToCompare)
    ? timeToCompare
    : dayjs(timeToCompare);
  const now = dayjs();

  const diffInSeconds = now.diff(convertTime, 'second');

  if (diffInSeconds < 10) {
    return '방금 전';
  }

  if (diffInSeconds < 60) {
    return `${diffInSeconds}초 전`;
  }

  const diffInMinutes = now.diff(convertTime, 'minute');
  if (diffInMinutes < 60) {
    return `${diffInMinutes}분 전`;
  }

  const diffInHours = now.diff(convertTime, 'hour');
  if (diffInHours < 24) {
    return `${diffInHours}시간 전`;
  }

  const diffInDays = now.diff(convertTime, 'day');
  if (diffInDays < 30) {
    return `${diffInDays}일 전`;
  }

  const diffInMonths = now.diff(convertTime, 'month');
  if (diffInMonths < 12) {
    return `${diffInMonths}개월 전`;
  }

  const diffInYears = now.diff(convertTime, 'year');
  return `${diffInYears}년 전`;
}

const TimeDiffComponent = ({
  timeToCompare,
  auth,
  fallback = null,
}: AuthOptionalProps & { timeToCompare?: any }) => {
  const { can } = useAuthority(auth);

  const [timeDiff, setTimeDiff] = useState('');

  useTabAwareInterval(
    () => {
      setTimeDiff(timeToCompare ? getTimeDiff(timeToCompare) : '');
    },
    10000,
    { enabled: Boolean(timeToCompare) },
  );

  useEffect(() => {
    setTimeDiff(timeToCompare ? getTimeDiff(timeToCompare) : '');
  }, [timeToCompare]);

  if (auth && !can) return fallback;

  return <>{timeDiff}</>;
};

export default TimeDiffComponent;
