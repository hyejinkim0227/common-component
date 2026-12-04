import { ArrowDropDown } from '@mui/icons-material';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import IconButton from '@mui/material/IconButton';
import {
  DatePicker,
  LocalizationProvider,
  type PickersCalendarHeaderProps,
} from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useUtils } from '@mui/x-date-pickers/internals/hooks/useUtils';
import { endOfDay, startOfDay, subDays, subMonths, subWeeks } from 'date-fns';
import { ko } from 'date-fns/locale';
import dayjs from 'dayjs';
import { forwardRef, useEffect, useId, useState } from 'react';

import ButtonGroup from '@/components/common/ButtonGroup';
import Text from '@/components/common/Text';
import CalendarIcon from '@/components/icons/calendar';
import Flex from '@/components/layout/containers/Flex';
import { useAuthority } from '@/hooks/useAuthority';
import { CustomDatePickerProps } from '@/types/components';

import {
  ButtonGroupWrapper,
  CalendarHeaderContainer,
  CalendarHeaderText,
  RangeSeparator,
  StyledDatePickerFormControl,
  StyledDatePickerWrap,
  getSlotProps,
} from './CustomDatePicker';

const CustomDatePicker = forwardRef<HTMLDivElement, CustomDatePickerProps>(
  (
    {
      type = 'single',
      disabled = false,
      minDate = null,
      maxDate = null,
      referenceDate = null,
      value = null,
      startDate: propStartDate = null,
      endDate: propEndDate = null,
      error = null,
      top,
      bottom,
      onChange,
      size = 'small',
      auth,
      fallback = null,
      views,
      dateFormat = 'yyyy-MM-dd',
      shouldDisableDate = null,
      shouldDisableMonth = null,
      'aria-labelledby': ariaLabelledBy,
      title,
      ...props
    },
    ref,
  ) => {
    const { can } = useAuthority(auth);

    const autoId = useId();
    // top이 있을 때만 라벨 id 생성, 외부에서 aria-labelledby를 넘기면 그쪽을 우선함 (예: 테이블 th와 연결)
    const topLabelId = top ? `${autoId}-label` : undefined;
    const computedAriaLabelledBy = ariaLabelledBy || topLabelId;
    // 오픈왁스(웹접근성 진단)는 aria-label/aria-labelledby를 인식하지 않고 label 연결 또는 title 속성만 검사함
    // DatePicker는 placeholder가 없으므로 title은 호출부에서 명시적으로 넘겨야 함
    const computedTitle = title;

    const [selectedDate, setSelectedDate] = useState(value);
    const [startDate, setStartDate] = useState(propStartDate);
    const [endDate, setEndDate] = useState(propEndDate);
    const [selectedDateType, setSelectedDateType] = useState('');
    const [_error, setError] = useState(
      typeof error === 'string' || error === true ? error : null,
    );

    // MUI DatePicker, dayjs 포맷 라이브러리 차이 보정
    const getDefaultFormat = (format: string) => {
      if (format === 'yyyy-MM-dd') return 'YYYY-MM-DDTHH:mm:ss';
      if (format === 'yyyy-MM') return 'YYYY-MM';
      return 'YYYY-MM-DDTHH:mm:ss';
    };

    const defaultFormat = getDefaultFormat(dateFormat);

    const { resetPeriodBtn } = props;

    const calculateRange = (value) => {
      const today = new Date();
      switch (value) {
        case 'today':
          return {
            start: dayjs(startOfDay(today)).format(defaultFormat),
            end: dayjs(endOfDay(today)).format(defaultFormat),
          };
        case 'yesterday':
          return {
            start: dayjs(startOfDay(subDays(today, 1))).format(defaultFormat),
            end: dayjs(endOfDay(subDays(today, 1))).format(defaultFormat),
          };
        case 'week':
          return {
            start: dayjs(startOfDay(subWeeks(today, 1))).format(defaultFormat),
            end: dayjs(endOfDay(today)).format(defaultFormat),
          };
        case 'month':
          return {
            start: dayjs(startOfDay(subMonths(today, 1))).format(defaultFormat),
            end: dayjs(endOfDay(today)).format(defaultFormat),
          };
        default:
          return { start: null, end: null };
      }
    };

    const handleRangeChange = (value) => {
      setSelectedDateType(value);
      const range = calculateRange(value);

      if (type === 'single') {
        setSelectedDate(range.start);
        onChange?.(range.start);
      } else {
        setStartDate(range.start);
        setEndDate(range.end);
        onChange?.({ start: range.start, end: range.end });
      }
    };

    const handleDateRangeValidation = (start, end) => {
      const startDate = dayjs(start);
      const endDate = dayjs(end);

      if (startDate && endDate?.isBefore(startDate)) {
        setError(true);
      } else if (_error === true) {
        // 날짜 순서 에러만 클리어 (외부 error prop은 유지)
        setError(error || null);
      }
    };

    useEffect(() => {
      if (type === 'single') {
        setSelectedDate(value);
      }
    }, [value, type]);

    useEffect(() => {
      if (type !== 'single') {
        setStartDate(propStartDate);
        setEndDate(propEndDate);
      }
    }, [propStartDate, propEndDate, type]);

    useEffect(() => {
      if ((!startDate || !endDate) && !selectedDate) {
        setSelectedDateType('');
      }
    }, [startDate, endDate, selectedDate]);

    useEffect(() => {
      setError(error);
    }, [error]);

    // 초기화 버튼
    useEffect(() => {
      resetPeriodBtn && setSelectedDateType('');
    }, [resetPeriodBtn]);

    // SearchBox 컴포넌트의 초기화버튼 클릭시 실행되는 이벤트
    useEffect(() => {
      const handleResetClick = (e) => {
        // 클릭된 요소에서 가장 가까운 id='search-reset-btn'인 요소를 찾음
        const resetBtn = e.target.closest('#search-reset-btn');
        // 해당 이벤트 존재시
        if (resetBtn) {
          setSelectedDateType('');
        }
      };
      document.addEventListener('click', handleResetClick);
      return () => document.removeEventListener('click', handleResetClick);
    }, []);

    if (auth && !can) return fallback;

    const renderDatePicker = (
      value,
      onChange,
      isError,
      maxDate = null,
      minDate = null,
      titleOverride?: string,
    ) => {
      const resolvedTitle = titleOverride || computedTitle;
      const baseSlotProps = getSlotProps(disabled, isError, error, size);
      const slotProps =
        computedAriaLabelledBy || resolvedTitle
          ? {
              ...baseSlotProps,
              textField: {
                ...baseSlotProps.textField,
                inputProps: {
                  ...baseSlotProps.textField.inputProps,
                  'aria-labelledby': computedAriaLabelledBy,
                  title: resolvedTitle,
                },
              },
            }
          : baseSlotProps;

      return (
        <DatePicker
          format={dateFormat}
          views={views}
          value={value ? dayjs(value, defaultFormat).toDate() : null}
          onChange={(newValue) => {
            onChange(newValue);
            setSelectedDateType('');
          }}
          slots={{
            calendarHeader: DateCalendarHeader,
            openPickerIcon: CalendarIcon,
          }}
          slotProps={slotProps} // isError 중복 제거, error와 size 전달
          disabled={disabled}
          disablePast={false}
          disableFuture={false}
          minDate={minDate}
          maxDate={maxDate}
          referenceDate={referenceDate || undefined}
          shouldDisableDate={shouldDisableDate}
          shouldDisableMonth={shouldDisableMonth}
        />
      );
    };

    const DateCalendarHeader = ({
      currentMonth,
      onMonthChange,
      view,
      onViewChange,
      views,
    }: PickersCalendarHeaderProps<Date>) => {
      const utils = useUtils();
      const [isYear, setIsYear] = useState(false);

      // 기존 동작 유지: 넘김 방향(slideDirection) 없이 월만 바꿉니다.
      const changeMonth = onMonthChange as (date: Date) => void;

      const selectNextMonth = () => {
        changeMonth(utils.addMonths(currentMonth, 1));
      };

      const selectPreviousMonth = () => {
        changeMonth(utils.addMonths(currentMonth, -1));
      };

      const handleViewChange = () => {
        setIsYear((prev) => !prev);
        if (views.length > 1) {
          const nextView = views.find((v) => v !== view) || views[0];
          onViewChange(nextView);
        }
      };

      useEffect(() => {
        setIsYear(false);
      }, [currentMonth]);

      return (
        <CalendarHeaderContainer>
          <IconButton onClick={selectPreviousMonth} disabled={isYear}>
            <ChevronLeftRoundedIcon fontSize='small' />
          </IconButton>

          <CalendarHeaderText
            onClick={handleViewChange}
            className={isYear && 'active'}
          >
            <Text
              weight='600'
              style={{ marginLeft: views.length > 1 ? '24px' : null }}
            >
              {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
            </Text>
            {views.length > 1 && <ArrowDropDown />}
          </CalendarHeaderText>

          <IconButton onClick={selectNextMonth} disabled={isYear}>
            <ChevronRightRoundedIcon fontSize='small' />
          </IconButton>
        </CalendarHeaderContainer>
      );
    };

    return (
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ko}>
        {top && <div id={topLabelId}>{top}</div>}
        <StyledDatePickerWrap ref={ref} $size={size}>
          <StyledDatePickerFormControl $size={size} $type={type}>
            {type === 'multiButtons' && (
              <ButtonGroupWrapper>
                <ButtonGroup
                  items={[
                    { label: '오늘', value: 'today' },
                    { label: '어제', value: 'yesterday' },
                    { label: '일주일', value: 'week' },
                    { label: '1개월', value: 'month' },
                  ]}
                  selectedItem={selectedDateType}
                  onChange={handleRangeChange}
                  disabled={disabled}
                />
              </ButtonGroupWrapper>
            )}
            <Flex>
              {type === 'single' &&
                renderDatePicker(
                  selectedDate,
                  (newValue) => {
                    const formatted = dayjs(newValue).format(defaultFormat);
                    setSelectedDate(formatted);
                    onChange?.(formatted);
                  },
                  _error,
                )}

              {type !== 'single' && (
                <>
                  {renderDatePicker(
                    startDate,
                    (newValue) => {
                      const newStart = dayjs(newValue)
                        .startOf('day')
                        .format(defaultFormat);
                      setStartDate(newStart);
                      handleDateRangeValidation(newStart, endDate);
                      onChange?.({ start: newStart, end: endDate });
                    },
                    _error,
                    endDate ? dayjs(endDate, defaultFormat).toDate() : null,
                    null,
                    computedTitle ? `${computedTitle} 시작일` : '시작일',
                  )}
                  <RangeSeparator>~</RangeSeparator>
                  {renderDatePicker(
                    endDate,
                    (newValue) => {
                      const newEnd = dayjs(newValue)
                        .endOf('day')
                        .format(defaultFormat);
                      setEndDate(newEnd);
                      handleDateRangeValidation(startDate, newEnd);
                      onChange?.({ start: startDate, end: newEnd });
                    },
                    _error,
                    null,
                    startDate ? dayjs(startDate, defaultFormat).toDate() : null,
                    computedTitle ? `${computedTitle} 종료일` : '종료일',
                  )}
                </>
              )}
            </Flex>
          </StyledDatePickerFormControl>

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
        </StyledDatePickerWrap>
        {bottom && <div>{bottom}</div>}
      </LocalizationProvider>
    );
  },
);

CustomDatePicker.displayName = 'CustomDatePicker';

export default CustomDatePicker;
