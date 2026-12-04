import type { Meta, StoryObj } from '@storybook/react';
import DescriptionList from '@/components/common/DescriptionList';
import StatusLabel from '@/components/common/StatusLabel';

const meta = {
  id: 'common-descriptionlist',
  title: 'common/목록·테이블/DescriptionList',
  component: DescriptionList,
  args: {
    items: [
      { id: 'site', label: '사업장명', value: '서울 사업장' },
      {
        id: 'status',
        label: '상태',
        value: <StatusLabel variant='success'>운영 중</StatusLabel>,
      },
      {
        id: 'address',
        label: '주소',
        value: '서울특별시 중구 세종대로 110, 안전관리동 3층 종합상황실',
      },
      { id: 'memo', label: '비고' },
    ],
  },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SingleColumn: Story = {
  args: { columns: 1, emptyValue: '미입력' },
};
