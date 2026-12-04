import type { Meta, StoryObj } from '@storybook/react';
import ChartPreview from '@/components/charts/ChartPreview';
import WeeklyBarChart from '@/components/charts/WeeklyBarChart';

const meta = {
  id: 'chart-weeklybarchart',
  title: '차트/ChartWeeklyBar',
  component: WeeklyBarChart,
  args: {
    values: [14, 23, 18, 38, 25, 33, 42],
    labels: [
      '월요일',
      '화요일',
      '수요일',
      '목요일',
      '금요일',
      '토요일',
      '일요일',
    ],
    yMax: 50,
    yTicks: [0, 25, 50],
  },
  render: (args) => (
    <ChartPreview label='최근 7일 위험성평가'>
      <WeeklyBarChart {...args} />
    </ChartPreview>
  ),
} satisfies Meta<typeof WeeklyBarChart>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NoActivity: Story = {
  name: '기록 없음',
  args: { values: [0, 0, 0, 0, 0, 0, 0] },
};
