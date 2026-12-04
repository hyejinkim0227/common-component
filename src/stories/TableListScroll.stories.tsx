import React from 'react';
import { action } from '@storybook/addon-actions';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import TableListScroll from '@/components/common/TableListScroll';

// -------------------- React Query 설정 --------------------
const queryClient = new QueryClient();
const withReactQuery = (Story) => (
  <QueryClientProvider client={queryClient}>
    <Story />
  </QueryClientProvider>
);

// -------------------- Storybook 메타 --------------------
export default {
  id: 'common-tablelistscroll',
  title: 'common/목록·테이블/TableListScroll',
  component: TableListScroll,
  decorators: [withReactQuery], // ✅ QueryClientProvider로 감싸줌
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
무한 스크롤 테이블 컴포넌트.

- 스크롤 하단에 도달하면 다음 페이지를 자동으로 가져옵니다.  
- 데이터가 없을 때는 placeholder 문구를 표시합니다.  
- getListFn은 반드시 { data: { data: { content, totalCount } } } 형식으로 반환해야 합니다.
        `,
      },
    },
  },
  argTypes: {
    getListFn: { control: false, description: '비동기 데이터 로더' },
    columns: { control: 'object', description: '테이블 컬럼 정의 배열' },
    pagePerSize: {
      control: { type: 'number', min: 1, step: 1 },
      description: '한 번에 가져올 아이템 개수',
    },
    rowKey: { control: 'text', description: '각 row 고유키 필드명' },
    filter: { control: 'object', description: '조회 필터' },
    onSelectItem: { action: 'selected', description: '체크박스 선택 시 콜백' },
    onClickRow: { action: 'rowClicked', description: '행 클릭 시 콜백' },
  },
};

// -------------------- Mock Data / API --------------------
const MOCK_COLUMNS = [
  { id: 'id', headerName: 'ID', width: '80px', align: 'center' },
  { id: 'name', headerName: '이름', width: '200px' },
  { id: 'email', headerName: '이메일' },
  {
    id: 'status',
    headerName: '상태',
    width: '120px',
    align: 'center',
    render: (row) => (
      <span style={{ color: row.status === 'active' ? 'green' : 'red' }}>
        {row.status === 'active' ? '활성' : '비활성'}
      </span>
    ),
  },
];

const MOCK_DATA = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `사용자 ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: i % 3 === 0 ? 'inactive' : 'active',
}));

// 컴포넌트가 기대하는 응답 구조 { data: { data: { content, totalCount } } }
const mockGetListFn = async ({ pageIndex, pagePerSize, name }) => {
  action('getListFn')({ pageIndex, pagePerSize, name });

  const filtered = name
    ? MOCK_DATA.filter((item) => item.name.includes(name))
    : MOCK_DATA;

  await new Promise((r) => setTimeout(r, 400));

  const start = (pageIndex - 1) * pagePerSize;
  const end = start + pagePerSize;
  const content = filtered.slice(start, end);

  return {
    data: {
      data: {
        content,
        totalCount: filtered.length,
      },
    },
  };
};

const mockEmptyGetListFn = async () => {
  action('getListFn (empty)')();
  await new Promise((r) => setTimeout(r, 300));
  return {
    data: {
      data: {
        content: [],
        totalCount: 0,
      },
    },
  };
};

// -------------------- Stories --------------------
const Template = (args) => <TableListScroll {...args} />;

export const Default = Template.bind({});
Default.args = {
  columns: MOCK_COLUMNS,
  getListFn: mockGetListFn,
  rowKey: 'id',
  pagePerSize: 10,
  filter: {},
  placeholder: '조회된 데이터가 없습니다.',
  onSelectItem: action('onSelectItem'),
  onClickRow: action('onClickRow'),
};
Default.storyName = 'Default';

export const Empty = Template.bind({});
Empty.args = {
  ...Default.args,
  getListFn: mockEmptyGetListFn,
};
Empty.storyName = '데이터 없음';
