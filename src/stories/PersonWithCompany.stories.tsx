import type { Meta, StoryObj } from '@storybook/react';
import PersonWithCompany from '@/components/common/PersonWithCompany';

const meta = {
  id: 'common-personwithcompany',
  title: 'common/목록·테이블/PersonWithCompany',
  component: PersonWithCompany,
  args: { name: '샘플 근로자', company: '하동건설' },
} satisfies Meta<typeof PersonWithCompany>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NameOnly: Story = { name: '이름만 표시', args: { company: '' } };
export const Empty: Story = { name: '이름 없음', args: { name: '' } };
