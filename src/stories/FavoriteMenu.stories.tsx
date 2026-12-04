import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import FavoriteMenu from '@/components/common/FavoriteMenu';

const meta = {
  id: 'common-favoritemenu',
  title: 'common/팝업·알림/FavoriteMenu',
  component: FavoriteMenu,
  args: {
    menus: [
      { id: 'work', title: '작업 목록', path: ['홈', '안전관리', '작업 목록'] },
      {
        id: 'workers',
        title: '근로자 관리',
        path: ['홈', '현장관리', '근로자 관리'],
      },
      {
        id: 'equipment',
        title: '장비 현황',
        path: ['홈', '현장관리', '장비 현황'],
      },
    ],
    defaultFavoriteIds: ['work'],
  },
} satisfies Meta<typeof FavoriteMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  name: '즐겨찾기 목록과 설정',
  render: (args) => {
    const [selectedMenu, setSelectedMenu] = useState('');
    return (
      <>
        <FavoriteMenu
          {...args}
          onOpenMenu={({ title }) => setSelectedMenu(title)}
        />
        {selectedMenu && (
          <p role='status'>{selectedMenu} 메뉴를 선택했습니다.</p>
        )}
      </>
    );
  },
};

export const Empty: Story = {
  name: '등록된 즐겨찾기 없음',
  args: { defaultFavoriteIds: [] },
};
