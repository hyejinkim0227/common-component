import { useState, useRef } from 'react';
import CustomDatePicker from '@/components/common/CustomDatePicker';
import Button from '@/components/common/Button';
import { isRequiredForm } from '@/utils/validator';

export default {
  id: 'common-customdatepicker',
  title: 'common/입력·선택/CustomDatePicker',
  component: CustomDatePicker,
  parameters: {
    docs: {
      description: {
        component: `
- 날짜를 단일 또는 범위로 선택할 수 있는 커스텀 컴포넌트입니다.
- 타입에 따라 단일 날짜, 날짜 범위, 버튼을 활용한 범위 선택이 가능합니다.

\`\`\`
import CustomDatePicker from '@/components/common/CustomDatePicker';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'multi', 'multiButtons'],
      description: '날짜 선택 유형',
      table: {
        type: { summary: 'single | multi | multiButtons' },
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
      description: '에러 메시지',
    },
    top: {
      control: 'text',
      description: '컴포넌트 위에 표시할 텍스트',
    },
    bottom: {
      control: 'text',
      description: '컴포넌트 아래에 표시할 텍스트',
    },
  },
};

const Template = (args) => <CustomDatePicker {...args} />;

export const single = Template.bind({});
single.args = {
  type: 'single',
};

export const RangeSelection = Template.bind({});
RangeSelection.args = {
  type: 'multi',
};

export const RangeSelectionWithButton = Template.bind({});
RangeSelectionWithButton.args = {
  type: 'multiButtons',
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  type: 'multiButtons',
  error: '에러 메시지입니다.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  type: 'multiButtons',
  disabled: true,
};

export const InteractiveExample = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [minDate, setMinDate] = useState(null);
  const [maxDate, setMaxDate] = useState(null);
  const [minDate2, setMinDate2] = useState(null);
  const [maxDate2, setMaxDate2] = useState(null);
  const dateRef1 = useRef(null);
  const dateRef2 = useRef(null);
  const dateRef3 = useRef(null);

  const handleSubmit = () => {
    const isRequired = isRequiredForm(
      [dateRef1, dateRef2, dateRef3],
      '반드시 날짜를 선택해 주세요.',
    );
    if (!isRequired) return;
    alert('submit!!');
  };

  return (
    <div>
      <h3>인터랙티브 예시</h3>
      <CustomDatePicker
        ref={dateRef1}
        type='single'
        value={selectedDate}
        onChange={(newValue) => setSelectedDate(newValue)}
      />
      <div style={{ marginBottom: '12px' }}>
        선택된 날짜: <b>{selectedDate?.toString()}</b>
      </div>

      <CustomDatePicker
        ref={dateRef2}
        type='multi'
        minDate={minDate}
        maxDate={maxDate}
        onChange={(value) => {
          setMinDate(value.start);
          setMaxDate(value.end);
        }}
        style={{ marginBottom: '12px' }}
      />
      <div style={{ marginBottom: '12px' }}>
        선택된 기간: <b>{minDate}</b> ~ <b>{maxDate}</b>
      </div>

      <CustomDatePicker
        ref={dateRef3}
        type='multiButtons'
        minDate={minDate2}
        maxDate={maxDate2}
        onChange={(value) => {
          setMinDate2(value.start);
          setMaxDate2(value.end);
        }}
      />
      <div style={{ marginBottom: '12px' }}>
        선택된 기간: <b>{minDate2}</b> ~ <b>{maxDate2}</b>
      </div>

      <Button onClick={handleSubmit}>submit</Button>
    </div>
  );
};
