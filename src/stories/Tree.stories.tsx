import styled from 'styled-components';
import Tree from '@/components/common/Tree';

const TreePreview = styled.div`
  width: min(100%, 360px);
  padding: 12px;
  border: 1px solid var(--color-border-table);
  border-radius: 4px;
  background: var(--color-white);

  @media (max-width: 340px) {
    padding: 8px;
  }
`;

export default {
  id: 'common-tree',
  title: 'common/탐색·필터/Tree',
  component: Tree,
  decorators: [
    (Story) => (
      <TreePreview>
        <Story />
      </TreePreview>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `<ul>
          <li>트리 그룹 컴포넌트</li>
          <li>축소, 확장 및 검색어 필터, 체크박스 기능</li>
        </ul>
        
        import Tree from "@/components/common/Tree";`,
      },
    },
  },
  argTypes: {
    items: {
      description: '트리뷰 데이터',
      control: 'object',
      table: {
        type: { summary: 'object' },
      },
    },
    height: {
      description: '검색, 확장버튼 포함한 전체 트리뷰 컴포넌트의 높이',
      control: 'text',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '100%' },
      },
    },
    onClickItem: {
      description: '선택한 item 데이터를 반환',
      control: false,
      table: {
        type: { summary: 'function' },
      },
    },
    allBtn: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
      },
      description: '전체 접기/ 펼치기 버튼 사용여부',
    },
    check: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
      description: '체크박스 사용여부',
    },
    filter: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
      },
      description: '체크박스 사용여부',
    },
    expanded: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
      description: '초기 확장 여부',
    },
  },
};
const items = [
  {
    itemId: '1',
    label: '운영관리',
    children: [
      { itemId: '2', label: '메뉴관리' },
      {
        itemId: '3',
        label: '권한관리',
        children: [
          {
            itemId: '7',
            label:
              '권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리권한별메뉴관리',
          },
          {
            itemId: '8',
            label: 'Sub-subtree with children',
            children: [
              { itemId: '10', label: 'Child 1' },
              { itemId: '11', label: 'Child 2' },
              { itemId: '12', label: 'Child 3' },
            ],
          },
          { itemId: '9', label: 'Hello' },
        ],
      },
      { itemId: '4', label: '사용자관리1' },
      { itemId: '5', label: '사용자관리2' },
      { itemId: '6', label: '사용자관리3' },
    ],
  },
];

export const 기본값 = (args: any) => {
  const handleClickItem = (item: any) => {
    console.log(item);
  };
  return (
    <Tree
      {...args}
      onClickItem={handleClickItem}
      defaultSelectedItems={['1']}
    />
  );
};
기본값.args = {
  items: items,
  height: '600px',
  allBtn: true,
  filter: true,
};

export const 확장버튼_없음 = {
  args: {
    ...기본값.args,
    allBtn: false,
  },
};

export const 필터_없음 = {
  args: {
    ...기본값.args,
    filter: false,
  },
};

export const 체크박스_사용 = {
  args: {
    ...기본값.args,
    check: true,
  },
};

export const 초기_확장상태 = {
  args: {
    ...기본값.args,
    expanded: true,
  },
};
