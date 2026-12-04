import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom';

import Text from '@/components/common/Text';
import LeftMenu from '@/components/layout/sidebar/LeftMenu';
import { sampleMenu } from '@/examples/LeftMenuLayout/sampleData';

const safety = sampleMenu.find(({ id }) => id === 'safety')!;

const meta = {
  id: 'layout-leftmenu',
  title: 'layout/LeftMenu',
  component: LeftMenu,
  parameters: {
    docs: {
      description: {
        component: `
- 왼쪽 메뉴(LNB)입니다. 현재 경로에 해당하는 메뉴를 펼치고 강조합니다.
- \`useBreadcrumb\`의 \`lnbList\`를 \`items\`로 넘깁니다. Router 안에서는 현재 경로를 자동으로 사용하고, \`currentPath\`로 직접 지정할 수도 있습니다.

\`\`\`
import LeftMenu from '@/components/layout/sidebar/LeftMenu';
\`\`\`
        `,
      },
    },
  },
  args: {
    items: safety.children,
    currentPath: '/safety/risk/register',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 264, height: 480, boxShadow: 'var(--shadow-bg)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LeftMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: '기본형' };

function RouterDemo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <div style={{ display: 'grid', gridTemplateRows: '1fr auto', height: '100%' }}>
      <LeftMenu
        items={safety.children}
        label='안전관리 하위 메뉴'
        onNavigate={(item) => item.path && navigate(item.path)}
      />
      <Text style={{ padding: 12 }}>현재 경로: {pathname}</Text>
    </div>
  );
}

export const WithRouter: Story = {
  name: 'Router 연동',
  render: () => (
    <MemoryRouter initialEntries={['/safety/permit']}>
      <RouterDemo />
    </MemoryRouter>
  ),
};
