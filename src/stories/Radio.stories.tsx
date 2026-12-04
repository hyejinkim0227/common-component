import { useState, useRef } from 'react';
import { Radio, RadioGroup } from '@/components/common/Radio';
import Button from '@/components/common/Button';
import { isRequiredForm } from '@/utils/validator';

export default {
  id: 'common-radio',
  title: 'common/입력·선택/Radio',
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component: `
- 라디오 버튼과 라디오 그룹 컴포넌트입니다.
- 옵션 선택, 에러 메시지, 세로 정렬, 비활성화, 필수 입력 등의 상태를 지원합니다.


\`\`\`
import { Radio, RadioGroup } from '@/components/common/Radio';
\`\`\`

        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    selectedValue: {
      control: 'text',
      description: '선택된 라디오 값',
    },
    disabled: {
      control: 'boolean',
      description: '전체 비활성화 여부',
    },
    verticalList: {
      control: 'boolean',
      description: '라디오 항목 전체를 세로로 나열할지 여부',
    },
    verticalItem: {
      control: 'boolean',
      description: '각 라디오 항목을 수직으로 정렬할지 여부',
    },
    top: {
      control: 'text',
      description: '컴포넌트 위에 표시될 텍스트',
    },
    bottom: {
      control: 'text',
      description: '컴포넌트 아래에 표시될 텍스트',
    },
    before: {
      control: 'text',
      description: '컴포넌트 왼쪽에 표시될 텍스트',
    },
    after: {
      control: 'text',
      description: '컴포넌트 오른쪽에 표시될 텍스트',
    },
    error: {
      control: 'text',
      description: '에러 메시지 또는 상태 (true 또는 메시지)',
    },
  },
};

const Template = (args) => (
  <RadioGroup {...args}>
    <Radio value='option1'>option1</Radio>
    <Radio value='option2'>option2</Radio>
    <Radio value='option3'>option3</Radio>
  </RadioGroup>
);

export const 기본값 = Template.bind({});
기본값.args = {
  selectedValue: 'option1',
};

export const 에러메시지 = Template.bind({});
에러메시지.args = {
  error: '반드시 하나는 선택해 주세요',
};

export const 비활성화 = Template.bind({});
비활성화.args = {
  selectedValue: 'option2',
  bottom: '비활성화 되었습니다. 관리자에게 문의해주세요',
  disabled: true,
};

export const 리스트_세로정렬 = Template.bind({});
리스트_세로정렬.args = {
  selectedValue: 'option1',
  verticalList: true,
};

export const 아이템_세로정렬 = Template.bind({});
아이템_세로정렬.args = {
  selectedValue: 'option1',
  verticalItem: true,
};

export const 그룹_텍스트 = Template.bind({});
그룹_텍스트.args = {
  selectedValue: 'option1',
  top: '선택 항목을 고르세요',
  bottom: '하나만 선택할 수 있습니다.',
  before: '←',
  after: '→',
};

export const 부분_비활성화 = () => {
  const [state2, setState2] = useState(true);
  const handleClickButton = () => {
    setState2((prev) => !prev);
  };
  return (
    <div>
      <Button onClick={handleClickButton}>부분 비활성화</Button>
      <RadioGroup selectedValue={'b'} style={{ marginTop: '20px' }}>
        <Radio value='a'>옵션 A</Radio>
        <Radio value='b' disabled={state2}>
          옵션 B
        </Radio>
        <Radio value='c'>옵션 C</Radio>
      </RadioGroup>
    </div>
  );
};

export const 필수입력 = () => {
  const radio1 = useRef();
  const radio2 = useRef();
  const [value, setValue] = useState(null);
  const [value2, setValue2] = useState(null);
  const handleSubmit = () => {
    const isRequired = isRequiredForm([radio1, radio2], '필수 선택 항목입니다');
    if (isRequired) {
      alert('submit');
    }
  };
  return (
    <div>
      <RadioGroup
        ref={radio1}
        onChange={setValue}
        before='(선택필수)'
        style={{ marginTop: '10px' }}
      >
        <Radio value='a'>옵션 A</Radio>
        <Radio value='b'>옵션 B</Radio>
        <Radio value='c'>옵션 C</Radio>
      </RadioGroup>
      <RadioGroup
        ref={radio2}
        onChange={setValue2}
        before='(선택필수)'
        style={{ marginTop: '10px' }}
      >
        <Radio value='1'>옵션 1</Radio>
        <Radio value='2'>옵션 2</Radio>
        <Radio value='3'>옵션 3</Radio>
      </RadioGroup>
      <div style={{ marginTop: '10px' }}>
        선택된 값: {value} , {value2}
      </div>
      <div>
        <Button onClick={handleSubmit}>Submit</Button>
      </div>
    </div>
  );
};
