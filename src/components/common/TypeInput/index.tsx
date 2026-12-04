/**
 * TypeInput 컴포넌트
 *
 * @param {string} [type='text'] - 입력 필드의 타입 지정 (예: 'text', 'phone','date', 'number','numSpecial' ,'kor', 'eng', 'lowercase', 'search', 'password', 'license', 'selector')
 * @param {boolean|string} [error=false] - 오류 상태 표시 여부 또는 에러 메시지. boolean이면 빨간색 테두리, string이면 하단에 메시지로 표시됨
 * @param {string} [value=''] - 입력 필드의 초기 값
 * @param {boolean} [disabled=false] - 입력 필드 비활성화 여부
 * @param {string} [placeholder=''] - 값이 없을 때 표시될 안내 텍스트
 * @param {function} [onChange] - 입력값 변경 시 호출되는 콜백 함수, (newValue) => void
 * @param {function} [onKeyDownEnter] - 엔터키 입력 시 호출되는 콜백 함수, (newValue) => void
 * @param {function} [onBlur] - 포커스가 사라지면 호출되는 콜백 함수, (newValue) => void
 * @param {number} [maxLength] - 입력 가능한 최대 글자 수 제한
 * @param {string} [size] - 컴포넌트의 크기 지정 ('small', 'medium', 'large', 'auto' 등)
 * @param {React.ReactNode} [endAddon] - 입력창 우측에 추가할 요소 (예: 아이콘,텍스트)
 * @param {React.ReactNode} [top] - 입력창 위에 표시할 추가 컨텐츠
 * @param {React.ReactNode} [bottom] - 입력창 아래에 표시할 추가 컨텐츠 (예: 안내 메시지, 요소)
 * @param {React.ReactNode} [before] - 입력창 앞쪽에 표시할 요소
 * @param {React.ReactNode} [after] - 입력창 뒤쪽에 표시할 요소
 */
import { InputAdornment } from '@mui/material';
import { useEffect, useId, useState } from 'react';

import Text from '@/components/common/Text';
import { useAuthority } from '@/hooks/useAuthority';
import { TypeInputProps } from '@/types/components';

import IconArrow from '@/components/icons/arrows';
import PasswordIcon from '@/components/icons/password';
import SearchIcon from '@/components/icons/search';

// 포맷 함수들 (숫자, 전화번호, 영문, 한글 등 포맷팅)
import {
  formatComma,
  formatDate,
  formatEng,
  formatKor,
  formatLicenseNumber,
  formatNumber,
  formatPhoneNumber,
} from '@/utils/format';

// 유효성 검사 함수
// import { validateInput } from '@/utils/validator';

// 내부 스타일 컴포넌트
import {
  AutoCompleteItem,
  AutoCompleteList,
  StyledInputWrap,
  StyledTextField,
  TypeInputWrapper,
} from './TypeInput.styles';

const TypeInput = ({
  type = 'text', // 입력 필드의 타입 (예: 'text', 'phone', 'number', 'kor', 'eng', 'lowercase', 'search', 'password', 'license', 'selector')
  error = false, // 오류 상태 (boolean 또는 string)
  value = '', // 초기 입력 값
  disabled = false, // 비활성화 여부
  placeholder = '', // 안내 텍스트
  onChange = () => {}, // 값 변경 시 호출되는 콜백 함수
  onBlur = () => {}, // 포커스 떠나는 경우 호출되는 콜백 함수
  onKeyDownEnter = () => {}, // 엔터키 입력 시 호출되는 콜백 함수
  onClickEvent = () => {}, // input 필드내에 버튼 클릭 시 호출되는 콜백 함수 (대부분 검색버튼 클릭이벤트로 사용됨)
  maxLength = 30, // 최대 입력 글자 수
  size, // 컴포넌트 크기 ('small', 'medium', 'large', 'auto' 등)
  endAddon, // 입력창 우측 추가 요소
  top, // 입력창 위에 추가할 컨텐츠
  bottom, // 입력창 아래에 추가할 컨텐츠 (예: 에러 메시지)
  before, // 입력창 앞쪽에 추가할 요소
  after, // 입력창 뒤쪽에 추가할 요소
  autoCompleteList = [], // 자동완성 리스트
  onSelectAutoComplete, // 자동완성 선택 콜백 함수
  style = null,
  returnFormattedValue = false,
  auth,
  fallback = null,
  align,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  'aria-required': ariaRequired,
  'aria-invalid': ariaInvalid,
  title,
  ...props
}: TypeInputProps & { align?: string }) => {
  const autoId = useId();
  const inputId = props.id || autoId;

  const { can } = useAuthority(auth);

  // 초기 값 설정: number 타입인 경우 콤마 포맷 적용
  const initialValue = (() => {
    const val = value ?? ''; // value가 null 또는 undefined인 경우 빈 문자열로 초기화
    switch (type) {
      case 'number':
        return formatComma(val);
      case 'onlyNumber':
        return formatNumber(val);
      case 'date':
        return formatDate(val);
      case 'phone':
        return formatPhoneNumber(val);
      case 'kor':
        return formatKor(val);
      case 'eng':
        return formatEng(val);
      case 'lowercase':
        return val.toLowerCase();
      case 'license':
        return formatLicenseNumber(val);
      case 'numSpecial':
        return val;
      default:
        return val;
    }
  })();

  // 화면에 표시되는 값 상태
  const [displayValue, setDisplayValue] = useState(initialValue);

  // 외부에서 전달받은 error가 문자열이면 초기 에러 메시지로 사용, 아니면 null
  // const [_error, setError] = useState(
  //   typeof error === 'string' || error === true ? error : null,
  // );

  const [showKeywordList, setShowKeywordList] = useState(false); // 자동완성 리스트 표시 여부
  const [keywordList, setKeywordList] = useState([]); // 자동완성 후보 리스트

  // 비밀번호 타입일 경우 비밀번호 보기 여부 상태
  const [showPassword, setShowPassword] = useState(false);

  // 숫자 관련 타입에서 사용되는 숫자만 남기는 정규식 치환 함수
  const replaceNumberValue = (val) => val.replace(/[^0-9]/g, '');
  const getCallbackValue = (rawValue: string, formattedValue: string) =>
    returnFormattedValue ? formattedValue : rawValue;
  const applyMaxLength = (val: string) => {
    if (!maxLength) return val;
    if (type === 'phone') {
      return replaceNumberValue(val).slice(0, maxLength);
    }
    return val.slice(0, maxLength);
  };

  // 입력 값 변경 시 처리 함수
  const handleChange = (e) => {
    // 최대 글자 수 제한 적용
    const inputValue = applyMaxLength(e.target.value);

    let rawValue = inputValue;
    let formattedValue = inputValue;

    // 타입별 포맷팅 처리
    // 숫자와 특수문자만 허용 (numSpecial type)
    if (type === 'numSpecial') {
      //숫자+특수문자
      rawValue = inputValue.replace(
        /[^0-9!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g,
        '',
      );
      formattedValue = rawValue;
    } else if (type === 'number') {
      rawValue = replaceNumberValue(inputValue);
      formattedValue = formatComma(rawValue);
    } else if (type === 'onlyNumber') {
      rawValue = formatNumber(inputValue);
      formattedValue = rawValue;
    } else if (type === 'phone') {
      rawValue = replaceNumberValue(inputValue);
      formattedValue = formatPhoneNumber(rawValue);
    } else if (type === 'date') {
      rawValue = formatDate(inputValue);
      formattedValue = rawValue;
    } else if (type === 'kor') {
      rawValue = formatKor(inputValue);
      formattedValue = rawValue;
    } else if (type === 'eng') {
      rawValue = formatEng(inputValue);
      formattedValue = rawValue;
    } else if (type === 'lowercase') {
      rawValue = inputValue.toLowerCase();
      formattedValue = rawValue;
    } else if (type === 'license') {
      rawValue = replaceNumberValue(inputValue);
      formattedValue = formatLicenseNumber(rawValue);
    }

    // 자동완성 필터링 처리
    if (type === 'autoSearch') {
      const keyword = inputValue.toLowerCase();
      const filtered = autoCompleteList.filter((item) =>
        item.toLowerCase().includes(keyword),
      );
      setKeywordList(filtered);
      setShowKeywordList(true);
    }

    // 상태 업데이트 및 onChange 콜백 호출 (원시값 전달)
    setDisplayValue(formattedValue);
    onChange?.(getCallbackValue(rawValue, formattedValue));
  };

  // 포커스가 벗어날 때 유효성 검사 실행
  const handleBlur = (e) => {
    setTimeout(() => setShowKeywordList(false), 100); // 자동완성 닫기 지연

    const inputValue = e.target.value;
    if (onBlur) {
      if (
        type === 'number' ||
        type === 'phone' ||
        type === 'license' ||
        type === 'onlyNumber' ||
        type === 'numberSpecial'
      ) {
        const rawValue = replaceNumberValue(inputValue);
        const callbackValue = getCallbackValue(rawValue, inputValue);
        onBlur(callbackValue);
        return;
      }
      onBlur(inputValue);
    }
  };

  // 엔터 키 입력 시 처리 (특히 검색 기능 등에서 사용)
  const handleKeyDownEnter = (e) => {
    const inputValue = e.target.value;
    if (!(e.key === 'Enter') || e.nativeEvent.isComposing) return;
    if (onKeyDownEnter) {
      //순수 숫자 반환
      if (
        type === 'number' ||
        type === 'phone' ||
        type === 'license' ||
        type === 'onlyNumber'
      ) {
        const rawValue = replaceNumberValue(inputValue);
        const callbackValue = getCallbackValue(rawValue, inputValue);
        onKeyDownEnter(callbackValue);
        return;
      }
      onKeyDownEnter(inputValue);
    }
  };

  // 버튼 클릭 시 이벤트 처리 (대부분 검색 기능에 사용됨)
  const handleOnClick = (e) => {
    const inputValue = e;

    if (onClickEvent) {
      //순수 숫자 반환
      if (
        type === 'number' ||
        type === 'phone' ||
        type === 'license' ||
        type === 'onlyNumber'
      ) {
        const rawValue = replaceNumberValue(inputValue);
        const callbackValue = getCallbackValue(rawValue, inputValue);
        onClickEvent(callbackValue);
        return;
      }
      onClickEvent(inputValue);
    }
  };

  // 비밀번호 보기/숨기기 토글 함수
  const handleClickShowPassword = () => setShowPassword((show) => !show);

  useEffect(() => {
    // value prop과 displayValue가 다를 때 동기화
    if (displayValue !== initialValue) {
      setDisplayValue(initialValue);
    }
  }, [value, initialValue]);

  if (auth && !can) return fallback;

  // InputAdornment 처리: 오른쪽에 아이콘이나 추가 요소 렌더링
  const getAdornment = () => {
    // 커스텀 추가 요소가 있으면 우선 사용
    if (endAddon) {
      return <InputAdornment position='end'>{endAddon}</InputAdornment>;
    }

    // 패스워드 타입: 비밀번호 보기 아이콘 처리
    if (type === 'password') {
      const state = showPassword ? 'show' : 'default';
      return (
        <InputAdornment
          position='end'
          aria-label='비밀번호 보기'
          onClick={handleClickShowPassword}
        >
          <PasswordIcon color='var(--color-gray-500)' state={state} />
        </InputAdornment>
      );
    }

    // 검색 타입: 검색 아이콘 처리
    if (type === 'search') {
      return (
        <InputAdornment position='end'>
          <button onClick={() => handleOnClick(displayValue)} aria-label='검색'>
            <SearchIcon color='var(--color-gray-600)' />
          </button>
        </InputAdornment>
      );
    }

    // selector 타입: 드롭다운 화살표 아이콘 처리
    if (type === 'selector') {
      return (
        <InputAdornment position='end'>
          <IconArrow type='next' color='var(--color-gray-600)' />
        </InputAdornment>
      );
    }

    return null;
  };

  return (
    <StyledInputWrap $size={size} style={style}>
      {/* 입력창 위에 라벨 렌더링 */}
      {top && <label htmlFor={inputId}>{top}</label>}
      <TypeInputWrapper $size={size}>
        {/* 입력창 앞쪽에 추가할 요소 렌더링 */}
        {typeof before === 'function'
          ? before(displayValue, setDisplayValue)
          : before}
        <StyledTextField
          id={inputId}
          $align={align}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDownEnter}
          placeholder={placeholder}
          $size={size}
          disabled={disabled}
          $error={error}
          inputProps={{
            'aria-labelledby': ariaLabelledBy || undefined,
            'aria-describedby': ariaDescribedBy,
            'aria-required': ariaRequired,
            ...(ariaInvalid !== undefined && { 'aria-invalid': ariaInvalid }),
            'aria-label':
              !top && !ariaLabelledBy && placeholder ? placeholder : undefined,
            // 오픈왁스(웹접근성 진단)는 aria-label/aria-labelledby를 인식하지 않고 label 연결 또는 title 속성만 검사함
            title: title || (!top ? placeholder : undefined) || undefined,
          }}
          // 패스워드 타입인 경우 상태에 따라 'text' 혹은 'password' 타입 지정
          type={type === 'password' && !showPassword ? 'password' : 'text'}
          // 오른쪽에 아이콘 등 추가할 요소 설정
          InputProps={{
            readOnly: props.readOnly || type === 'selector',
            endAdornment: getAdornment(),
            sx: {
              '.MuiInputAdornment-root': {
                paddingRight: '12px',
                marginLeft: '-8px',
                height: '100%',
                backgroundColor: () =>
                  disabled ? 'var(--color-gray-100)' : 'var(--color-white)',
              },
              ...(type === 'selector' && {
                cursor: 'pointer',
                '& input': {
                  cursor: 'pointer',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                },
              }),
            },
          }}
          {...props}
        />
        {/* 입력창 뒤쪽에 추가할 요소 렌더링 */}
        {typeof after === 'function'
          ? after(displayValue, setDisplayValue)
          : after}
        {/* 자동완성 리스트 */}
        {type === 'autoSearch' && showKeywordList && keywordList.length > 0 && (
          <AutoCompleteList role='listbox'>
            {keywordList.map((item, idx) => (
              <AutoCompleteItem
                key={`${item}_${idx}`}
                role='option'
                aria-selected={false}
                onMouseDown={() => {
                  setDisplayValue(item);
                  onChange?.(item);
                  onSelectAutoComplete?.(item);
                  setShowKeywordList(false);
                }}
              >
                {item}
              </AutoCompleteItem>
            ))}
          </AutoCompleteList>
        )}
      </TypeInputWrapper>
      {/* 에러 메시지 혹은 추가 하단 컨텐츠 렌더링 */}
      {error && (
        <Text type='message' color='error'>
          {error}
        </Text>
      )}
      {bottom &&
        (typeof bottom === 'string' ? (
          <Text type='message'>{bottom}</Text>
        ) : (
          bottom
        ))}
    </StyledInputWrap>
  );
};

export default TypeInput;
