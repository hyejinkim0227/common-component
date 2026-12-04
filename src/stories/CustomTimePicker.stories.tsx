import CustomTimePicker from '@/components/common/CustomTimePicker';

export default {
  id: 'common-customtimepicker',
  title: 'common/입력·선택/CustomTimePicker',
  component: CustomTimePicker,
  parameters: {
    docs: {
      description: {
        component: `
- 시간(Time)을 선택하는 커스텀 컴포넌트입니다.\n- 단일 시간 선택 또는 시작/종료 시간을 지정하는 범위 선택 모드를 지원합니다.\n- top, bottom, error props를 통해 상단 안내문, 하단 메시지, 에러 메시지를 출력할 수 있습니다.

\`\`\`
import CustomTimePicker from '@/components/common/CustomTimePicker';
\`\`\`

`,
      },
    },
  },
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'range'],
      description: '시간 선택 타입',
      table: {
        type: { summary: 'single | range' },
        defaultValue: { summary: 'single' },
      },
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
    },
    error: {
      control: 'text',
      description: '에러 메시지 (문자열 또는 true)',
      table: {
        type: { summary: 'boolean | string' },
      },
    },
    top: {
      control: 'text',
      description: '컴포넌트 위 안내 문구',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    bottom: {
      control: 'text',
      description: '컴포넌트 아래 안내 문구',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

const Template = (args) => <CustomTimePicker {...args} />;

export const SingleTime = Template.bind({});
SingleTime.args = {
  type: 'single',
};

export const TimeRange = Template.bind({});
TimeRange.args = {
  type: 'range',
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  type: 'single',
  error: '시간을 입력해주세요.',
};

export const WithTopAndBottom = Template.bind({});
WithTopAndBottom.args = {
  type: 'single',
  top: '시작 시간을 입력해주세요.',
  bottom: '오전/오후 구분 없이 24시간 형식입니다.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  type: 'range',
  disabled: true,
};
