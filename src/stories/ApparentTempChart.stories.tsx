import type { Meta, StoryObj } from '@storybook/react';
import ChartPreview from '@/components/charts/ChartPreview';
import ApparentTempChart from '@/components/charts/ApparentTempChart';

const meta = {
  id: 'chart-apparenttempchart',
  title: '차트/ChartApparentTemp',
  component: ApparentTempChart,
  args: {
    trend: {
      time: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00'],
      feelsLike: [28.1, 29.0, 30.2, 31.5, 32.2, 33.6, 34.2],
      temperature: [27.8, 28.4, 29.2, 30, 31.1, 32, 33.5],
    },
    thresholds: { warn: 31, alrt: 33, risk: 35, season: 'SUMMER' },
  },
  render: (args) => (
    <ChartPreview label='체감온도와 주의·경고·위험 기준선' dashboard={false}>
      <div style={{ width: 'min(640px, calc(100vw - 72px))', height: 280 }}>
        <ApparentTempChart {...args} />
      </div>
    </ChartPreview>
  ),
} satisfies Meta<typeof ApparentTempChart>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MissingMeasurement: Story = {
  name: '측정 누락',
  args: {
    trend: {
      ...meta.args.trend,
      feelsLike: [28.1, 29, null, 31.5, 32.2, null, 34.2],
    },
  },
};
