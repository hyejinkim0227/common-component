import React from 'react';
import Toast, { notify } from '@/components/common/Toast';
import Button from '@/components/common/Button';

export default {
  id: 'common-toast',
  title: 'common/팝업·알림/Toast',
  component: Toast,
  parameters: {
    docs: {
      description: {
        component: `
- 다양한 타입(success, error, warning)의 알림 메시지를 표시하는 Toast 컴포넌트입니다.
- notify(type, message)를 호출하여 토스트 메시지를 띄울 수 있으며, 내부에 IconToast 아이콘이 포함됩니다.

\`\`\`
import Toast, { notify } from '@/components/common/Toast';
\`\`\`

        `,
      },
    },
  },
};

export const Default = () => (
  <>
    <Toast />
    <div
      style={{
        display: 'flex',
        gap: '12px',
        flexDirection: 'column',
        maxWidth: '200px',
      }}
    >
      <Button
        type='primary'
        onClick={() => notify('success', '저장되었습니다.')}
      >
        Success Toast
      </Button>
      <Button
        type='default'
        onClick={() => notify('error', '오류가 발생했습니다.')}
      >
        Error Toast
      </Button>
      <Button
        type='warning'
        onClick={() => notify('warning', '입력값을 확인해주세요.')}
      >
        Warning Toast
      </Button>
    </div>
  </>
);
