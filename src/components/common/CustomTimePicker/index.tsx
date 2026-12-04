import Text from '@/components/common/Text';
import IconClock from '@/components/icons/clock';
import { useAuthority } from '@/hooks/useAuthority';
import { CustomTimePickerProps } from '@/types/components';
import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ko } from 'date-fns/locale';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import {
  RangeSeparator,
  StyledTimePickerFormControl,
  StyledTimePickerWrap,
  getSlotProps,
} from './CustomTimePicker.styles';

/**
 * 커스텀 타임피커 컴포넌트
 * 단일 시간 선택 및 시간 범위 선택을 지원하는 타임피커
 *
 * @param {string} [type='single'] - 타임피커 모드 ('single': 단일 시간 선택, 'range': 시간 범위 선택)
 * @param {boolean} [disabled=false] - 컴포넌트 비활성화 여부
 * @param {Date|null} [minTime=null] - 선택 가능한 최소 시간
 * @param {Date|null} [maxTime=null] - 선택 가능한 최대 시간
 * @param {Date|string|null} [value=null] - 현재 선택된 시간 (단일 모드용)
 * @param {Date|string|null} [startTime=null] - 선택된 시작 시간 (범위 모드용)
 * @param {Date|string|null} [endTime=null] - 선택된 종료 시간 (범위 모드용)
 * @param {boolean|string|null} [error=null] - 에러 상태 (boolean: 에러 테두리 표시, string: 에러 메시지 표시)
 * @param {React.ReactNode} [top] - 컴포넌트 위에 표시될 컨텐츠
 * @param {React.ReactNode} [bottom] - 컴포넌트 아래에 표시될 컨텐츠 (에러가 없을 때만 표시)
 * @param {Function} [onChange] - 시간 변경 시 호출되는 콜백 함수
 * @param {Object} [adapterLocale=ko] - 날짜 라이브러리 로케일 설정 (기본값: 한국어)
 * @param {string} [size='small'] - 컴포넌트 크기 ('small', 'medium', 'large')
 */
const CustomTimePicker = ({
  type = 'single', // 타임피커 모드
  disabled = false, // 비활성화 여부
  minTime = null, // 최소 시간
  maxTime = null, // 최대 시간
  value = null, // 선택된 시간 (단일 모드)
  startTime: propStartTime = null, // 시작 시간 (범위 모드)
  endTime: propEndTime = null, // 종료 시간 (범위 모드)
  error = null, // 에러 상태
  top, // 상단 컨텐츠
  bottom, // 하단 컨텐츠
  onChange, // 변경 이벤트 핸들러
  adapterLocale = ko, // 로케일 설정
  size = 'small', // 컴포넌트 크기
  auth,
  fallback = null,
  ...props
}: CustomTimePickerProps) => {
  const { can } = useAuthority(auth);

  // 단일 시간 선택용 상태 - 초기값 파싱 및 안정성 보장
  const [selectedTime, setSelectedTime] = useState(() => {
    if (!value) return null;
    if (value instanceof Date) return value;
    if (typeof value === 'string') {
      const parsed = dayjs(value, 'hh:mm a');
      return parsed.isValid() ? parsed.toDate() : null;
    }
    return null;
  });

  // 시간 범위 선택용 상태 관리
  const [timeRange, setTimeRange] = useState({
    start: propStartTime ? dayjs(propStartTime, 'hh:mm a').toDate() : null,
    end: propEndTime ? dayjs(propEndTime, 'hh:mm a').toDate() : null,
  });

  // 내부 에러 상태 관리
  const [_error, setError] = useState<string | boolean | null>(
    typeof error === 'string' || error === true ? error : null,
  );

  // 통일된 시간 형식 (12시간 AM/PM 형식)
  const defaultFormat = 'hh:mm a';

  /**
   * 시간 범위 유효성 검사
   * 종료 시간이 시작 시간보다 빠른 경우 에러 메시지 설정
   */
  const handleTimeRangeValidation = (start, end) => {
    const startTime = dayjs(start);
    const endTime = dayjs(end);

    if (startTime && endTime?.isBefore(startTime)) {
      setError('종료 시간이 시작 시간보다 빠를 수 없습니다');
    } else {
      setError(null);
    }
  };

  // 외부 value props가 변경될 때 내부 상태 동기화 (단일 모드)
  useEffect(() => {
    if (type === 'single') {
      if (value === null || value === '') {
        setSelectedTime(null);
      } else if (value instanceof Date) {
        setSelectedTime(value);
      } else if (typeof value === 'string') {
        const parsed = dayjs(value, defaultFormat);
        if (parsed.isValid()) {
          setSelectedTime(parsed.toDate());
        }
      }
    }
  }, [value, type]);

  // 외부 시간 범위 props가 변경될 때 내부 상태 동기화 (범위 모드)
  useEffect(() => {
    if (type !== 'single') {
      setTimeRange({
        start: propStartTime
          ? dayjs(propStartTime, defaultFormat).toDate()
          : null,
        end: propEndTime ? dayjs(propEndTime, defaultFormat).toDate() : null,
      });
    }
  }, [propStartTime, propEndTime, type]);

  // 외부 에러 상태가 변경될 때 내부 에러 상태 동기화
  useEffect(() => {
    setError(error);
  }, [error]);

  if (auth && !can) return fallback;

  /**
   * TimePicker 컴포넌트 렌더링 함수
   * @param {Date|null} value - 현재 선택된 시간 값
   * @param {Function} onChange - 시간 변경 핸들러
   * @param {boolean|string} isError - 에러 상태
   * @param {Date|null} minTime - 최소 선택 가능 시간
   * @param {Date|null} maxTime - 최대 선택 가능 시간
   * @param {string} size - 컴포넌트 크기
   */
  const renderTimePicker = (
    value,
    onChange,
    isError,
    size,
    minTime = null,
    maxTime = null,
  ) => (
    <TimePicker
      ampm={true} // 12시간 AM/PM 형식 사용
      value={value}
      onChange={onChange}
      slots={{
        openPickerIcon: IconClock, // 커스텀 시계 아이콘 사용
      }}
      slotProps={getSlotProps(disabled, isError, error, size)}
      disabled={disabled}
      minTime={minTime}
      maxTime={maxTime}
    />
  );

  return (
    <LocalizationProvider
      dateAdapter={AdapterDateFns}
      adapterLocale={adapterLocale}
    >
      <StyledTimePickerWrap $size={size}>
        {/* 상단 컨텐츠 영역 */}
        {top && <div>{top}</div>}
        <StyledTimePickerFormControl $size={size} $type={type}>
          {/* 단일 시간 선택 모드 */}
          {type === 'single' &&
            renderTimePicker(
              selectedTime,
              (newValue) => {
                // 단일 시간 선택 변경 처리
                if (newValue) {
                  const formatted = dayjs(newValue).format(defaultFormat);
                  setSelectedTime(newValue);
                  onChange?.(formatted);
                } else {
                  setSelectedTime(null);
                  onChange?.(null);
                }
              },
              _error,
              size,
              minTime,
              maxTime,
            )}

          {/* 시간 범위 선택 모드 */}
          {type === 'range' && (
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* 시작 시간 선택 */}
              {renderTimePicker(
                timeRange.start,
                (newValue) => {
                  // 시작 시간 변경 처리 및 유효성 검사
                  const newStart = newValue
                    ? dayjs(newValue).format(defaultFormat)
                    : null;
                  const newState = { ...timeRange, start: newValue };
                  setTimeRange(newState);
                  handleTimeRangeValidation(newValue, timeRange.end);
                  onChange?.({
                    start: newStart,
                    end: timeRange.end
                      ? dayjs(timeRange.end).format(defaultFormat)
                      : null,
                  });
                },
                _error,
                size,
                minTime,
                timeRange.end
                  ? dayjs(timeRange.end, defaultFormat).toDate()
                  : maxTime,
              )}
              {/* 범위 구분자 */}
              <RangeSeparator>~</RangeSeparator>
              {/* 종료 시간 선택 */}
              {renderTimePicker(
                timeRange.end,
                (newValue) => {
                  // 종료 시간 변경 처리 및 유효성 검사
                  const newEnd = newValue
                    ? dayjs(newValue).format(defaultFormat)
                    : null;
                  const newState = { ...timeRange, end: newValue };
                  setTimeRange(newState);
                  handleTimeRangeValidation(timeRange.start, newValue);
                  onChange?.({
                    start: timeRange.start
                      ? dayjs(timeRange.start).format(defaultFormat)
                      : null,
                    end: newEnd,
                  });
                },
                _error,
                size,
                timeRange.start
                  ? dayjs(timeRange.start, defaultFormat).toDate()
                  : minTime,
                maxTime,
              )}
            </div>
          )}
        </StyledTimePickerFormControl>
        {/* 에러 메시지 또는 도움말 텍스트 표시 */}
        {_error ? (
          <Text type='message' color='error' style={{ marginTop: 4 }}>
            {_error}
          </Text>
        ) : (
          bottom && (
            <Text type='message' style={{ marginTop: 4 }}>
              {bottom}
            </Text>
          )
        )}
      </StyledTimePickerWrap>
    </LocalizationProvider>
  );
};

export default CustomTimePicker;
