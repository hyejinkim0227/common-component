import { LoadingSpinner, LoadingLayer } from '@/components/common/Loading';

export default {
  id: 'common-loadingspinner',
  title: 'common/상태·정보/LoadingSpinner',
  component: LoadingSpinner,
  parameters: {
    docs: {
      description: {
        component: `
- 로딩 상태를 시각적으로 표현하는 회전형 스피너 컴포넌트입니다.
- 중앙 정렬 및 배경을 가리는 레이어(LoadingLayer)를 함께 사용할 수 있습니다.
- 스타일을 통해 크기, 위치, 배경 등을 자유롭게 조정할 수 있습니다.

\`\`\`
import { LoadingSpinner, LoadingLayer } from '@/components/common/Loading';
\`\`\`

        `,
      },
      story: {
        inline: true,
        height: '100px',
      },
    },
  },
  argTypes: {
    props: {
      control: 'object',
      description: 'SpinnerContainer에 전달할 스타일 props',
      table: {
        type: { summary: 'object' },
        defaultValue: { summary: '{}' },
      },
    },
  },
};

const Template = (args) => <LoadingSpinner {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const CustomSize = Template.bind({});
CustomSize.args = {
  props: {
    style: {
      width: '100px',
      height: '100px',
      backgroundColor: '#f0f0f0',
      padding: '20px',
      margin: '20px auto',
    },
  },
};

export const WithLayer = () => (
  <div
    style={{
      position: 'relative',
      height: '240px',
      background: '#f9f9f9',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LoadingLayer />
    <LoadingSpinner />
  </div>
);
