import { useAuthority } from '@/hooks/useAuthority';
import { AuthRule } from '@/types/auth';
import { ReactNode } from 'react';

type AuthorizedProps = {
  /** 권한 규칙(미지정 시 항상 렌더링) */
  auth?: AuthRule;
  /** true면 권한 없을 때 렌더링하지 않고, false면 비활성 상태로 노출 */
  hideIfUnauthorized?: boolean;
  /** 숨김 모드일 때 대체 노드 */
  fallback?: ReactNode;
  /** 비활성 모드일 때 aria-disabled 등 추가 속성 */
  disabledProps?: React.HTMLAttributes<HTMLElement>;
  children: ReactNode;
};

/**
 * 권한에 따라 children을 숨기거나 비활성화합니다.
 * - 기본값: 권한 없을 때 미렌더링
 * - hideIfUnauthorized=false인 경우 렌더는 하되 aria-disabled 등으로 비활성 처리
 *
 * 사용 예시:
 * <Authorized auth={{ anyOf: ['ROLE_ADMIN', 'BTN_WRITE'] }}>
 *   <Button>저장</Button>
 * </Authorized>
 */
const Authorized = ({
  auth,
  hideIfUnauthorized = true,
  fallback = null,
  children,
  disabledProps,
}: AuthorizedProps) => {
  const { can } = useAuthority(auth);

  if (can) return <>{children}</>;
  if (hideIfUnauthorized) return <>{fallback}</>;

  return (
    <span aria-disabled='true' {...disabledProps}>
      {children}
    </span>
  );
};

export default Authorized;
