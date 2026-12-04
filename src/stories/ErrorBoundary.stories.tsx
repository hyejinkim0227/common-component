import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import Button from '@/components/common/Button';
import ErrorBoundary from '@/components/common/ErrorBoundary';

const meta = {
  id: 'common-errorboundary',
  title: 'common/상태·정보/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    docs: {
      description: {
        component:
          '하위 컴포넌트 렌더링 오류를 격리하고 대체 UI를 표시합니다. API 오류 상태는 QueryState에서 처리합니다.',
      },
    },
  },
  argTypes: {
    children: { control: false },
    fallback: { control: false },
    onError: { control: false },
    onReset: { control: false },
  },
} satisfies Meta<typeof ErrorBoundary>;

export default meta;
type Story = StoryObj<typeof meta>;

function BrokenContent() {
  throw new Error('테스트용 렌더링 오류');
}

function RetryExample() {
  const [shouldError, setShouldError] = useState(true);

  return (
    <ErrorBoundary onReset={() => setShouldError(false)}>
      {shouldError ? (
        <BrokenContent />
      ) : (
        <p role='status'>화면을 정상적으로 표시했습니다.</p>
      )}
    </ErrorBoundary>
  );
}

export const ErrorWithRetry: Story = {
  name: '기본 오류 안내와 다시 시도',
  render: () => <RetryExample />,
};

function CustomFallbackExample() {
  const [shouldError, setShouldError] = useState(true);

  return (
    <ErrorBoundary
      onReset={() => setShouldError(false)}
      fallback={(error, reset) => (
        <div role='alert'>
          <p>요청한 화면을 표시하지 못했습니다.</p>
          <small>{error.message}</small>
          <Button type='primaryLine' onClick={reset}>
            다시 시도
          </Button>
        </div>
      )}
    >
      {shouldError ? (
        <BrokenContent />
      ) : (
        <p role='status'>사용자 정의 오류 화면에서 복구했습니다.</p>
      )}
    </ErrorBoundary>
  );
}

export const CustomFallback: Story = {
  name: '사용자 정의 오류 화면',
  render: () => <CustomFallbackExample />,
};
