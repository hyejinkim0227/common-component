import { useState } from 'react';
import TableStatus from '@/components/common/TableStatus';

export default {
  id: 'common-tablestatus',
  title: 'common/상태·정보/TableStatus',
  component: TableStatus,
  parameters: {
    docs: {
      description: {
        component: `
- 테이블 상단에 표시되는 상태 요약 컴포넌트입니다.
- 항목 클릭 시 필터링 기능을 제공합니다.

\`\`\`
import TableStatus from '@/components/common/TableStatus';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    unit: {
      control: 'text',
      description: '값 뒤에 붙는 단위입니다.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '건' },
      },
    },
  },
};

export const Default = () => (
  <TableStatus
    items={[
      { label: '전체', value: 120 },
      { label: '정상', value: 95 },
      { label: '점검중', value: 15 },
      { label: '이상', value: 10 },
    ]}
  />
);
Default.parameters = {
  docs: {
    description: {
      story: '기본 상태 표시 예시입니다.',
    },
  },
};

export const CustomUnit = () => (
  <TableStatus
    items={[
      { label: '전체', value: 30 },
      { label: '완료', value: 20 },
      { label: '미완료', value: 10 },
    ]}
    unit='개'
  />
);
CustomUnit.parameters = {
  docs: {
    description: {
      story: 'unit prop으로 단위를 변경합니다.',
    },
  },
};

export const Clickable = () => {
  const [selected, setSelected] = useState('전체');
  return (
    <div>
      <TableStatus
        items={[
          { label: '전체', value: 120 },
          { label: '정상', value: 95 },
          { label: '점검중', value: 15 },
          { label: '이상', value: 10 },
        ]}
        selectedValue={selected}
        onChange={setSelected}
      />
      <p style={{ marginTop: '16px', fontSize: '14px', color: '#555' }}>
        선택된 항목: {selected}
      </p>
    </div>
  );
};
Clickable.parameters = {
  docs: {
    description: {
      story: 'onChange를 전달하면 클릭 가능한 필터로 동작합니다.',
    },
  },
};
