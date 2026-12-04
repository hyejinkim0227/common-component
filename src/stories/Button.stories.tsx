import Button from '@/components/common/Button';
import { useState } from 'react';

export default {
  id: 'common-button',
  title: 'common/버튼·조작/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
- 버튼 유형(type), 크기(size), 아이콘 삽입(before/after), 전체 너비 지원 등 다양한 커스터마이징을 지원합니다.

\`\`\`
  import Button from '@/components/common/Button';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['default', 'primary', 'primaryLine', 'secondary'],
      description: '버튼의 스타일 유형입니다.',
      defaultValue: 'default',
      table: {
        type: {
          summary: `'default' | 'primary' | 'primaryLine' | 'secondary'`,
        },
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['xsmall', 'small', 'medium', 'large'],
      description: '버튼의 크기를 지정합니다.',
      defaultValue: 'medium',
      table: {
        type: { summary: `'xsmall' | 'small' | 'medium' | 'large'` },
        defaultValue: { summary: 'medium' },
      },
    },
    fullWidth: {
      control: 'boolean',
      description: '버튼이 부모 요소의 전체 너비를 차지할지 여부를 설정합니다.',
      defaultValue: false,
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: 'boolean',
      description: '버튼을 비활성화할지 여부입니다.',
      defaultValue: false,
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onClick: {
      action: 'clicked',
      description: '버튼 클릭 시 실행되는 콜백 함수입니다.',
      table: {
        type: { summary: '() => void' },
      },
    },
    before: {
      control: false,
      description: '버튼 텍스트 앞에 표시될 React 노드입니다 (예: 아이콘).',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    after: {
      control: false,
      description: '버튼 텍스트 뒤에 표시될 React 노드입니다 (예: 아이콘).',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    children: {
      control: 'text',
      description: '버튼 내부에 렌더링될 텍스트 또는 노드입니다.',
      defaultValue: '버튼',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

const Template = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: '기본 버튼',
};
Default.parameters = {
  docs: {
    description: {
      story: '기본 스타일과 크기의 버튼입니다.',
    },
  },
};

export const Primary = Template.bind({});
Primary.args = {
  type: 'primary',
  children: '주요 버튼',
};

export const Secondary = Template.bind({});
Secondary.args = {
  type: 'secondary',
  children: '보조 버튼',
};

export const Sizes = () => (
  <div style={{ display: 'flex', gap: '1rem' }}>
    <Button size='chip'>chip</Button>
    <Button size='xsmall'>xsmall</Button>
    <Button size='small'>small</Button>
    <Button size='medium'>medium</Button>
    <Button size='large'>large</Button>
  </div>
);

export const FullWidth = Template.bind({});
FullWidth.args = {
  children: '전체 너비 버튼',
  fullWidth: true,
};

export const WithIcons = () => (
  <div style={{ display: 'flex', gap: '1rem' }}>
    <Button before={<span style={{ marginRight: '0.5rem' }}>🔍</span>}>
      앞쪽 아이콘
    </Button>
    <Button after={<span style={{ marginLeft: '0.5rem' }}>→</span>}>
      뒤쪽 아이콘
    </Button>
    <Button
      before={<span style={{ marginRight: '0.5rem' }}>📝</span>}
      after={<span style={{ marginLeft: '0.5rem' }}>↗️</span>}
    >
      양쪽 아이콘
    </Button>
  </div>
);

export const Disabled = Template.bind({});
Disabled.args = {
  children: '비활성화 버튼',
  disabled: true,
};

export const Variants = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button type='default'>기본</Button>
      <Button type='primary'>주요</Button>
      <Button type='primaryLine'>라인</Button>
      <Button type='secondary'>보조</Button>
    </div>
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button type='default' disabled>
        기본
      </Button>
      <Button type='primary' disabled>
        주요
      </Button>
      <Button type='primaryLine' disabled>
        라인
      </Button>
      <Button type='secondary' disabled>
        보조
      </Button>
    </div>
  </div>
);

export const XSmallVariants = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <span style={{ fontSize: '14px', width: '60px' }}>Normal</span>
      <Button size='xsmall' type='default'>
        기본
      </Button>
      <Button size='xsmall' type='primary'>
        주요
      </Button>
    </div>
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <span style={{ fontSize: '14px', width: '60px' }}>Disabled</span>
      <Button size='xsmall' type='default' disabled>
        기본
      </Button>
      <Button size='xsmall' type='primary' disabled>
        주요
      </Button>
    </div>
  </div>
);

export const Interactive = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <div style={{ marginBottom: '1rem' }}>클릭 횟수: {count}</div>
      <Button type='primary' onClick={() => setCount(count + 1)}>
        클릭
      </Button>
    </>
  );
};

Interactive.parameters = {
  docs: {
    description: {
      story: '포인터를 올려 호버 상태를, 누르고 있는 동안 활성 상태를 확인하세요. Tab 키로 포커스하고 Enter 또는 Space로 실행할 수 있습니다.',
    },
  },
};
