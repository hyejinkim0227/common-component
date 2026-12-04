import type { Meta, StoryObj } from '@storybook/react';
import ChartPreview from '@/components/charts/ChartPreview';
import HourlyBarLineChart from '@/components/charts/HourlyBarLineChart';

const data = [
  1, 2, 4, 8, 13, 15, 14, 17, 16, 12, 11, 13, 15, 14, 11, 9, 6, 5, 4, 2, 0,
];

const meta = {
  id: 'chart-hourlybarlinechart',
  title: '차트/ChartHourlyBarLine',
  component: HourlyBarLineChart,
  args: {
    today: data.map((value, index) => (index < 15 ? value : null)),
    yesterday: data.map((value, index) => Math.max(0, value - (index % 4))),
    yMax: 20,
    yTicks: [0, 10, 20],
    gridValues: [5, 10, 15, 20],
    barTone: 'blue',
    lineTone: 'red',
    unitLabel: '(단위: 백 명)',
    showLegend: true,
    layout: {
      height: 256,
      plotTop: 73,
      plotBottom: 228,
      vLineTop: 41,
      xLabelTop: 232,
      legendTop: 16,
      dashedGrid: true,
    },
  },
  render: (args) => (
    <ChartPreview label='시간대별 근로자 출역'>
      <HourlyBarLineChart {...args} />
    </ChartPreview>
  ),
} satisfies Meta<typeof HourlyBarLineChart>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const AnotherTone: Story = {
  name: '색상 변형',
  args: { barTone: 'green', lineTone: 'blue' },
};
