import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';

import LeftMenuLayoutExample from '@/examples/LeftMenuLayout/LeftMenuLayoutExample';

const meta = {
  id: 'left-menu-layout',
  title: '예제/화면 레이아웃',
  component: LeftMenuLayoutExample,
  parameters: {
    fullBleed: true,
    /** Docs에서 1440px 화면 전체가 보이도록 축소합니다. */
    designWidth: 1440,
    designHeight: 900,
    docs: {
      description: {
        component:
          'Header, 왼쪽 메뉴, Breadcrumb을 합친 기본 화면 레이아웃 예제입니다. GNB를 누르면 해당 메뉴의 첫 페이지로 이동하고, 왼쪽 메뉴와 Breadcrumb이 함께 바뀝니다. 모든 데이터는 샘플입니다.',
      },
    },
  },
  render: () => (
    <MemoryRouter initialEntries={['/safety/risk/register']}>
      <LeftMenuLayoutExample />
    </MemoryRouter>
  ),
} satisfies Meta<typeof LeftMenuLayoutExample>;

export default meta;
export const Default: StoryObj<typeof meta> = { name: '기본형' };
