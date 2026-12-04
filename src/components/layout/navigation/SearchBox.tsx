/**
 * onReset,
 * onSubmit, filter = null, detailFilter = null
 */

import Button from '@/components/common/Button';
import Text from '@/components/common/Text';
import IconArrow from '@/components/icons/arrows';
import { ReactNode, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

export const SearchBox = ({
  onReset,
  onSubmit,
  filter = null,
  detailFilter = null,
}: {
  onReset?: () => void;
  onSubmit?: () => void;
  filter?: ReactNode;
  detailFilter?: ReactNode;
}) => {
  const filterRef = useRef<HTMLDivElement>(null); //숨김 필터
  const [filterHeight, setFilterHeight] = useState(0); // 숨김 필터의 높이
  const [isDetailVisible, setDetailVisible] = useState(false); //숨김 여부

  const toggleDetailVisibility = () => {
    setDetailVisible((prev) => !prev);
  };
  const handleSubmit = () => {
    onSubmit?.();
  };

  const handleReset = () => {
    onReset?.();
  };

  useEffect(() => {
    const filterHeight = filterRef.current?.scrollHeight || 0;
    setFilterHeight(filterHeight);
  }, [detailFilter]);
  return (
    <SearchBoxWrap>
      <FilterWrap>{filter}</FilterWrap>
      {detailFilter && (
        <DetailFilter
          ref={filterRef}
          $height={filterHeight}
          className={isDetailVisible ? 'is-expand' : ''}
        >
          {detailFilter}
        </DetailFilter>
      )}

      <ButtonWrap>
        {detailFilter && <div></div>}
        <div>
          {onReset && (
            // 이벤트 감지를 위한 'search-reset-btn' ID 정의
            <Button id='search-reset-btn' onClick={handleReset}>
              초기화
            </Button>
          )}
          {onSubmit && (
            <Button onClick={() => handleSubmit()} type='primary'>
              검색
            </Button>
          )}
        </div>
        {detailFilter && (
          <div>
            <Detail_Search
              onClick={toggleDetailVisibility}
              className={isDetailVisible ? 'active' : ''}
            >
              <Text>상세검색</Text>
              <IconArrow
                type='down'
                width='16px'
                height='16px'
                className='arrow'
              />
            </Detail_Search>
          </div>
        )}
      </ButtonWrap>
    </SearchBoxWrap>
  );
};

export default SearchBox;

export const FilterGroup = ({
  label,
  children,
  span,
}: {
  label?: string;
  children: React.ReactNode;
  span?: number;
}) => {
  return (
    <Filter_Group $span={span}>
      {/* <Filter_tit weight='600'>{label}</Filter_tit> */}
      {label && <Filter_tit weight='600'>{label}</Filter_tit>}
      <Filter_type>{children}</Filter_type>
    </Filter_Group>
  );
};

const SearchBoxWrap = styled.div`
  container: searchbox / inline-size;
  padding: 12px 24px 24px;
  border-radius: 10px;
  background: var(--color-white);
  box-shadow: var(--shadow-bg);
`;
const FilterWrap = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: auto;

  /* 두 필터 그룹이 나란히 들어가지 않는 너비에서는 한 줄에 하나씩 표시 */
  @container searchbox (max-width: 980px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Filter_Group = styled.div<{ $span?: number }>`
  grid-column: span ${({ $span = 1 }) => $span};
  display: flex;
  align-items: center;
  border-bottom: solid 1px var(--color-gray-300);
  min-height: 61px;

  @container searchbox (max-width: 980px) {
    grid-column: auto;
  }
`;

const Filter_tit = styled(Text)`
  flex: none;
  width: 104px;
  font-weight: 600;
  text-align: left;
`;
const Filter_type = styled.div`
  flex: 1;
  min-width: 0;
  padding: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  align-items: center;
`;
const ButtonWrap = styled.div`
  display: flex;
  align-items: center;
  padding-top: 16px;
  justify-content: space-between;

  > div {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: calc(100% - 70px);

    > Button {
      width: 70px;
    }
  }
`;

const Detail_Search = styled.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-left: auto;
  width: 82px;
  gap: 8px;
  font-weight: 600;
  white-space: nowrap;
  & .arrow {
    transition: transform 0.3s;
  }
  &.active .arrow {
    transform: rotate(180deg);
  }
`;
const DetailFilter = styled(FilterWrap)<{ $height?: number }>`
  height: auto;
  transition: max-height 0.3s;
  max-height: 0;
  overflow: hidden;
  &.is-expand {
    max-height: ${({ $height }) => `${$height}px`};
  }
`;
