/**
 * 커스텀 라디오 그룹/라디오 컴포넌트
 */
import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  ReactElement,
  useEffect,
  useId,
  useState,
} from 'react';

import Text from '@/components/common/Text';
import { useAuthority } from '@/hooks/useAuthority';
import { RadioGroupProps, RadioProps } from '@/types/components';

import { Label, RadioWrap, StyledRadio } from './Radio.styles';

const RadioGroup = forwardRef<any, RadioGroupProps>(
  (
    {
      children,
      selectedValue,
      onChange,
      disabled = false,
      readOnly = false,
      error = false,
      verticalList = false,
      verticalItem = false,
      top,
      bottom,
      before,
      after,
      auth,
      fallback = null,
      'aria-labelledby': ariaLabelledBy,
      ...props
    }: RadioGroupProps,
    ref,
  ) => {
    const { can } = useAuthority(auth);

    const autoId = useId();
    // top이 있을 때만 라벨 id 생성, 외부에서 aria-labelledby를 넘기면 그쪽을 우선함 (예: 테이블 th와 연결)
    const topLabelId = top ? `${autoId}-label` : undefined;
    const computedAriaLabelledBy = ariaLabelledBy || topLabelId;

    const [displayValue, setDisplayValue] = useState(selectedValue);
    const [_error, setError] = useState(
      typeof error === 'string' || error === true ? error : null,
    );

    useEffect(() => {
      setError(error);
    }, [error]);

    useEffect(() => {
      setDisplayValue(selectedValue);
    }, [selectedValue]);

    if (auth && !can) return fallback;

    const handleChange = (value: any) => {
      setDisplayValue(value);
      onChange?.(value);
    };

    return (
      <>
        {top && <Text id={topLabelId}>{top}</Text>}
        <RadioWrap
          ref={ref}
          $vertical={verticalList}
          role='radiogroup'
          aria-labelledby={computedAriaLabelledBy}
          {...props}
        >
          {before && <Text>{before}</Text>}
          {Children.map(children, (child, index) => {
            if (!isValidElement<RadioProps>(child)) return child;

            return cloneElement(child as ReactElement<RadioProps>, {
              checked: child.props.value === displayValue,
              onChange: handleChange,
              disabled: child.props.disabled || disabled,
              readOnly: child.props.readOnly || readOnly,
              key: `${child.props.value}-${index}`,
              verticalItem: verticalItem || child.props.verticalItem,
            });
          })}
          {after}
        </RadioWrap>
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

RadioGroup.displayName = 'RadioGroup';

const Radio = ({
  children,
  value,
  checked,
  disabled = false,
  readOnly = false,
  onChange,
  verticalItem = false,
  auth,
  fallback = null,
  ...props
}: RadioProps) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  const handleClick = () => {
    if (disabled || readOnly) return;
    if (onChange) onChange(value);
  };

  return (
    <Label
      onClick={handleClick}
      $vertical={verticalItem}
      $disabled={disabled || readOnly}
      {...props}
    >
      <StyledRadio
        type='radio'
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => {}}
      />
      {children && <Text>{children}</Text>}
    </Label>
  );
};

export { Radio, RadioGroup };

