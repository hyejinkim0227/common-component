import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter, useLocation } from 'react-router-dom';

import Breadcrumb from '@/components/layout/navigation/Breadcrumb';
import {
  findMenuWithAncestors,
  type MenuItem,
} from '@/components/layout/layouts/LeftMenuLayout/hooks/useBreadcrumb';
import Text from '@/components/common/Text';

const sampleMenu: MenuItem[] = [
  {
    id: 'safety',
    name: '안전관리',
    path: '/safety',
    children: [
      {
        id: 'risk',
        name: '위험성평가',
        path: '/safety/risk',
        children: [
          { id: 'risk-list', name: '평가 목록', path: '/safety/risk/list' },
          { id: 'risk-register', name: '평가 등록', path: '/safety/risk/register' },
        ],
      },
      { id: 'permit', name: '작업허가', path: '/safety/permit' },
    ],
  },
];

const menuBreadcrumb = (path: string) => [
  { name: 'Home', path: '/' },
  ...(findMenuWithAncestors(sampleMenu, path) ?? []),
];

const meta = {
  id: 'layout-breadcrumb',
  title: 'layout/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    docs: {
      description: {
        component: `
- 현재 페이지까지의 메뉴 경로를 표시합니다. 마지막 항목은 현재 페이지로 링크 없이 \`aria-current="page"\`가 붙습니다.
- \`useBreadcrumb\` 훅이 반환하는 \`breadcrumb\` 배열을 그대로 \`items\`에 넘깁니다.
- Router 안에서는 react-router의 \`Link\`로 이동하고, Router 밖에서는 일반 링크를 사용합니다. \`onNavigate\`를 주면 Router 밖에서 기본 이동 대신 직접 처리합니다.

\`\`\`
import Breadcrumb from '@/components/layout/navigation/Breadcrumb';

const { breadcrumb } = useBreadcrumb(pathname);
<Breadcrumb items={breadcrumb} />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    items: { description: '표시할 경로. 마지막 항목이 현재 페이지입니다.' },
    label: { control: 'text', description: '스크린리더가 읽는 내비게이션 이름' },
    onNavigate: { action: '항목 이동', description: '항목을 누를 때 호출됩니다.' },
  },
  args: {
    items: menuBreadcrumb('/safety/risk/register'),
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HomeOnly: Story = {
  name: '홈만 있을 때',
  args: { items: [{ name: 'Home', path: '/' }] },
};

export const LongPath: Story = {
  name: '좁은 영역에서 줄바꿈',
  args: {
    items: [
      { name: 'Home', path: '/' },
      { name: '안전관리', path: '/safety' },
      { name: '위험성평가', path: '/safety/risk' },
      { name: '협력업체 위험성평가 결과 관리', path: '/safety/risk/partner' },
      { name: '평가 상세 및 개선대책 이행 확인', path: '/safety/risk/partner/1' },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};

function RouterDemo() {
  const { pathname } = useLocation();
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Breadcrumb items={menuBreadcrumb(pathname)} />
      <Text>현재 경로: {pathname}</Text>
    </div>
  );
}

export const WithRouter: Story = {
  name: 'Router와 메뉴 트리 연동',
  parameters: {
    docs: {
      description: {
        story:
          '`findMenuWithAncestors`로 샘플 메뉴 트리에서 경로를 찾아 표시합니다. 상위 메뉴를 누르면 해당 메뉴의 첫 하위 페이지로 이동합니다.',
      },
    },
  },
  render: () => (
    <MemoryRouter initialEntries={['/safety/risk/register']}>
      <RouterDemo />
    </MemoryRouter>
  ),
};
