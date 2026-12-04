/**
 * 버튼 그룹 컴포넌트
 *
 * @param {Array} [items=[]] - 버튼 목록 (각 항목은 { value, label } 객체)
 * @param {string|number} [selectedItem] - 현재 선택된 버튼의 값
 * @param {Function} [onChange] - 버튼 클릭 시 호출되는 콜백 함수 (선택된 값 전달)
 * @param {boolean} [disabled=false] - 버튼 그룹 비활성화 여부
 * @param {Object} [props] - 추가적인 HTML 속성 또는 스타일 관련 프로퍼티
 */

import { useAuthority } from '@/hooks/useAuthority';
import { ButtonGroupProps } from '@/types/components';
import { StyledButtonGroup, StyledButton } from './ButtonGroup.styles';

const ButtonGroup = ({
  items = [],
  selectedItem,
  onChange,
  disabled = false,
  auth,
  fallback = null,
  ...props
}: ButtonGroupProps) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  const handleButtonClick = (value: string | number) => {
    onChange?.(value);
  };

  // 버튼이 없는 경우 렌더링하지 않음
  if (!items.length) {
    return null;
  }

  return (
    <StyledButtonGroup>
      {items.map(({ value, label }, _idx) => (
        <StyledButton
          key={value}
          $selected={selectedItem === value}
          onClick={() => handleButtonClick(value)}
          disabled={disabled}
          type='button'
          id={props.id && `${props.id}-${_idx}`}
        >
          {label}
        </StyledButton>
      ))}
    </StyledButtonGroup>
  );
};

export default ButtonGroup;
