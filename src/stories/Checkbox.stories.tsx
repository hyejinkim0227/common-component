import { useState, useRef } from 'react';
import Checkbox from '@/components/common/Checkbox/index';
import Button from '@/components/common/Button';
import Text from '@/components/common/Text';
import { isRequiredForm } from '@/utils/validator';

export default {
  id: 'common-checkbox',
  title: 'common/입력·선택/Checkbox',
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component: `
- 단일 체크박스 컴포넌트입니다. 
- 텍스트 라벨과 함께 선택/비선택/비활성화 상태를 표현합니다.
- top/bottom/before 텍스트와 에러 메시지를 포함할 수 있습니다.

\`\`\`
import Checkbox from '@/components/common/Checkbox/index';
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: '체크박스 오른쪽 텍스트',
    },
    checked: {
      control: 'boolean',
      description: '선택 여부',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },
    error: {
      control: 'text',
      description: '에러 메시지 또는 true',
    },
    top: {
      control: 'text',
      description: '체크박스 위 텍스트',
    },
    bottom: {
      control: 'text',
      description: '체크박스 아래 텍스트',
    },
    before: {
      control: 'text',
      description: '체크박스 왼쪽 텍스트',
    },
    onChange: {
      action: 'changed',
      description: '상태 변경 콜백 (boolean)',
      table: {
        type: { summary: '(checked: boolean) => void' },
      },
    },
  },
};

const Template = (args) => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = (newChecked) => {
    setChecked(newChecked);
  };
  return <Checkbox {...args} checked={checked} onChange={handleChange} />;
};

export const Default = Template.bind({});
Default.args = {
  label: 'Default',
  checked: false,
  disabled: false,
};

export const WithErrorMessage = Template.bind({});
WithErrorMessage.args = {
  label: '처리방침에 동의합니다.',
  error: '동의가 필요한 항목입니다',
};

export const Selected = Template.bind({});
Selected.args = {
  label: 'Selected',
  checked: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Disabled',
  disabled: true,
};

export const WithAllAddons = Template.bind({});
WithAllAddons.args = {
  top: '약관 동의',
  label: '이용약관에 동의합니다.',
  bottom: '모든 항목을 확인하고 체크해주세요.',
  before: '*',
};

export const RequiredField = () => {
  const checkRef = useRef();

  const handleSubmit = () => {
    const isRequired = isRequiredForm([checkRef], '제발 동의 해주세요!');
    if (isRequired) {
      alert('submit');
    }
  };

  return (
    <div>
      <Checkbox
        ref={checkRef}
        top={<Text type='subTitle'>개인정보 동의</Text>}
        label='약관에 동의합니다.'
        bottom='동의를 하셔야 다음 단계로 진행이 됩니다.'
        style={{ marginTop: '10px' }}
      />
      <div style={{ marginTop: '30px' }}>
        <Button onClick={handleSubmit}>Submit</Button>
      </div>
    </div>
  );
};
