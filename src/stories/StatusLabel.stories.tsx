import StatusLabel, { StatusWrapper } from '@/components/common/StatusLabel';

export default {
  id: 'common-statuslabel',
  title: 'common/상태·정보/StatusLabel',
  component: StatusLabel,
  parameters: {
    docs: {
      description: {
        component: `
- 상태를 시각적으로 표시하는 배지 컴포넌트입니다.
- \`variant\`로 상태 유형을 지정합니다.

\`\`\`
import StatusLabel, { StatusWrapper } from '@/components/common/StatusLabel';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'success', 'warning', 'error'],
      description: '상태 유형입니다.',
      table: {
        type: { summary: `'primary' | 'success' | 'warning' | 'error'` },
      },
    },
    children: {
      control: 'text',
      description: '배지에 표시될 텍스트입니다.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

const Template = (args) => <StatusLabel {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  variant: 'primary',
  children: '기본',
};

export const Success = Template.bind({});
Success.args = {
  variant: 'success',
  children: '정상',
};

export const Warning = Template.bind({});
Warning.args = {
  variant: 'warning',
  children: '주의',
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  variant: 'error',
  children: '위험',
};

export const AllVariants = () => (
  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
    <StatusLabel variant='primary'>기본</StatusLabel>
    <StatusLabel variant='success'>정상</StatusLabel>
    <StatusLabel variant='warning'>주의</StatusLabel>
    <StatusLabel variant='error'>위험</StatusLabel>
  </div>
);
AllVariants.parameters = {
  docs: {
    description: {
      story: '모든 variant를 한눈에 확인할 수 있습니다.',
    },
  },
};

export const WithWrapper = () => (
  <StatusWrapper>
    <StatusLabel variant='success'>정상</StatusLabel>
  </StatusWrapper>
);
WithWrapper.parameters = {
  docs: {
    description: {
      story: 'StatusWrapper와 함께 사용하는 예시입니다.',
    },
  },
};
