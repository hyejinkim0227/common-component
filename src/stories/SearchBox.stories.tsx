import SearchBox, {
  FilterGroup,
} from '@/components/layout/navigation/SearchBox';
import TypeInput from '@/components/common/TypeInput';
import CustomSelect from '@/components/common/CustomSelect';
import CustomDatePicker from '@/components/common/CustomDatePicker';
import { RadioGroup, Radio } from '@/components/common/Radio';
import Text from '@/components/common/Text';

export default {
  title: 'layout/SearchBox',
  component: SearchBox,
  parameters: {
    docs: {
      description: {
        //컴포넌트 설명
        component: `<ul>
          <li>검색 폼 컴포넌트</li>
        </ul>        
       import SearchBox, { FilterGroup } from "@/components/layout/SearchBox";`,
      },
    },
  },
};

export const 기본값 = () => {
  return (
    <SearchBox
      filter={
        <>
          <FilterGroup label='검색어'>
            <CustomSelect size='small' placeholder='선택하세요' />
            <TypeInput placeholder='검색어를 입력해 주세요' type='search' />
          </FilterGroup>
          <FilterGroup label='검색조건'>
            <CustomSelect size='small' placeholder='사용자 권한 선택' />
            <Text>사용 여부</Text>
            <RadioGroup selectedValue={true}>
              <Radio value={true}>Y</Radio>
              <Radio value={false}>N</Radio>
            </RadioGroup>
          </FilterGroup>
        </>
      }
      detailFilter={
        <FilterGroup span={2} label='기간'>
          <CustomDatePicker type='multiButtons' />
        </FilterGroup>
      }
    />
  );
};
