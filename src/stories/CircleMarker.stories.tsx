import type { Meta, StoryObj } from '@storybook/react';
import CircleMarker from '@/components/common/CircleMarker';

const meta = {
  id: 'common-circlemarker',
  title: 'common/지도·마커/CircleMarker',
  component: CircleMarker,
  args: { color: '#1f82e6', size: 20, borderWidth: 2 },
  argTypes: { color: { control: 'color' }, borderColor: { control: 'color' } },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof CircleMarker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Warning: Story = { name: '주의 위치', args: { color: '#ff8b43' } };
