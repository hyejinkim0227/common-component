/**
 * 커스텀 드롭다운 선택 컴포넌트
 *
 * @param {string} [type='select'] - 컴포넌트 타입 ('select' 또는 'autocomplete')
 * @param {boolean|string} [error=false] - 오류 상태 표시 여부 또는 에러 메시지 (boolean일 경우 빨간색 테두리 표시, string일 경우 하단에 메시지 표시)
 * @param {string|Array} [selectedValue=null] - 현재 선택된 항목(들)의 값
 * @param {boolean} [multiple=false] - 다중 선택 모드 활성화 여부
 * @param {boolean} [disabled=false] - 컴포넌트 비활성화 여부
 * @param {boolean} [readOnly=false] - 읽기 전용 여부
 * @param {string} [placeholder=''] - 선택 항목이 없을 때 표시할 텍스트 (있으면 표시, 없으면 빈값)
 * @param {string} [emptyText] - 빈값에 대한 선택 옵션 텍스트 (있으면 value는 ""가 되고, label은 해당 텍스트가 됨)
 * @param {Array} [options=[]] - 선택 가능한 옵션 배열 ({ value, label } 객체 배열)
 * @param {Function} [onChange] - 선택 변경 시 호출되는 콜백 함수, 선택된 값을 인자로 받음
 * @param {string} [size='medium'] - 컴포넌트 크기 ('small', 'medium', 'large', '사용자지정 값','auto'), undefined면 '100%', auto면 flex:'1'
 * @param {React.ReactNode} [top] - 컴포넌트 위에 표시될 컨텐츠
 * @param {React.ReactNode} [bottom] - 컴포넌트 아래에 표시될 컨텐츠
 * @param {React.ReactNode} [before] - 컴포넌트 앞/왼쪽에 표시될 컨텐츠
 * @param {React.ReactNode} [after] - 컴포넌트 뒤/오른쪽에 표시될 컨텐츠
 * @param {boolean} [filter=false] - 검색 필터 표시 여부 (select 타입에서만 동작)
 */
import RemoveChipSet from '@/components/common/RemoveChipSet';
import Text from '@/components/common/Text';
import TypeInput from '@/components/common/TypeInput';
import SelectBoxIcon from '@/components/icons/selectbox_arrow';
import { Popper } from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { ReactNode, useEffect, useId, useMemo, useRef, useState } from 'react';

import { useAuthority } from '@/hooks/useAuthority';
import { useCrud } from '@/hooks/useForm';
import { AuthOptionalProps } from '@/types/components';

// 빈 배열을 컴포넌트 외부에 선언하여 참조가 변경되지 않도록 함
const EMPTY_OPTIONS: SelectOption[] = [];
const EMPTY_EXCLUDED_VALUES: (string | number)[] = [];
// placeholder/title이 모두 지정되지 않았을 때 접근성(title/aria-label)용으로만 쓰이는 기본값
// (화면에 보이는 placeholder 텍스트에는 영향 없음)
const DEFAULT_SELECT_TITLE = '선택조건';

// CSS zoom 환경에서 Autocomplete Popper 너비를 selectbox 시각적 너비에 맞게 보정
function createZoomedPopper(zoom: number) {
  return function ZoomedPopper({ anchorEl, children, style, ...rest }: any) {
    const el =
      anchorEl instanceof Element
        ? anchorEl
        : typeof anchorEl === 'function'
          ? anchorEl()
          : null;

    const visualWidth = el?.getBoundingClientRect?.()?.width ?? 0;

    // MUI가 style prop으로 내려보내는 width를 시각적 너비(zoom 반영)로 덮어씀
    const correctedStyle =
      visualWidth > 0 ? { ...style, width: `${visualWidth}px` } : style;

    return (
      <Popper {...rest} anchorEl={anchorEl} style={correctedStyle}>
        <div style={{ zoom, width: '100%' }}>{children}</div>
      </Popper>
    );
  };
}

interface SelectOption {
  value: string | number;
  label: string;
}

interface CustomSelectProps extends AuthOptionalProps {
  type?: 'select' | 'autocomplete';
  error?: boolean | string;
  selectedValue?: string | number | (string | number)[];
  multiple?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  emptyText?: string;
  options?: SelectOption[];
  onChange?: (value: string | number | (string | number)[]) => void;
  size?: string;
  top?: ReactNode;
  bottom?: ReactNode;
  before?: ReactNode | ((selectedValue: any) => ReactNode);
  after?: ReactNode | ((selectedValue: any) => ReactNode);
  filter?: boolean;
  excludedValues?: (string | number)[];
  parentKey?: string | null;
  valueName?: string;
  keyName?: string;
  freeSolo?: boolean;
  autoSelect?: boolean;
  autoMatchInputValue?: boolean;
  dropdownZoom?: number;
  listboxProps?: Record<string, any>;
  [key: string]: any;
}

import NoContent from '@/components/common/NoContent';
import {
  StyledAutocomplete,
  StyledFilterBox,
  StyledFormControl,
  StyledFormControlWrap,
  StyledIconWrapper,
  StyledMenuItem,
  StyledNoData,
  StyledOutlinedInput,
  StyledPlaceholder,
  StyledSelect,
  StyledSelectWrap,
  autocompleteProps,
  menuProps,
} from './CustomSelect.styles';

// 선택된 값 렌더링 헬퍼
const renderSelectValue = (
  selectedValue: string | number | string[] | number[],
  multiple: boolean,
  options: SelectOption[],
  placeholder?: string,
) => {
  if (multiple) return <StyledPlaceholder>{placeholder}</StyledPlaceholder>;
  const selectedItem = options.find((item) => item.value == selectedValue);
  return selectedItem ? (
    selectedItem.label
  ) : (
    <StyledPlaceholder>{placeholder}</StyledPlaceholder>
  );
};

// 다중 선택 라벨 헬퍼
const getSelectedLabels = (
  selectedValue: (string | number)[],
  options: SelectOption[],
) =>
  selectedValue
    .map((val) => options.find((item) => item.value === val)?.label || '')
    .filter(Boolean);

// Autocomplete onChange 값 변환 헬퍼
const resolveAutocompleteValue = (
  newValue: string | SelectOption | (string | SelectOption)[] | null,
  multiple: boolean,
): string | number | (string | number)[] => {
  if (multiple) return (newValue as SelectOption[]).map((item) => item.value);
  if (typeof newValue === 'string') return newValue;
  return newValue ? (newValue as SelectOption).value : '';
};

const findOptionByInputValue = (
  options: SelectOption[],
  inputValue: string,
  matchValue = false,
) => {
  const normalizedInputValue = inputValue.trim().toLowerCase();
  if (!normalizedInputValue) return undefined;

  return options.find(
    (option) =>
      option.label.toLowerCase() === normalizedInputValue ||
      (matchValue &&
        String(option.value).toLowerCase() === normalizedInputValue),
  );
};

const CustomSelect = ({
  type = 'select', // 컴포넌트 타입 ('select' 또는 'autocomplete')
  error = false, // 오류 상태 표시 여부 또는 에러 메시지 (boolean일 경우 빨간색 테두리 표시, string일 경우 하단에 메시지 표시)
  selectedValue: parentSelectedValiue = '', // 현재 선택된 항목의 값 (단일 선택 시 문자열/숫자, 다중 선택 시 배열)
  multiple = false, // 다중 선택 모드 활성화 여부
  disabled = false, // 컴포넌트 비활성화 여부 (클릭 불가 상태)
  readOnly = false, // readonly
  placeholder = '', // 선택된 항목이 없을 때 표시할 안내 텍스트
  emptyText, // 빈값에 대한 선택 옵션 텍스트
  options = EMPTY_OPTIONS, // 선택 가능한 옵션 배열 ({ value, label } 객체 배열)
  onChange, // 선택 변경 시 호출되는 콜백 함수, (newValue) => void
  size, // 컴포넌트 크기 ('small', 'medium', 'large')
  top, // 셀렉트 컴포넌트 위에 표시될 컨텐츠
  bottom, // 셀렉트 컴포넌트 아래에 표시될 컨텐츠
  before, // 셀렉트 컴포넌트 앞/왼쪽에 표시될 컨텐츠
  after, // 셀렉트 컴포넌트 뒤/오른쪽에 표시될 컨텐츠
  filter = false, // 검색창 표시 여부
  excludedValues = EMPTY_EXCLUDED_VALUES, // 제외할 값 목록
  parentKey,
  valueName,
  keyName,
  freeSolo = false, // 자유 텍스트 입력 허용 여부 (autocomplete 타입에서만 동작)
  auth,
  fallback = null,
  autoSelect = false, // 옵션이 1개일 때 자동선택 여부
  autoMatchInputValue = false, // 입력값이 옵션과 정확히 일치할 때 자동 선택 여부
  dropdownZoom,
  listboxProps,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  'aria-required': ariaRequired,
  'aria-invalid': ariaInvalid,
  title,
  ...props
}: CustomSelectProps) => {
  const { can } = useAuthority(auth);
  const autoId = useId();
  const selectId = props.id || autoId;
  const wrapperProps = ariaLabelledBy && props.id ? { ...props, id: undefined } : props;
  const zoomedPopper = useMemo(
    () =>
      dropdownZoom && dropdownZoom !== 1
        ? createZoomedPopper(dropdownZoom)
        : undefined,
    [dropdownZoom],
  );

  // options 로드 전에는 빈값으로 시작 (MUI out-of-range 경고 방지)
  const [selectedValue, setSelectedValue] = useState<
    string | number | (string | number)[]
  >(multiple ? [] : '');
  // 내부 상태는 선택 상태와 드롭다운 열림 상태만 관리
  const [open, setOpen] = useState(false);
  // 사용자 상호작용 추적 (순환 업데이트 방지)
  const isUserInteractionRef = useRef(false);
  // 옵션 선택 여부 추적 (onBlur에서 값 덮어쓰기 방지)
  const isOptionSelectedRef = useRef(false);
  // 사용자가 직접 입력했는지 추적 (freeSolo onBlur에서 사용)
  const hasUserTypedRef = useRef(false);

  // 외부 error이 문자열이면 초기값으로 사용하고, 그 외엔 빈 문자열로 처리
  const [_error, setError] = useState<string | boolean | null>(
    typeof error === 'string' || error === true ? error : null,
  );

  // 선택된 값 관리: controlled 방식으로 처리
  // const value = multiple
  //   ? Array.isArray(selectedValue)
  //     ? selectedValue
  //     : []
  //   : selectedValue !== undefined
  //     ? selectedValue
  //     : '';

  let value: string | number | (string | number)[] = '';
  if (multiple) {
    value = Array.isArray(selectedValue) ? selectedValue : [];
  } else {
    value = selectedValue != null ? selectedValue : ''; // null이나 undefined가 아닐 때
  }

  // emptyText가 있으면 빈값을 추가
  const computedOptions = emptyText
    ? [{ value: '', label: emptyText }, ...options]
    : options;
  const filteredOptions = excludedValues?.length
    ? computedOptions.filter((option) => !excludedValues.includes(option.value))
    : computedOptions;

  //option filter기능을 위해 내부 상태 관리
  const optionList = useCrud(filteredOptions);

  // 선택 변경 핸들러
  const handleChange = (
    e: SelectChangeEvent<string | number | (string | number)[]>,
  ) => {
    if (readOnly) return; // readonly이면 선택 막기
    isUserInteractionRef.current = true; // 사용자 상호작용 표시
    setSelectedValue(e.target.value);

    // multiple 모드일 때 선택 후 드롭다운 닫기
    if (multiple) {
      setOpen(false);
    }
  };

  //다중선택 삭제
  const handleRemove = (idx: number) => {
    if (readOnly) return; // readonly이면 삭제 막기
    isUserInteractionRef.current = true; // 사용자 상호작용 표시
    setSelectedValue((prev) =>
      Array.isArray(prev) ? prev.filter((item, _idx) => _idx !== idx) : prev,
    );
  };

  const handleSearchChange = (value: string) => {
    const searchValue = value.toLowerCase();
    optionList.filter({ label: searchValue });
  };

  // 드롭다운 열기/닫기 핸들러
  const handleOpen = () => {
    if (readOnly || disabled) return;
    setOpen(true);
    if (filter) {
      optionList.reset();
    }
  };
  const handleClose = () => {
    setOpen(false);
  };

  const preventReadOnlyOpen = (event: React.SyntheticEvent) => {
    if (!readOnly) return;
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
  };

  // Autocomplete onChange 핸들러
  const handleAutocompleteChange = (
    _event: React.SyntheticEvent,
    newValue: string | SelectOption | (string | SelectOption)[] | null,
  ) => {
    if (readOnly) return;
    isUserInteractionRef.current = true;
    if (newValue && typeof newValue !== 'string')
      isOptionSelectedRef.current = true;
    const resolved = resolveAutocompleteValue(newValue, multiple);
    setSelectedValue(resolved);
  };

  // Autocomplete onInputChange 핸들러
  const handleAutocompleteInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string,
    reason: string,
  ) => {
    if (readOnly) return;
    hasUserTypedRef.current = reason === 'input';

    if (!autoMatchInputValue || multiple || reason !== 'input') return;

    const matchedOption = findOptionByInputValue(
      filteredOptions,
      newInputValue,
      true,
    );
    if (!matchedOption || matchedOption.value === value) return;

    isUserInteractionRef.current = true;
    setSelectedValue(matchedOption.value);
    hasUserTypedRef.current = false;
  };

  // Autocomplete onBlur 핸들러
  const handleAutocompleteBlur = (event: React.FocusEvent) => {
    if (readOnly || multiple) return;
    if (isOptionSelectedRef.current) {
      isOptionSelectedRef.current = false;
      hasUserTypedRef.current = false;
      return;
    }

    const inputValue = (event.target as HTMLInputElement).value;

    // 입력값이 옵션 label과 일치하면 자동 선택 (브라우저 자동완성 포함)
    const matchedOption = findOptionByInputValue(
      filteredOptions,
      inputValue,
      autoMatchInputValue,
    );
    if (matchedOption) {
      isUserInteractionRef.current = true;
      isOptionSelectedRef.current = true;
      setSelectedValue(matchedOption.value);
      hasUserTypedRef.current = false;
      return;
    }

    // freeSolo 모드에서 직접 입력한 텍스트 처리
    if (freeSolo && hasUserTypedRef.current && inputValue) {
      isUserInteractionRef.current = true;
      setSelectedValue(inputValue);
      hasUserTypedRef.current = false;
    }
  };

  // options, emptyText, excludedValues 변경 시 optionList를 업데이트
  useEffect(() => {
    optionList.reset(filteredOptions, true);
  }, [options, emptyText, excludedValues]);

  // 옵션이 1개일 때 자동선택 (autoSelect 옵션이 true일 때만 동작)
  useEffect(() => {
    if (multiple || readOnly || !onChange || !autoSelect) return;

    const selectableOptions = filteredOptions.filter(
      (option) => option.value !== '' && option.value != null,
    );

    if (selectableOptions.length !== 1) return;

    const singleValue = selectableOptions[0].value;
    if (value === singleValue) return; // 이미 선택된 값이면 호출 안 함 → 무한 루프 방지

    setSelectedValue(singleValue);
    onChange(singleValue);
  }, [options, emptyText, excludedValues, multiple, readOnly, onChange, value]);

  useEffect(() => {
    if (onChange && !readOnly && isUserInteractionRef.current) {
      // 사용자 상호작용일 때만 onChange 호출
      onChange(value);
      isUserInteractionRef.current = false; // 플래그 리셋
    }
  }, [value]);

  // error 유효성 검사 에러(외부에서 에러 컨트롤이 필요한 경우 주석 제거)
  useEffect(() => {
    setError(typeof error === 'string' || error === true ? error : null);
  }, [error]);

  // options가 로드된 후에만 parentSelectedValue 적용 (MUI out-of-range 경고 방지)
  // freeSolo 모드에서는 options가 없어도 직접 입력값을 표시해야 함
  useEffect(() => {
    if (options.length > 0 || freeSolo) {
      setSelectedValue(parentSelectedValiue);
    }
  }, [parentSelectedValiue, options, freeSolo]);

  if (auth && !can) return fallback;

  // 선택된 값 렌더링
  const renderValue = (selected: string | number | string[] | number[]) =>
    renderSelectValue(selected, multiple, computedOptions, placeholder);

  // 다중 선택 라벨 렌더링
  const changeLabel = (selected: (string | number)[]) =>
    getSelectedLabels(selected, computedOptions);

  // 아이콘 렌더링
  const selectIcon = (isClickable = false) => (
    <StyledIconWrapper aria-hidden='true' $isClickable={isClickable}>
      <SelectBoxIcon
        state={open ? 'show' : 'default'}
        color='var(--color-gray-800)'
      />
    </StyledIconWrapper>
  );

  // label id 생성: top이 있을 때만. 외부에서 aria-labelledby를 넘기면 그쪽을 우선함 (예: 테이블 th와 연결)
  const topLabelId = top ? `${selectId}-label` : undefined;
  const computedAriaLabelledBy = ariaLabelledBy || topLabelId;
  // 오픈왁스(웹접근성 진단)는 aria-label/aria-labelledby를 인식하지 않고 label 연결 또는 title 속성만 검사함
  // placeholder를 별도로 지정하지 않은 경우에도 접근성 확보를 위해 기본값을 사용함 (화면 표시용 placeholder는 그대로 빈 값 유지)
  const computedTitle = title || (!top ? placeholder || DEFAULT_SELECT_TITLE : undefined);

  // Autocomplete value 계산
  const getAutocompleteValue = () => {
    if (multiple) {
      return filteredOptions.filter((option) =>
        (value as (string | number)[]).includes(option.value),
      );
    }
    if (
      freeSolo &&
      typeof value === 'string' &&
      !filteredOptions.find((o) => o.value === value)
    ) {
      return value;
    }
    return filteredOptions.find((option) => option.value === value) || null;
  };

  // Autocomplete 타입일 때의 렌더링
  if (type === 'autocomplete') {
    return (
      <StyledSelectWrap {...wrapperProps} $size={size}>
        {top && <div id={topLabelId}>{top}</div>}
        <StyledFormControlWrap $size={size}>
          {typeof before === 'function' ? before(selectedValue) : before}
          <StyledFormControl
            $size={size}
            $disabled={disabled}
            $error={Boolean(_error)}
          >
            <StyledAutocomplete
              id={selectId}
              open={readOnly ? false : open}
              multiple={multiple}
              freeSolo={freeSolo}
              clearOnBlur={!freeSolo}
              options={filteredOptions}
              value={getAutocompleteValue()}
              onChange={handleAutocompleteChange}
              onInputChange={handleAutocompleteInputChange}
              onBlur={handleAutocompleteBlur}
              disabled={(!freeSolo && computedOptions.length === 0) || disabled}
              readOnly={readOnly}
              getOptionLabel={(option: string | SelectOption) => {
                // freeSolo에서 문자열이 직접 들어올 수 있음
                if (typeof option === 'string') {
                  return option;
                }
                return option.label || '';
              }}
              isOptionEqualToValue={(
                option: SelectOption,
                value: string | SelectOption,
              ) => {
                // freeSolo에서 value가 문자열일 수 있음
                if (typeof value === 'string') {
                  return option.value === value || option.label === value;
                }
                return option.value === value.value;
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  inputProps={{
                    ...params.inputProps,
                    readOnly,
                    'aria-labelledby': computedAriaLabelledBy,
                    'aria-describedby': ariaDescribedBy,
                    'aria-required': ariaRequired,
                    ...(ariaInvalid !== undefined && { 'aria-invalid': ariaInvalid }),
                    'aria-label': !computedAriaLabelledBy
                      ? computedTitle
                      : undefined,
                    title: computedTitle,
                  }}
                  placeholder={placeholder}
                  error={Boolean(_error)}
                  onMouseDown={preventReadOnlyOpen}
                  onClick={preventReadOnlyOpen}
                  onKeyDown={preventReadOnlyOpen}
                />
              )}
              popupIcon={selectIcon(true)}
              noOptionsText={<NoContent />}
              onOpen={handleOpen}
              onClose={handleClose}
              {...autocompleteProps}
              {...(listboxProps && {
                ListboxProps: {
                  ...autocompleteProps.ListboxProps,
                  ...listboxProps,
                  sx: {
                    ...autocompleteProps.ListboxProps?.sx,
                    ...listboxProps.sx,
                  },
                },
              })}
              {...(zoomedPopper && { PopperComponent: zoomedPopper })}
            />
          </StyledFormControl>
          {typeof after === 'function' ? after(selectedValue) : after}
        </StyledFormControlWrap>
        {_error ? (
          <Text type='message' color='error' align='left'>
            {_error}
          </Text>
        ) : (
          bottom && <Text type='message'>{bottom}</Text>
        )}
      </StyledSelectWrap>
    );
  }

  // Select 타입일 때의 렌더링 (기본)
  return (
    <StyledSelectWrap {...wrapperProps} $size={size}>
      {top && <div id={topLabelId}>{top}</div>}
      <StyledFormControlWrap $size={size}>
        {typeof before === 'function' ? before(selectedValue) : before}
        <StyledFormControl
          $size={size}
          $disabled={disabled}
          $error={Boolean(_error)}
        >
          <StyledSelect
            id={selectId}
            value={value}
            open={readOnly ? false : open}
            disabled={computedOptions.length === 0 || disabled}
            readOnly={readOnly}
            displayEmpty={Boolean(placeholder)}
            onChange={handleChange}
            multiple={multiple}
            input={<StyledOutlinedInput />}
            inputProps={{
              readOnly,
              title: computedTitle,
              'aria-label': !computedAriaLabelledBy ? computedTitle : undefined,
            }}
            IconComponent={selectIcon}
            onOpen={handleOpen}
            onClose={handleClose}
            onMouseDown={preventReadOnlyOpen}
            onClick={preventReadOnlyOpen}
            onKeyDown={preventReadOnlyOpen}
            MenuProps={menuProps}
            renderValue={renderValue}
            labelId={computedAriaLabelledBy}
            SelectDisplayProps={{
              ...(ariaDescribedBy && { 'aria-describedby': ariaDescribedBy }),
              ...(ariaRequired !== undefined && { 'aria-required': ariaRequired }),
              ...(ariaInvalid !== undefined && { 'aria-invalid': ariaInvalid }),
            }}
          >
            {filter && (
              <StyledFilterBox>
                <TypeInput
                  type='search'
                  onKeyDownEnter={handleSearchChange}
                  onClick={(e) => e.stopPropagation()}
                  placeholder='검색어를 입력해 주세요.'
                />
              </StyledFilterBox>
            )}
            {optionList.data.length > 0 ? (
              optionList.data.map((item: SelectOption) => (
                <StyledMenuItem
                  key={item.value}
                  value={item.value}
                  disableRipple
                >
                  {item.label}
                </StyledMenuItem>
              ))
            ) : (
              <StyledNoData>
                <NoContent />
              </StyledNoData>
            )}
          </StyledSelect>
        </StyledFormControl>
        {/* 입력창 뒤쪽에 추가할 요소 렌더링 */}
        {typeof after === 'function' ? after(selectedValue) : after}
      </StyledFormControlWrap>
      {_error ? (
        <Text type='message' color='error'>
          {_error}
        </Text>
      ) : (
        bottom && <Text type='message'>{bottom}</Text>
      )}
      {multiple && Array.isArray(value) && value.length > 0 && (
        <RemoveChipSet
          items={changeLabel(value)}
          onClickDelete={handleRemove}
        />
      )}
    </StyledSelectWrap>
  );
};

export default CustomSelect;
