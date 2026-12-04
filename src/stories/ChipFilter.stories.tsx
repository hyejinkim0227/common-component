import { useState } from 'react';
import ChipFilter from '@/components/common/ChipFilter';

export default {
  id: 'common-chipfilter',
  title: 'common/탐색·필터/ChipFilter',
  component: ChipFilter,
  parameters: {
    docs: {
      description: {
        component: `
- Chip 형태의 필터 선택 컴포넌트입니다. 
- 리스트 형태의 옵션을 버튼으로 나열하고, 선택된 항목을 강조 표시합니다.
- 첫 번째 버튼은 '전체'로 고정되며, index 0입니다.

\`\`\`
import ChipFilter from '@/components/common/ChipFilter';
\`\`\`

`,
      },
    },
  },
  argTypes: {
    list: {
      control: 'object',
      description: '선택 가능한 항목 배열 (label, value 포함)',
      table: {
        type: { summary: 'Array<{ label: string, value: string }>' },
      },
    },
    onSelect: {
      action: 'selected',
      description: '선택 항목 클릭 시 호출되는 콜백 함수',
      table: {
        type: { summary: '(item) => void' },
      },
    },
  },
};

const sampleList = [
  { label: '카테고리1', value: '001' },
  { label: '카테고리2', value: '002' },
  { label: '카테고리3', value: '003' },
  { label: '카테고리4', value: '004' },
  { label: '카테고리5', value: '005' },
];

const Template = (args) => <ChipFilter {...args} />;

export const Default = Template.bind({});
Default.args = {
  list: sampleList,
};

export const InteractiveExample = () => {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <ChipFilter list={sampleList} onSelect={setSelected} />
      <div style={{ marginTop: '12px' }}>
        선택된 값: <b>{selected ? selected.label : '전체'}</b>
      </div>
    </div>
  );
};
