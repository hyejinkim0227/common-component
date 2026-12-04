import styled from 'styled-components';

import NoContent from '@/components/common/NoContent';
import Text from '@/components/common/Text';
import IconCloseBtn from '@/components/icons/IconCloseBtn';
import Flex from '@/components/layout/containers/Flex';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';

export const RemoveChip = ({ data, onClick }) => {
  const label = data.label || data;
  return (
    <Flex>
      <Text>{label}</Text>
      <CloseBtn type='button' onClick={onClick} aria-label={`${label} 삭제`}>
        <IconCloseBtn />
      </CloseBtn>
    </Flex>
  );
};

const RemoveChipSet = ({
  items = [],
  onClickDelete,
  placeholder = '',
  auth,
  fallback = null,
  ...props
}: AuthOptionalProps & {
  items?: any[];
  onClickDelete?: (idx: number) => void;
  placeholder?: string;
  style?: React.CSSProperties;
}) => {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  return (
    <StyledChipSet
      gap='0 12px'
      lineBreak
      style={props.style}
      $hasItem={items.length > 0}
    >
      {(() => {
        if (items.length > 0)
          return (
            <>
              {items.map((item, _idx) => (
                <RemoveChip
                  key={`${item}_${_idx}`}
                  data={item}
                  onClick={() => onClickDelete(_idx)}
                />
              ))}
            </>
          );
        if (placeholder)
          return <NoContent placeholder={placeholder} align='left' />;
        return null;
      })()}
    </StyledChipSet>
  );
};

export default RemoveChipSet;

const CloseBtn = styled.button`
  line-height: 0;
`;

const StyledChipSet = styled(Flex)`
  margin-top: ${({ $hasItem }) => ($hasItem ? '8px' : null)};
`;
