import styled from 'styled-components';

type StatusVariant = 'primary' | 'success' | 'warning' | 'error';

interface StatusLabelProps {
  variant: StatusVariant;
  children: React.ReactNode;
}

interface StatusWrapperProps {
  children: React.ReactNode;
}

/**
 * 상태 배지 컴포넌트
 * @param {string} variant - 상태 유형 ('primary': 기본, 'success': 정상/성공, 'warning': 주의/나쁨, 'error': 위험/오류)
 * @param {React.ReactNode} children - 배지에 표시될 내용
 */
const StatusLabel = ({ variant, children, ...props }: StatusLabelProps) => {
  return (
    <StyledBadge $variant={variant} {...props}>
      {children}
    </StyledBadge>
  );
};

/**
 * 상태 배지 래퍼 컴포넌트
 * @param {React.ReactNode} children - 래퍼 내용 (StatusLabel + Text 등)
 */
const StatusWrapper = ({ children, ...props }: StatusWrapperProps) => {
  return <StyledWrapper {...props}>{children}</StyledWrapper>;
};

const StyledBadge = styled.span<{ $variant: StatusVariant }>`
  display: inline-block;
  box-sizing: border-box;
  min-width: 34px;
  height: 19px;
  padding: 0 4px;
  line-height: 20px;
  border-radius: 4px;
  font-weight: 600;
  font-size: var(--font-size-small);
  text-align: center;
  color: var(--color-white);
  background-color: ${({ $variant }) => {
    switch ($variant) {
      case 'primary':
        return 'var(--color-primary)';
      case 'error':
        return 'var(--color-error)';
      case 'warning':
        return 'var(--color-warning)';
      default:
        return 'var(--color-success)';
    }
  }};
`;

const StyledWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
`;

export { StatusLabel, StatusWrapper };
export default StatusLabel;
