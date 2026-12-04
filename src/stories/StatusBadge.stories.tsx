import type { Meta, StoryObj } from '@storybook/react';
import StatusBadge from '@/components/common/StatusBadge';
import Flex from '@/components/layout/containers/Flex';

const meta = {
  id: 'common-statusbadge',
  title: 'common/상태·정보/StatusBadge',
  component: StatusBadge,
  args: { variant: 'approve', children: '승인' },
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const States: Story = {
  name: '승인·반려·등록·요청취소',
  render: () => (
    <Flex gap='8px' wrap='wrap'>
      <StatusBadge variant='approve'>승인</StatusBadge>
      <StatusBadge variant='reject'>반려</StatusBadge>
      <StatusBadge variant='register'>등록</StatusBadge>
      <StatusBadge variant='cancel'>요청취소</StatusBadge>
    </Flex>
  ),
};
