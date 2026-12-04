import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import Header from '@/components/layout/header/Header';
import {
  sampleFavorites,
  sampleHelpItems,
  sampleMenu,
  sampleNotifications,
  sampleSites,
  sampleUser,
} from '@/examples/LeftMenuLayout/sampleData';

const meta = {
  id: 'layout-header',
  title: 'layout/Header',
  component: Header,
  parameters: {
    fullBleed: true,
    /** Docs에서 1440px 화면 전체가 보이도록 축소합니다. */
    designWidth: 1440,
    designHeight: 100,
    docs: {
      description: {
        component: `
- 상단 헤더입니다. 로고, 왼쪽 메뉴 토글, GNB, 현장 선택, 현재 시각, 즐겨찾기·알림·도움말, 전체 메뉴, 더보기(사용자 메뉴)로 구성됩니다.
- 아이콘을 누르면 각 드롭다운이 열립니다. 모든 데이터는 샘플이며 운영 API를 호출하지 않습니다.
- 로고는 \`logo\` prop으로 바꿀 수 있습니다. 기본값은 텍스트 로고 영역입니다.
- 원본 앱과 같이 최소 너비는 1440px입니다.

\`\`\`
import Header from '@/components/layout/header/Header';
\`\`\`
        `,
      },
    },
  },
  args: {
    menus: sampleMenu,
    activeMenuId: 'operation',
    sites: sampleSites,
    selectedSiteId: 'dasan',
    now: '2024-05-20T14:30:00',
    favorites: sampleFavorites,
    defaultFavoriteIds: sampleFavorites.map(({ id }) => id),
    notifications: sampleNotifications,
    helpItems: sampleHelpItems,
    user: sampleUser,
    onToggleLeftBar: () => undefined,
  },
  render: function Render(args) {
    const [activeMenuId, setActiveMenuId] = useState(args.activeMenuId);
    const [siteId, setSiteId] = useState(args.selectedSiteId);
    const [showLeftBar, setShowLeftBar] = useState(true);
    return (
      <Header
        {...args}
        activeMenuId={activeMenuId}
        onSelectMenu={(menu) => setActiveMenuId(menu.id)}
        selectedSiteId={siteId}
        onSelectSite={(site) => setSiteId(site.id)}
        isShowLeftBar={showLeftBar}
        onToggleLeftBar={() => setShowLeftBar((prev) => !prev)}
      />
    );
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: '기본형' };

export const WithoutSite: Story = {
  name: '현장 선택 없음',
  args: { sites: undefined },
};

export const EmptyNotification: Story = {
  name: '알림 없음',
  args: { notifications: [] },
};

export const LiveClock: Story = {
  name: '현재 시각',
  args: { now: undefined },
};

export const ManyMenus: Story = {
  name: '공간이 좁을 때 (현장명 말줄임)',
  parameters: {
    docs: {
      description: {
        story:
          'GNB 메뉴가 많거나 화면이 좁아 공간이 부족하면 현장명이 먼저 줄어들고 말줄임(...)으로 표시됩니다. 전체 이름은 마우스를 올리면 볼 수 있습니다.',
      },
    },
  },
  args: {
    menus: [
      ...sampleMenu,
      { id: 'report', name: '보고서관리' },
      { id: 'education', name: '교육관리' },
    ],
  },
};
