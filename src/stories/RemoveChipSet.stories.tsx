import { useState } from 'react';
import RemoveChipSet from '@/components/common/RemoveChipSet';

export default {
  id: 'common-removechipset',
  title: 'common/탐색·필터/RemoveChipSet',
  component: RemoveChipSet,
  parameters: {
    docs: {
      description: {
        component: `
  - 선택된 항목을 나열하고 제거할 수 있는 Chip 컴포넌트 집합입니다.

\`\`\`
import RemoveChipSet from '@/components/common/RemoveChipSet';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: {
      description: '표시할 chip 데이터 배열입니다.',
      table: {
        type: { summary: 'Array<{ id: string, label: string }>' },
      },
    },
    itemKey: {
      description: '각 아이템의 고유 key로 사용할 필드명입니다.',
      defaultValue: 'id',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'id' },
      },
    },
    onClickDelete: {
      action: 'clicked',
      description: 'Chip의 제거 버튼을 눌렀을 때 호출되는 콜백입니다.',
      table: {
        type: { summary: '(id: string) => void' },
      },
    },
  },
};

const sampleData = [
  // { id: '1', label: '기획팀1' },
  // { id: '2', label: '기획팀2' },
  // { id: '3', label: '기획팀3' },
  'd',
  'dsdf',
  '111',
];

const Template = (args) => <RemoveChipSet {...args} />;

export const Default = Template.bind({});
Default.args = {
  items: sampleData,
};
export const 빈값 = Template.bind({});
빈값.args = {
  items: [],
  placeholder: '값이 없습니다',
};

export const Interactive = () => {
  const [chips, setChips] = useState(sampleData);

  const handleRemove = (idx) => {
    setChips((prev) => prev.filter((item, _idx) => _idx !== idx));
  };
  return <RemoveChipSet items={chips} onClickDelete={handleRemove} />;
};
