import {
  SpinnerContainer,
  Spinner,
  SpinnerWrap,
  LoadingLayer,
} from './Loading.styles';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';

type LoadingSpinnerProps = AuthOptionalProps & {
  label?: string;
};

const LoadingSpinner = ({
  label = '로딩 중',
  auth,
  fallback = null,
  ...props
}: LoadingSpinnerProps) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  return (
    <SpinnerContainer {...props} role='status' aria-live='polite'>
      <SpinnerWrap>
        <Spinner />
      </SpinnerWrap>
      <span
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {label}
      </span>
    </SpinnerContainer>
  );
};

export { LoadingLayer, LoadingSpinner };
