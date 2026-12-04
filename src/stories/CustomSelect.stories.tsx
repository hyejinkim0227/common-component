import CustomSelect from '@/components/common/CustomSelect';
import { useState } from 'react';

export default {
  id: 'common-customselect',
  title: 'common/입력·선택/CustomSelect',
  component: CustomSelect,
  parameters: {
    docs: {
      description: {
        component: `
- 단일 또는 다중 선택이 가능한 커스텀 드롭다운 컴포넌트입니다.
- 텍스트, 아이콘, 에러 메시지, 크기 및 전후 콘텐츠 등을 지원합니다.

\`\`\`
import CustomSelect from '@/components/common/CustomSelect';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    type: {
      control: {
        type: 'select',
        options: ['select', 'autocomplete'],
      },
      description:
        '컴포넌트 타입 (select: 기본 드롭다운, autocomplete: 검색 가능)',
    },
    emptyText: {
      control: 'text',
      description: '선택 해제 옵션 텍스트 추가 (value는 "")',
    },
    error: {
      control: 'text',
      description: '에러 상태 (true 또는 에러 메시지)',
    },
    selectedValue: {
      control: 'text',
      description: '선택된 항목(들)의 값',
    },
    multiple: {
      control: 'boolean',
      description: '다중 선택 여부',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },
    readOnly: {
      control: 'boolean',
      description: '읽기 전용 모드 (선택 불가)',
    },
    placeholder: {
      control: 'text',
      description: '선택 전 표시할 안내 텍스트',
    },
    options: {
      control: 'object',
      description: '드롭다운 항목 배열 (value, label 포함)',
    },
    onChange: {
      action: 'changed',
      description: '선택 변경 시 콜백 (value 또는 배열)',
    },
    size: {
      control: {
        type: 'select',
        options: ['small', 'medium', 'large', 'auto', 'custom'],
      },
      description:
        '크기 옵션: small(146px), medium(206px), large(428px), auto(flex:1), custom(px)',
    },
    top: {
      control: 'text',
      description: '상단 텍스트 또는 요소',
    },
    bottom: {
      control: 'text',
      description: '하단 텍스트 또는 요소',
    },
    before: {
      control: 'text',
      description: '왼쪽에 표시될 요소',
    },
    after: {
      control: 'text',
      description: '오른쪽에 표시될 요소',
    },
  },
};

// 기본 템플릿
const Template = (args) => <CustomSelect {...args} />;

// 기본 셀렉트
export const Default = Template.bind({});
Default.args = {
  placeholder: '선택하세요',
  options: [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
  ],
};

// 사전 선택된 옵션이 있는 셀렉트
export const WithSelectedOption = Template.bind({});
WithSelectedOption.args = {
  ...Default.args,
  selectedValue: 'option2',
};

// 에러 상태의 셀렉트 (boolean)
export const WithError = Template.bind({});
WithError.args = {
  ...Default.args,
  error: true,
};

// 에러 메시지가 있는 셀렉트 (string)
export const WithErrorMessage = Template.bind({});
WithErrorMessage.args = {
  ...Default.args,
  error: '에러가 발생했습니다. 다시 시도해주세요.',
};

// 비활성화된 셀렉트
export const Disabled = Template.bind({});
Disabled.args = {
  ...Default.args,
  disabled: true,
};

// 읽기 전용 셀렉트 (추가)
export const ReadOnly = Template.bind({});
ReadOnly.args = {
  ...Default.args,
  selectedValue: 'option1',
  readOnly: true,
};

// 다중 선택 셀렉트
export const MultipleSelect = Template.bind({});
MultipleSelect.args = {
  ...Default.args,
  multiple: true,
  placeholder: '여러 항목을 선택하세요',
};

// 사전 선택된 다중 옵션이 있는 셀렉트
export const MultipleWithSelectedOptions = Template.bind({});
MultipleWithSelectedOptions.args = {
  ...MultipleSelect.args,
  selectedValue: ['option1', 'option3'],
};

// 다양한 크기의 셀렉트
export const SmallSize = Template.bind({});
SmallSize.args = {
  ...Default.args,
  size: 'small',
};

export const MediumSize = Template.bind({});
MediumSize.args = {
  ...Default.args,
  size: 'medium',
};

export const LargeSize = Template.bind({});
LargeSize.args = {
  ...Default.args,
  size: 'large',
};

export const AutoSize = () => (
  <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
    <CustomSelect {...Default.args} size='small' top='size:small' />
    <CustomSelect {...Default.args} size='auto' top='size:auto' />
    <CustomSelect {...Default.args} size='auto' top='size:auto' />
  </div>
);

export const CustomSize = Template.bind({});
CustomSize.args = {
  ...Default.args,
  size: '300px',
};

// 모든 추가 컨텐츠가 있는 셀렉트
export const WithAllAddons = Template.bind({});
WithAllAddons.args = {
  ...Default.args,
  top: (
    <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>사용자 구분</div>
  ),
  bottom: (
    <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
      선택에 따라 이용 가능한 서비스가 달라집니다
    </div>
  ),
  before: <div style={{ marginRight: '8px' }}>👤</div>,
  after: <div style={{ marginLeft: '8px', cursor: 'pointer' }}>ⓘ</div>,
};

// 빈 옵션이 적용된 셀렉트
export const WithEmptyOption = Template.bind({});
WithEmptyOption.args = {
  ...Default.args,
  emptyText: '선택 안함',
};

// 인터랙티브 사용 예시 (동작 확인용)
export const InteractiveExample = () => {
  const [selected, setSelected] = useState(null);
  const options = [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
    { value: 'option4', label: '옵션 4' },
  ];

  const handleChange = (newValue) => {
    setSelected(newValue);
  };

  return (
    <div>
      <h3>인터랙티브 예시</h3>
      <CustomSelect
        placeholder='선택하세요'
        options={options}
        selectedValue={selected}
        emptyText='선택 안함'
        onChange={handleChange}
        size='medium' // 사용자가 변경 가능
      />
      <div>선택된 값: {selected}</div>
    </div>
  );
};

// 다중 선택 인터랙티브 예시
export const MultipleInteractiveExample = () => {
  const [selected, setSelected] = useState([]);
  const options = [
    { value: 'option1', label: '옵션 1' },
    { value: 'option2', label: '옵션 2' },
    { value: 'option3', label: '옵션 3' },
    { value: 'option4', label: '옵션 4' },
  ];

  const handleChange = (newValue) => {
    setSelected(newValue);
  };

  return (
    <div>
      <h3>다중 선택 인터랙티브 예시</h3>
      <CustomSelect
        placeholder='여러 항목을 선택하세요'
        options={options}
        selectedValue={selected}
        onChange={handleChange}
        multiple={true}
        size='medium'
      />
      <div>
        선택된 값: {selected.length > 0 ? selected.join(', ') : '(없음)'}
      </div>
    </div>
  );
};

// ============================================
// Autocomplete 타입 스토리
// ============================================

// 기본 Autocomplete
export const Autocomplete = Template.bind({});
Autocomplete.args = {
  type: 'autocomplete',
  placeholder: '검색하여 선택하세요',
  options: [
    { value: 'apple', label: '사과' },
    { value: 'banana', label: '바나나' },
    { value: 'cherry', label: '체리' },
    { value: 'grape', label: '포도' },
    { value: 'mango', label: '망고' },
    { value: 'orange', label: '오렌지' },
    { value: 'peach', label: '복숭아' },
    { value: 'strawberry', label: '딸기' },
    { value: 'watermelon', label: '수박' },
  ],
};
