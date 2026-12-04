import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import QueryState from '@/components/common/QueryState';

const meta = {
  id: 'common-querystate',
  title: 'common/상태·정보/QueryState',
  component: QueryState,
  args: { status: 'empty' },
} satisfies Meta<typeof QueryState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = { args: { status: 'loading' } };
export const Empty: Story = {};
export const NoResults: Story = { args: { status: 'no-results' } };

function RetryExample() {
  const [failed, setFailed] = useState(true);
  return (
    <QueryState
      status={failed ? 'error' : 'success'}
      onRetry={() => setFailed(false)}
    >
      <p role='status'>목록을 불러왔습니다.</p>
    </QueryState>
  );
}

export const ErrorWithRetry: Story = {
  args: { status: 'error' },
  render: () => <RetryExample />,
};

export const Success: Story = {
  args: { status: 'success', children: <p>목록을 불러왔습니다.</p> },
};
