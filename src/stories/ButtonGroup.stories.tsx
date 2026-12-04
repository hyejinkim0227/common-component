import { useState } from 'react';
import ButtonGroup from '@/components/common/ButtonGroup';

export default {
  id: 'common-buttongroup',
  title: 'common/버튼·조작/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    docs: {
      description: {
        component: `
- 버튼 그룹 컴포넌트입니다.
- \`selectedItem\`과 \`onChange\` 조합으로 상태를 제어합니다.
- 각 버튼 항목은 \`{ value, label }\` 형태이며, value는 string 또는 number, label은 string 또는 ReactNode를 지원합니다.
- \`items\`가 없을 경우 렌더링되지 않습니다.
- \`id\` 속성이 전달되면 내부적으로 각 버튼에 \`id-{index}\` 형식으로 적용됩니다.
      

\`\`\`
import ButtonGroup from '@/components/common/ButtonGroup';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: {
      control: 'object',
      description: '버튼 목록 (각 항목은 { value, label } 객체)',
      table: {
        type: {
          summary:
            'Array<{ value: string | number, label: string | ReactNode }>',
        },
        defaultValue: { summary: '[]' },
      },
    },
    selectedItem: {
      control: 'text',
      description: '선택된 버튼의 value',
      table: {
        type: { summary: 'string | number' },
        defaultValue: { summary: "''" },
      },
    },
    onChange: {
      action: 'changed',
      description: '선택된 버튼의 value를 반환하는 콜백',
      table: {
        type: { summary: '(value: string | number) => void' },
      },
    },
    disabled: {
      control: 'boolean',
      description: '모든 버튼을 비활성화할지 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    id: {
      control: 'text',
      description: '각 버튼에 id prefix로 적용 (예: mygroup-0, mygroup-1)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '-' },
      },
    },
  },
};

const Template = (args) => <ButtonGroup {...args} />;

export const Default = Template.bind({});
Default.args = {
  items: [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ],
  selectedItem: 'option1',
};

export const WithIcons = Template.bind({});
WithIcons.args = {
  items: [
    { value: 'bold', label: <span>🅱️</span> },
    { value: 'italic', label: <span>𝐼</span> },
    { value: 'underline', label: <span>🅄</span> },
  ],
  selectedItem: 'bold',
};

export const NoSelection = Template.bind({});
NoSelection.args = {
  items: [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ],
  selectedItem: '',
};

export const Disabled = Template.bind({});
Disabled.args = {
  items: [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ],
  selectedItem: 'option2',
  disabled: true,
};

export const CustomText = Template.bind({});
CustomText.args = {
  items: [
    { value: 'yes', label: '네, 동의합니다' },
    { value: 'no', label: '아니오, 동의하지 않습니다' },
  ],
  selectedItem: 'yes',
};

// Interactive story with state management to demonstrate onChange behavior
export const Interactive = () => {
  const [selectedValue, setSelectedValue] = useState('option1');

  const items = [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ];

  const handleChange = (value) => {
    setSelectedValue(value);
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <strong>현재 선택된 값:</strong> {selectedValue}
      </div>
      <ButtonGroup
        items={items}
        selectedItem={selectedValue}
        onChange={handleChange}
      />
    </div>
  );
};
