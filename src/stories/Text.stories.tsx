import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';

export default {
  id: 'common-text',
  title: 'common/상태·정보/Text',
  component: Text,
  parameters: {
    docs: {
      description: {
        component: `
- 재사용 가능한 텍스트 컴포넌트입니다.
- 다양한 크기(type), 색상(color), 굵기(weight), 줄임표(ellipsis), 불릿(bullet) 스타일을 지원합니다.

\`\`\`
import Text from '@/components/common/Text';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    color: {
      control: 'text',
      description: '텍스트 색상 또는 테마 색상 (primary, warning, error 등)',
    },
    type: {
      control: 'select',
      options: [
        'normal',
        'title',
        'subTitle',
        'large',
        'medium',
        'semiSmall',
        'small',
        'message',
      ],
      description: '텍스트 유형 (크기 및 스타일 결정)',
    },
    tag: {
      control: 'select',
      options: ['span', 'div', 'p', 'h1', 'h2', 'h3'],
      description: '렌더링할 태그',
    },
    weight: {
      control: 'select',
      options: ['normal', 'medium', 'bold'],
      description: '텍스트 굵기',
    },
    ellipsis: {
      control: 'number',
      description: '줄 수를 지정해 말줄임 처리 (1~5)',
    },
    bullet: {
      control: 'boolean',
      description: '불릿 표시 여부',
    },
    before: {
      control: 'text',
      description: '앞에 표시할 요소',
    },
    after: {
      control: 'text',
      description: '뒤에 표시할 요소',
    },
  },
};

const Template = (args) => <Text {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: '기본 텍스트',
};

export const AllTypes = () => (
  <Flex column>
    <Text type='title'>Title 텍스트</Text>
    <Text type='subTitle'>SubTitle 텍스트</Text>
    <Text type='large'>Large 텍스트</Text>
    <Text type='medium'>Medium 텍스트</Text>
    <Text type='semiSmall'>SemiSmall 텍스트</Text>
    <Text type='small'>Small 텍스트</Text>
    <Text type='message'>Message 텍스트</Text>
  </Flex>
);

export const Colors = () => (
  <Flex column>
    <Text color='primary'>Primary 색상</Text>
    <Text color='warning'>Warning 색상</Text>
    <Text color='error'>Error 색상</Text>
    <Text color='success'>Success 색상</Text>
    <Text color='#6a0dad'>Hex 커스텀 색상</Text>
  </Flex>
);

export const Weights = () => (
  <Flex column>
    <Text weight='normal'>Normal 400</Text>
    <Text weight='medium'>Medium 500</Text>
    <Text weight='semibold'>SemiBold 600</Text>
    <Text weight='bold'>Bold 700</Text>
  </Flex>
);

export const Ellipsis = Template.bind({});
Ellipsis.args = {
  ellipsis: 2,
  children:
    '이 텍스트는 너무 길기 때문에 두 줄까지만 보여지고 말줄임 처리됩니다. 이 텍스트는 너무 길기 때문에 두 줄까지만 보여지고 말줄임 처리됩니다.',
};

export const Bullet = Template.bind({});
Bullet.args = {
  bullet: true,
  children: '불릿 포인트 텍스트입니다.',
};

export const WithIcons = Template.bind({});
WithIcons.args = {
  before: <span>⭐</span>,
  after: <span>✅</span>,
  children: '아이콘이 앞뒤에 붙은 텍스트',
};
