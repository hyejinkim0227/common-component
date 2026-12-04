import NoContent from '@/components/common/NoContent';

export default {
  id: 'common-nocontent',
  title: 'common/상태·정보/NoContent',
  component: NoContent,
  parameters: {
    docs: {
      description: {
        component: `
- 리스트나 콘텐츠가 비어 있을 때 사용자에게 메시지를 표시하는 컴포넌트입니다.
- 기본 메시지는 "데이터가 없습니다."이며, placeholder를 통해 변경할 수 있습니다.

\`\`\`
import NoContent from '@/components/common/NoContent';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    placeholder: {
      control: 'text',
      description: '표시할 메시지 텍스트',
      defaultValue: '데이터가 없습니다.',
    },
    align: {
      control: {
        type: 'select',
        options: ['center', 'left', 'right'],
      },
      description: '텍스트 정렬 방식',
    },
  },
};

const Template = (args) => <NoContent {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const CustomMessage = Template.bind({});
CustomMessage.args = {
  placeholder: '검색 결과가 없습니다.',
};

export const AlignLeft = Template.bind({});
AlignLeft.args = {
  placeholder: '왼쪽 정렬된 메시지입니다.',
  align: 'left',
};

export const AlignRight = Template.bind({});
AlignRight.args = {
  placeholder: '오른쪽 정렬된 메시지입니다.',
  align: 'right',
};
