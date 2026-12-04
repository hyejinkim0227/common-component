import { ButtonHTMLAttributes } from 'react';
import styled from 'styled-components';

import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  AuthOptionalProps & {
    children: React.ReactNode;
    height?: string;
  };

export const IconButton = ({
  onClick,
  children,
  auth,
  fallback = null,
  disabled,
  height,
  ...props
}: IconButtonProps) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    onClick?.(e);
  };

  return (
    <StyledButton
      type='button'
      onClick={handleClick}
      disabled={disabled}
      $height={height}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default IconButton;

const StyledButton = styled.button<{ $height?: string }>`
  color: var(--color-gray-800);
  border-radius: 4px;
  height: ${({ $height }) => $height || 'auto'};
  &:hover {
    color: var(--color-primary);
    background-color: var(--color-primary-light);
  }
  &.active {
    color: var(--color-primary);
    background-color: var(--color-primary-light);
  }
`;
