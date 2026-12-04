import styled from 'styled-components';

import Text from '@/components/common/Text';
import ScrollBox from '@/components/layout/containers/ScrollBox';
import { useAuthority } from '@/hooks/useAuthority';

export default function List({
  items = [],
  onClickItem,
  selectedItem,
  itemKey = 'id', // 각 row를 구분할 고유 식별 필드명
  itemName,
  height = '100%',
  filter,
  showScroll = true, // 스크롤바 표시 여부
  auth,
  fallback = null,
}) {
  const { can } = useAuthority(auth);
  if (auth && !can) return fallback;

  // 클릭한 아이템 반환
  const handleClickItem = (item, index) => {
    onClickItem?.(item, index);
  };
  return (
    <StyledList style={{ height: height }}>
      {filter && <FilterBox>{filter}</FilterBox>}
      <ScrollBox height={filter ? '610px' : '720px'}>
        <InnerList>
          {items.length > 0 ? (
            items.map((item, idx) => (
              <li key={`${item[itemKey]}_${idx}`}>
                <ListItem
                  ellipsis={1}
                  title={itemName ? item[itemName] : item.name}
                  $isSelected={selectedItem[itemKey] === item[itemKey]}
                  onClick={() => handleClickItem(item, idx)}
                >
                  {itemName ? item[itemName] : item.name}
                </ListItem>
              </li>
            ))
          ) : (
            <li className='empty'>
              <Text>조회된 내용이 없습니다.</Text>
            </li>
          )}
        </InnerList>
      </ScrollBox>
    </StyledList>
  );
}
const StyledList = styled.div`
  border: 1px solid var(--color-gray-400);
  border-radius: 4px;
  padding: 24px 0;
`;
const FilterBox = styled.div`
  padding: 0 24px;
  margin-bottom: 24px;
`;
const InnerList = styled.ul`
  padding: 0 24px;
  & > li {
    margin-bottom: 12px;
  }
  & > li:last-of-type {
    margin-bottom: 0;
  }
  & > li.empty {
    margin: 0;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
  }
`;
const ListItem = styled(Text)`
  cursor: pointer;
  color: ${({ $isSelected }) =>
    $isSelected ? 'var(--color-main-600)' : 'inherit'};
  font-weight: ${({ $isSelected }) => ($isSelected ? '600' : 'inherit')};
`;
