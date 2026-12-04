import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import SelectActionRow from '@/components/common/SelectActionRow';

const options = [
  { value: 'inspection', label: '안전 점검' },
  { value: 'education', label: '신규자 교육' },
  { value: 'equipment', label: '장비 확인' },
];

const meta = {
  id: 'common-selectactionrow',
  title: 'common/입력·선택/SelectActionRow',
  component: SelectActionRow,
  args: { options, value: ['inspection'] },
} satisfies Meta<typeof SelectActionRow>;
export default meta;

export const Interactive: StoryObj<typeof meta> = {
  name: '행 추가·삭제와 중복 선택 방지',
  render: (args) => {
    const [selection, setSelection] = useState(args.value ?? []);
    return (
      <div style={{ maxWidth: 460 }}>
        <SelectActionRow {...args} onChange={setSelection} />
        <p role='status'>선택 {selection.length}건</p>
      </div>
    );
  },
};
