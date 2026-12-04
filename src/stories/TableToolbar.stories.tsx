import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import TableToolbar from '@/components/common/TableToolbar';

const meta = {
  id: 'common-tabletoolbar',
  title: 'common/목록·테이블/TableToolbar',
  component: TableToolbar,
  args: {
    totalCount: 1250,
    selectedCount: 3,
    onDownload: action('엑셀 다운로드'),
    onAdd: action('등록'),
  },
} satisfies Meta<typeof TableToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const EmptyList: Story = {
  args: { totalCount: 0, selectedCount: 0, downloadDisabled: true },
};
