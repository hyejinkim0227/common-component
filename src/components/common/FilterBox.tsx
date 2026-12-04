import Button from '@/components/common/Button';
import styled from 'styled-components';
import Flex from '@/components/layout/containers/Flex';

export const FilterGroup = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const FilterBox = ({
  children,
  onReset,
  onSearch,
  resetLabel = '초기화',
  searchLabel = '검색',
  ...props
}) => {
  return (
    <FilterBoxWrap {...props}>
      <ContentWrap>{children}</ContentWrap>

      <Flex justify='center' gap='8px'>
        {onReset && (
          <Button onClick={onReset} type='default'>
            {resetLabel}
          </Button>
        )}
        {onSearch && (
          <Button onClick={onSearch} type='primary'>
            {searchLabel}
          </Button>
        )}
      </Flex>
    </FilterBoxWrap>
  );
};

export default FilterBox;

const FilterBoxWrap = styled(Flex)`
  width: 100%;
  padding: 24px;
  border-top: 1px solid var(--color-gray-800);
  border-bottom: 1px solid var(--color-gray-800);
  background: var(--color-gray-100);
  flex-direction: column;
  gap: 16px;
`;

const ContentWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
