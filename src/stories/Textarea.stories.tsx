import { useState, useRef } from 'react';
import Textarea from '@/components/common/Textarea/index';
import Button from '@/components/common/Button';
import { isRequiredForm, isValidForm } from '@/utils/validator';

export default {
  id: 'common-textarea',
  title: 'common/입력·선택/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component: `
- 다양한 포맷팅과 유효성 검사를 지원하는 입력 컴포넌트입니다.
- import { VALIDENUM, isRequiredForm, isValidForm } from '@/utils/validator';와 함께 하여 손쉽게 유효성 검사를 수행합니다.

\`\`\`
 import Textarea from '@/components/common/Textarea/index';
\`\`\`

`,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    error: {
      control: { type: 'text' },
      description: '오류 상태 표시 여부 또는 에러 메시지 (boolean 또는 string)',
      table: {
        type: { summary: 'boolean | string' },
        defaultValue: { summary: false },
      },
    },
    value: {
      control: 'text',
      description: '입력 필드의 초기 값',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    disabled: {
      control: 'boolean',
      description: '입력 필드 비활성화 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: false },
      },
    },
    placeholder: {
      control: 'text',
      description: '값이 없을 때 표시될 안내 텍스트',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    maxLength: {
      control: 'number',
      description: '입력 가능한 최대 글자 수 제한',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 'undefined' },
      },
    },
    size: {
      control: {
        type: 'select',
        options: ['small', 'medium', 'large', 'auto', 'custom'],
      },
      description:
        '컴포넌트의 크기 지정 (small:146px, medium:206px, large:428px, auto: flex 1, custom: 직접 입력)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'medium' },
      },
    },
    endAddon: {
      control: 'text',
      description: '입력창 우측에 추가할 요소 (예: 아이콘,텍스트,컴포넌트)',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    top: {
      control: 'text',
      description: '입력창 위에 표시할 추가 컨텐츠',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    bottom: {
      control: 'text',
      description: '입력창 아래에 표시할 추가 컨텐츠 (예: 안내 메시지나 설명)',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    before: {
      control: 'text',
      description: '입력창 앞쪽에 표시할 요소,텍스트',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    after: {
      control: 'text',
      description: '입력창 뒤쪽에 표시할 요소,텍스트',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    validator: {
      control: 'object',
      description: '유효성검사',
      table: {
        type: { summary: 'ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
};

const Template = (args) => <Textarea {...args} />;

export const Default = Template.bind({});
Default.args = {
  placeholder: '입력하세요',
};

export const WithError = Template.bind({});
WithError.args = {
  placeholder: '입력하세요',
  error: true,
};

export const WithErrorMessage = Template.bind({});
WithErrorMessage.args = {
  placeholder: '입력하세요',
  error: '에러가 발생했습니다. 다시 시도해주세요.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  placeholder: '입력하세요',
  disabled: true,
};

export const SmallSize = Template.bind({});
SmallSize.args = {
  placeholder: '작은 사이즈',
  size: 'small',
};
export const MediumSize = Template.bind({});
MediumSize.args = {
  placeholder: '중간 사이즈',
  size: 'medium',
};
export const LargeSize = Template.bind({});
LargeSize.args = {
  placeholder: '큰 사이즈',
  size: 'large',
};

export const CustomSize = Template.bind({});
CustomSize.args = {
  placeholder: '커스텀 사이즈 (300px)',
  size: '300px',
};

export const WithTopBottom = Template.bind({});
WithTopBottom.args = {
  placeholder: '입력하세요',
  top: '입력창 위의 텍스트',
  bottom: '입력창 아래의 설명 텍스트',
};

export const WithBeforeAfter = Template.bind({});
WithBeforeAfter.args = {
  placeholder: '입력하세요',
  before: '📋',
  after: '❓',
};

export const InteractiveExample = () => {
  const [change, setChange] = useState('');
  const [blur, setBlur] = useState('');
  const refForm = useRef(null);
  const refInput1 = useRef(null);
  const handleSubmit = () => {
    const isRequired = isRequiredForm([refInput1]);
    if (!isRequired) return;

    const isValid = isValidForm(refForm);
    if (isValid) {
      alert('성공');
    }
  };
  return (
    <form
      ref={refForm}
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <h3>인터랙티브 예시</h3>
      <Textarea
        placeholder='입력하세요'
        onChange={setChange}
        onBlur={setBlur}
        style={{ marginBottom: '20px' }}
      />
      <div>
        실시간 입력 상태 변경 (onChange):
        <pre style={{ color: 'red' }}>{change}</pre>
      </div>
      <div>
        포커스 아웃 이동 상태 변경 (onBlur):
        <pre style={{ color: 'blue' }}>{blur}</pre>
      </div>
      <Button onClick={handleSubmit}>submit</Button>
    </form>
  );
};
