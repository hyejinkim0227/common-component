import { useState } from 'react';
import Switch from '@/components/common/Switch';

export default {
  id: 'common-switch',
  title: 'common/입력·선택/Switch',
  component: Switch,
  parameters: {
    docs: {
      description: {
        component: `
  - 토글 스위치 컴포넌트입니다.
  - 활성화/비활성화 상태를 시각적으로 표현하고, 클릭 시 상태 변경 이벤트를 제공합니다.

\`\`\`
import Switch from '@/components/common/Switch';
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    selected: {
      control: 'boolean',
      description: '스위치 초기 활성화 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
    },
    disabled: {
      control: 'boolean',
      description: '스위치 비활성화 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
    },
    onChange: {
      action: 'changed',
      description: '토글 상태 변경 시 호출되는 콜백 함수',
      table: {
        type: { summary: '() => void' },
      },
    },
  },
};

const Template = (args) => <Switch {...args} />;

export const Default = Template.bind({});
Default.args = {
  selected: false,
  disabled: false,
};

export const Selected = Template.bind({});
Selected.args = {
  selected: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  selected: false,
  disabled: true,
};

export const InteractiveExample = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
      <h4>Interactive Example</h4>
      <Switch selected={isOn} onChange={() => setIsOn((prev) => !prev)} />
      <p>현재 상태: {isOn ? 'On' : 'Off'}</p>
    </div>
  );
};
