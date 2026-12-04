import type { Meta, StoryObj } from '@storybook/react';
import ChartPreview from '@/components/charts/ChartPreview';
import SensorTrendChart from '@/components/charts/SensorTrendChart';

const meta = {
  id: 'chart-sensortrendchart',
  title: '차트/ChartSensorTrend',
  component: SensorTrendChart,
  args: {
    width: 386,
    height: 190,
    margin: [12, 16, 24, 32],
    series: [
      { data: [2, 3, 5, 4, 8, 7, 9, 11, 9, 13, 14, 12], level: 'normal' },
    ],
    ticks: [
      { value: 0 },
      { value: 10, tone: 'normal' },
      { value: 20, tone: 'caution' },
      { value: 30, tone: 'warning' },
    ],
    xLabels: ['09:00', '09:30', '10:00'],
    showYLabels: true,
    endDot: true,
  },
  render: (args) => (
    <ChartPreview label='센서 측정값 추이'>
      <SensorTrendChart {...args} />
    </ChartPreview>
  ),
} satisfies Meta<typeof SensorTrendChart>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Area: Story = { name: '영역 차트' };
export const Line: Story = { name: '꺾은선 차트', args: { lineOnly: true } };
export const Warning: Story = {
  name: '경고 상태',
  args: {
    series: [
      {
        data: [8, 9, 13, 11, null, 17, 18, 22, 21, 25, 24, 28],
        level: 'warning',
      },
    ],
  },
};
