import styled from 'styled-components';

/**
 * 상태 배지 컴포넌트
 * @param {string} variant - 상태 유형 (승인, 반려, 등록, 요청취소 등)
 * @param {React.ReactNode} children - 배지에 표시될 내용
 * @param {object} props - 추가 props
 */
type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'approve' | 'reject' | 'register' | 'cancel';
};

const StatusBadge = ({ variant, children, ...props }: BadgeProps) => {
  return (
    <StyledBadge $variant={variant} {...props}>
      {children}
    </StyledBadge>
  );
};

/**
 * 상태 배지 래퍼 컴포넌트 - 배지와 텍스트를 나란히 배치
 * @param {React.ReactNode} children - 래퍼 내용 (StatusBadge + Text 등)
 * @param {object} props - 추가 props
 */
const StatusWrapper = ({ children, ...props }) => {
  return <StyledWrapper {...props}>{children}</StyledWrapper>;
};

const StyledBadge = styled.span<{ $variant?: BadgeProps['variant'] }>`
  display: inline-block;
  box-sizing: border-box;
  min-width: 36px;
  height: 20px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  font-size: var(--font-size-small);
  border: 1px solid;
  text-align: center;
  color: ${({ $variant }) => {
    switch ($variant) {
      case 'approve':
        return 'var(--color-primary)';
      case 'reject':
        return '#FF574E';
      default:
        return '#666';
    }
  }};
  border-color: ${({ $variant }) => {
    switch ($variant) {
      case 'approve':
        return 'var(--color-primary)';
      case 'reject':
        return '#FF574E';
      default:
        return '#666';
    }
  }};
`;

const StyledWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  //align-items: center;
`;

export { StatusBadge, StatusWrapper };
export default StatusBadge;
