/**
 * Checkbox 컴포넌트
 *
 * @param {string} [label] - 체크박스 우측에 표시할 텍스트 라벨
 * @param {boolean} [checked=false] - 체크 여부 상태 (true면 체크됨)
 * @param {boolean} [disabled=false] - 체크박스 비활성화 여부
 * @param {function} [onChange] - 체크 상태 변경 시 호출되는 콜백 함수 (newChecked: boolean) => void
 * @param {object} [props] - 그 외 전달되는 추가 속성들 (ex: style, className 등)
 */

import Text from '@/components/common/Text';
import CheckBoxIcon from '@/components/icons/checkbox_Default';
import { useAuthority } from '@/hooks/useAuthority';
import { CheckboxGroupProps, CheckboxProps } from '@/types/components';
import { forwardRef, MouseEvent, useEffect, useState } from 'react';

import {
  CheckBoxWrap,
  StyledCheckbox,
  StyledCheckboxGroup,
} from './Checkbox.styles';

/** Primary UI component for user interaction */
const Checkbox = forwardRef<HTMLDivElement, CheckboxProps>(
  (
    {
      label,
      checked = false, //초기 선택 여부
      disabled = false, //사용불가
      error = false, // 에러 메시지
      onChange, //값을 함수 인자로 전달
      top, // 컴포넌트 위에 표시될 컨텐츠
      bottom, // 컴포넌트 아래에 표시될 컨텐츠
      before, // 컴포넌트 앞/왼쪽에 표시될 컨텐츠
      after, // 컴포넌트 뒤/오른쪽에 표시될 컨텐츠
      auth,
      fallback = null,
      ...props
    },
    ref,
  ) => {
    const { can } = useAuthority(auth);

    const [isChecked, setIsChecked] = useState(checked);
    // 외부 error이 문자열이면 초기값으로 사용하고, 그 외엔 빈 문자열로 처리
    const [_error, setError] = useState(
      typeof error === 'string' || error === true ? error : null,
    );

    useEffect(() => {
      setIsChecked(checked);
    }, [checked]);

    useEffect(() => {
      setError(error);
    }, [error]);

    if (auth && !can) return fallback;

    const handleChange = (e: MouseEvent<HTMLDivElement>) => {
      if (disabled) {
        return;
      }
      const newChecked = !isChecked;
      setIsChecked(newChecked);
      if (onChange) {
        onChange(newChecked, e);
      } // 부모 컴포넌트로 상태 전달
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleChange(e as any);
      }
    };

    const getState = () => {
      if (disabled && isChecked) {
        return 'selected-disabled';
      } else if (disabled) {
        return 'disabled';
      } else if (isChecked) {
        return 'selected';
      }
    };

    return (
      <>
        {top && (
          <div style={{ marginBottom: '4px' }}>
            {typeof top === 'string' ? <Text>{top}</Text> : top}
          </div>
        )}
        <CheckBoxWrap
          ref={ref}
          onClick={(e) => handleChange(e)}
          onKeyDown={handleKeyDown}
          role='checkbox'
          aria-checked={isChecked}
          aria-disabled={disabled}
          aria-label={label || props['aria-label']}
          tabIndex={disabled ? -1 : 0}
          disabled={disabled}
          {...props}
        >
          {before && <Text>{before}</Text>}
          <StyledCheckbox>
            <CheckBoxIcon
              width='16px'
              height='16px'
              color='var(--color-main-600)'
              state={getState()}
            />
          </StyledCheckbox>
          {label && <Text weight={isChecked ? 'bold' : ''}>{label}</Text>}
          {after && <Text>{after}</Text>}
        </CheckBoxWrap>
        {_error ? (
          <Text type='message' color='error'>
            {_error}
          </Text>
        ) : (
          bottom && <Text type='message'>{bottom}</Text>
        )}
      </>
    );
  },
);

Checkbox.displayName = 'Checkbox';

/**
 * CheckboxGroup 컴포넌트
 *
 * @param {Array<string>} options - 렌더링할 label 목록
 * @param {Array<string>} value - 선택된 label 배열
 * @param {function} onChange - 선택 변경 시 콜백 함수 (선택된 label 배열)
 * @param {boolean} disabled - 전체 비활성화
 */
export const CheckboxGroup = ({
  options = [],
  selectedItems = [],
  onChange,
  resetValue = '',
  disabled = false,
  vertical = false,
  auth,
  fallback = null,
}: CheckboxGroupProps & { vertical?: boolean }) => {
  const { can } = useAuthority(auth);

  const [checkedValues, setCheckedValues] = useState(selectedItems);

  if (auth && !can) return fallback;

  const handleChange = (
    label: string,
    checked: boolean,
    e?: MouseEvent<HTMLDivElement>,
  ) => {
    let next: string[] = [];
    if (checked) {
      next = [...checkedValues, label];
    } else {
      next = checkedValues.filter((v) => v !== label);
    }
    if (label === resetValue && checked) {
      next = [resetValue];
    } else {
      next = next.filter((item) => item !== resetValue);
    }
    setCheckedValues(next);
    onChange?.(next, e);
  };

  return (
    <StyledCheckboxGroup
      inline={false}
      width='auto'
      column={vertical}
      align={vertical ? 'flex-start' : 'center'}
    >
      {options.map(({ label, value }) => (
        <Checkbox
          key={value}
          label={label}
          checked={checkedValues.includes(value)}
          disabled={disabled}
          onChange={(checked: boolean, e?: any) =>
            handleChange(value, checked, e)
          }
        />
      ))}
    </StyledCheckboxGroup>
  );
};

export default Checkbox;
