import { useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import CustomTab from '@/components/common/CustomTab';

export default {
  id: 'common-customtab',
  title: 'common/탐색·필터/CustomTab',
  component: CustomTab,
  parameters: {
    docs: {
      description: {
        component: `
- 사용자 정의 탭 컴포넌트입니다.
- 탭 메뉴 배열을 받아 탭 전환과 내용 표시를 처리합니다.
- 선택된 탭 상태는 내부에서 관리되며, 선택 콜백으로 외부로 전달할 수 있습니다.

\`\`\`
import CustomTab from '@/components/common/CustomTab';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    type: {
      description: '밑줄 기본형(default) 또는 그림자가 있는 박스형(box)',
      control: 'select',
      options: ['default', 'box'],
    },
    tabMenu: {
      description:
        '탭 항목 배열. 각 항목은 name(탭 이름)과 content(내용)을 포함합니다.',
      control: { type: 'object' },
    },
    onSelectItem: {
      description: '탭이 변경될 때 호출되는 콜백 함수',
      action: 'selected',
    },
  },
};

const Template = (args) => <CustomTab {...args} />;

export const Default = Template.bind({});
Default.args = {
  tabMenu: [
    { name: 'Tab 1', value: 'tab-1', content: <div>Tab 1 Content</div> },
    { name: 'Tab 2', value: 'tab-2', content: <div>Tab 2 Content</div> },
    { name: 'Tab 3', value: 'tab-3', content: <div>Tab 3 Content</div> },
  ],
};

export const InteractiveExample = () => {
  const [selected, setSelected] = useState('Home');

  return (
    <div>
      <CustomTab
        tabMenu={[
          { name: 'Home', value: 'Home', content: <p>This is the Home tab</p> },
          {
            name: 'Profile',
            value: 'Profile',
            content: <p>This is the Profile tab</p>,
          },
          {
            name: 'Settings',
            value: 'Settings',
            content: <p>This is the Settings tab</p>,
          },
        ]}
        onSelectItem={setSelected}
      />
      <p style={{ marginTop: '16px' }}>Selected Tab: {selected}</p>
    </div>
  );
};

export const Box = Template.bind({});
Box.storyName = '박스형';
Box.args = { ...Default.args, type: 'box' };

export const Comparison = () => (
  <div style={{ display: 'grid', gap: 20 }}>
    <LayoutGroup id='default-style'>
      <section aria-label='기본형'>
        <h3>기본형</h3>
        <CustomTab {...Default.args} type='default' />
      </section>
    </LayoutGroup>
    <LayoutGroup id='box-style'>
      <section aria-label='박스형'>
        <h3>박스형</h3>
        <CustomTab {...Default.args} type='box' />
      </section>
    </LayoutGroup>
  </div>
);
Comparison.storyName = '기본형과 박스형 비교';
