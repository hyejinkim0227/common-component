import { useId, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import RoundChart from '@/components/common/RoundChart';

const meta = {
  id: 'chart-roundchart',
  title: '차트/ChartRound',
  component: RoundChart,
  args: { percent: 72, size: 150 },
  argTypes: {
    percent: { control: { type: 'range', min: 0, max: 100 } },
    color: { control: 'color', description: '진행 색상. 기본값은 메인 컬러(var(--color-primary))입니다.' },
  },
  render: (args) => (
    <RoundChart {...args}>
      <strong>{args.percent}%</strong>
    </RoundChart>
  ),
} satisfies Meta<typeof RoundChart>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Progress: Story = { name: '안전조치 진행률' };
export const Complete: Story = {
  name: '완료',
  args: { percent: 100, color: '#3abf59' },
};
export const Empty: Story = { name: '미시작', args: { percent: 0 } };

function AdjustableProgress() {
  const id = useId();
  const [percent, setPercent] = useState(72);
  return (
    <>
      <RoundChart percent={percent}>
        <strong>{percent}%</strong>
      </RoundChart>
      <label htmlFor={id}>진행률 조절 </label>
      <input
        id={id}
        type='range'
        min={0}
        max={100}
        value={percent}
        onChange={(event) => setPercent(event.currentTarget.valueAsNumber)}
      />
    </>
  );
}

export const Adjustable: Story = {
  name: '진행률 조절',
  render: () => <AdjustableProgress />,
};
