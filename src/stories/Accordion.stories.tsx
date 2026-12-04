import Accordion from '@/components/common/Accordion';

export default {
  id: 'common-accordion',
  title: 'common/탐색·필터/Accordion',
  component: Accordion,
  parameters: {
    docs: {
      description: {
        component: `
  - MUI Accordion을 래핑한 커스텀 컴포넌트입니다.
  - 각 항목은 title과 content로 구성되며, before 값을 텍스트 혹은 노드로 설정할 수 있습니다.
  - 데이터가 없을 경우 placeholder 문구가 출력됩니다.

\`\`\`
  import Accordion from '@/components/common/Accordion';
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    items: {
      name: 'items',
      type: { name: 'array', required: false },
      description:
        '아코디언 항목들의 배열. 각 항목은 { id, title, content } 형태입니다.',
      control: { type: 'object' },
      table: {
        type: {
          summary: 'Array<{id: string, title: string, content: string}>',
        },
        defaultValue: { summary: '[]' },
      },
    },
    before: {
      name: 'before',
      type: { name: 'ReactNode', required: false },
      description: '아코디언 제목의 앞에 오는 텍스트 혹은 노드입니다.',
      control: { type: 'text' },
      table: {
        type: { summary: 'string | ReactNode' },
        defaultValue: { summary: '-' },
      },
    },
    placeholder: {
      name: 'placeholder',
      type: { name: 'string', required: false },
      description: '데이터가 없을 경우 보여줄 문구입니다.',
      control: { type: 'text' },
      defaultValue: '데이터가 없습니다.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '데이터가 없습니다.' },
      },
    },
  },
};

const Template = (args) => <Accordion {...args} />;

export const Default = Template.bind({});
Default.args = {
  items: [
    {
      id: '1',
      title: '아코디언 항목 1',
      content: '아코디언 항목 1의 내용입니다. 클릭하면 이 내용이 펼쳐집니다.',
    },
    {
      id: '2',
      title: '아코디언 항목 2',
      content:
        '아코디언 항목 2의 내용입니다.\n여러 줄로 구성된 내용도 표시됩니다.',
    },
    {
      id: '3',
      title: '아코디언 항목 3',
      content:
        '아코디언 항목 3의 내용입니다. 긴 내용도 잘 표시됩니다. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
  ],
};

export const WithBeforeText = Template.bind({});
WithBeforeText.args = {
  ...Default.args,
  before: '섹션:',
};

export const WithBeforeNode = (args) => (
  <Accordion
    {...args}
    before={<span style={{ color: 'blue', fontWeight: 'bold' }}>Q.</span>}
  />
);
WithBeforeNode.args = {
  items: [
    {
      id: '1',
      title: '자주 묻는 질문 1',
      content: '자주 묻는 질문 1에 대한 답변입니다.',
    },
    {
      id: '2',
      title: '자주 묻는 질문 2',
      content: '자주 묻는 질문 2에 대한 답변입니다.',
    },
  ],
};

export const Empty = Template.bind({});
Empty.args = {
  items: [],
};

export const EmptyWithCustomPlaceholder = Template.bind({});
EmptyWithCustomPlaceholder.args = {
  items: [],
  placeholder: '표시할 아코디언 항목이 없습니다.',
};

export const SingleItem = Template.bind({});
SingleItem.args = {
  items: [
    {
      id: '1',
      title: '단일 아코디언 항목',
      content: '이 아코디언에는 항목이 하나만 있습니다.',
    },
  ],
};

// 여러 항목 리스트 모드 - items prop 사용
export const MultipleItemsExample = () => (
  <Accordion
    items={[
      {
        id: '1',
        title: '첫 번째 항목',
        content:
          '첫 번째 항목의 내용입니다. 각 항목을 클릭하여 열고 닫을 수 있습니다.',
      },
      {
        id: '2',
        title: '두 번째 항목',
        content: '두 번째 항목의 내용입니다. 한 번에 하나의 항목만 열립니다.',
      },
      {
        id: '3',
        title: '세 번째 항목',
        content:
          '세 번째 항목의 내용입니다. 다른 항목을 클릭하면 이전 항목이 닫힙니다.',
      },
    ]}
  />
);
