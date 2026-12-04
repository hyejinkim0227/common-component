import { useState } from 'react';
import TypeInput from '@/components/common/TypeInput';

export default {
  id: 'common-typeinput',
  title: 'common/입력·선택/TypeInput',
  component: TypeInput,
  parameters: {
    docs: {
      description: {
        component: `
- 다양한 입력 타입을 지원하는 텍스트 입력 컴포넌트입니다.
- 숫자, 전화번호, 날짜, 한글/영문 제한 등 다양한 타입별 자동 포맷팅 기능을 제공합니다.
- top, bottom, before, after 등의 요소 삽입을 통해 유연한 커스터마이징이 가능합니다.

\`\`\`
import TypeInput from '@/components/common/TypeInput';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: [
        'text',
        'onlyNumber',
        'number',
        'phone',
        'date',
        'kor',
        'eng',
        'lowercase',
        'search',
        'password',
        'autoSearch',
      ],
      description: '입력 타입',
    },
    value: {
      control: 'text',
      description: '입력값',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },

    readOnly: {
      control: 'boolean',
      description: '읽기 전용 모드 (입력 불가)',
    },

    placeholder: {
      control: 'text',
      description: '안내 텍스트',
    },
    maxLength: {
      control: 'number',
      description: '최대 입력 길이',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'auto'],
      description: '크기 옵션',
    },
    error: {
      control: 'text',
      description: '에러 메시지 또는 true/false',
    },
    top: { control: 'text', description: '위쪽 요소' },
    bottom: { control: 'text', description: '아래쪽 요소' },
    before: { control: 'text', description: '입력창 왼쪽 요소' },
    after: { control: 'text', description: '입력창 오른쪽 요소' },
  },
};

const Template = (args: any) => {
  const [val, setVal] = useState(args?.value || '');
  return <TypeInput {...args} value={val} onChange={setVal} />;
};

export const Default = Template.bind({});
Default.args = {
  placeholder: '텍스트를 입력하세요',
};

export const OnlyNumberType = Template.bind({});
OnlyNumberType.args = {
  type: 'onlyNumber',
  placeholder: '숫자만 입력',
};

export const NumberType = Template.bind({});
NumberType.args = {
  type: 'number',
  placeholder: '숫자 입력',
};

export const PhoneType = Template.bind({});
PhoneType.args = {
  type: 'phone',
  placeholder: '휴대폰 번호 입력',
};

export const PasswordType = Template.bind({});
PasswordType.args = {
  type: 'password',
  placeholder: '비밀번호 입력',
};

export const SearchType = Template.bind({});
SearchType.args = {
  type: 'search',
  placeholder: '검색어 입력',
};

export const AutoSearchType = Template.bind({});
AutoSearchType.args = {
  type: 'autoSearch',
  placeholder: '근로자명을 입력하세요',
  autoCompleteList: [
    '김길동',
    '박길동',
    '리스크',
    '김제로',
    '고성 발전소',
    '홍길동',
  ],
  onSelectAutoComplete: (selected: any) => {
    console.log('선택된 항목:', selected);
  },
};

export const WithAllAddons = Template.bind({});
WithAllAddons.args = {
  placeholder: '상단 및 하단 텍스트, 좌우 요소 포함',
  top: '상단 텍스트',
  bottom: '한글로 입력하세요',
  before: <span>👤</span>,
  after: <span>❌</span>,
};

export const ErrorMessage = Template.bind({});
ErrorMessage.args = {
  placeholder: '에러 메시지 출력',
  error: '값을 입력해주세요',
};

export const Disabled = Template.bind({});
Disabled.args = {
  placeholder: '비활성화 상태',
  disabled: true,
};

export const ReadOnly = Template.bind({});
ReadOnly.args = {
  placeholder: '읽기 전용 상태',
  readOnly: true,
  value: 'readonly 상태입니다. 입력 불가',
};

export const WidthPresets = () => (
  <div style={{ overflowX: 'auto' }}>
    <div style={{ display: 'grid', gap: 12, minWidth: 428, maxWidth: 560 }}>
      <TypeInput size='small' placeholder='small · 146px' />
      <TypeInput size='medium' placeholder='medium · 206px' />
      <TypeInput size='large' placeholder='large · 428px' />
      <TypeInput size='auto' placeholder='auto · 가용 너비' />
    </div>
  </div>
);

WidthPresets.storyName = '너비 프리셋';
