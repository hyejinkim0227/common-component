import { useState } from 'react';
import CustomColorPicker from '@/components/common/CustomColorPicker';

export default {
  id: 'common-customcolorpicker',
  title: 'common/입력·선택/CustomColorPicker',
  component: CustomColorPicker,
  parameters: {
    docs: {
      description: {
        component: `
- HEX 값을 입력하거나 피커 UI로 색상을 선택할 수 있는 커스텀 컬러 선택 컴포넌트입니다.
- input에 포커스하면 컬러 피커가 자동으로 열리고, blur 시 닫힙니다.

\`\`\`
import CustomColorPicker from '@/components/common/CustomColorPicker';
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    value: {
      control: 'text',
      description: '선택된 HEX 컬러 값',
    },
    onChange: {
      action: 'changed',
      description: '컬러 변경 시 호출되는 콜백',
    },
    error: {
      control: 'text',
      description: '에러 메시지',
    },
    placeholder: {
      control: 'text',
      description: '입력창 플레이스홀더',
      defaultValue: '색상 도구를 사용하여 컬러를 선택해 주세요',
    },
  },
};

export const Default = (args) => {
  const [color, setColor] = useState('#ff0000');

  return (
    <div style={{ width: 250 }}>
      <CustomColorPicker {...args} value={color} onChange={setColor} />
      <div style={{ marginTop: 16 }}>
        선택된 색상: <strong>{color}</strong>
      </div>
    </div>
  );
};
Default.args = {
  placeholder: '색상을 선택해 주세요',
};

export const WithError = () => {
  return (
    <div style={{ width: 250 }}>
      <CustomColorPicker
        value='#123456'
        error='올바르지 않은 색상 코드입니다.'
        onChange={(v) => console.log('선택된 색상:', v)}
      />
    </div>
  );
};
