/**
 * 리스트에서 내용이 없을때 보여지는 텍스트
 *
 * @param {string} [placeholder = 데이터가 없습니다."] - The message to display
 */

import Text from '@/components/common/Text';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';

import { StyledNoContent } from './NoContent.styles';

type NoContentProps = AuthOptionalProps & {
  placeholder?: string;
  align?: string;
};

const NoContent = ({
  placeholder = '데이터가 없습니다.',
  align,
  auth,
  fallback = null,
}: NoContentProps) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  return (
    <StyledNoContent $align={align}>
      <Text>{placeholder}</Text>
    </StyledNoContent>
  );
};
export default NoContent;
