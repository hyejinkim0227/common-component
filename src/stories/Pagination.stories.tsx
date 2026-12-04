import CustomPagination from '@/components/common/Pagination';
import { useState } from 'react';

export default {
  id: 'common-pagination',
  title: 'common/탐색·필터/Pagination',
  component: CustomPagination,
  parameters: {
    docs: {
      description: {
        component: `
- 페이지네이션 컴포넌트입니다.
- 총 데이터 수(totalRows), 페이지당 데이터 수(pageRows), 현재 페이지(page)를 받아 표시합니다.
- 아이콘은 커스텀 SVG를 사용하며, 페이지 변경 시 onPageChange 콜백이 호출됩니다.

\`\`\`
import CustomPagination from '@/components/common/Pagination';
\`\`\`

        `,
      },
    },
  },
  argTypes: {
    page: {
      control: 'number',
      description: '현재 페이지 번호',
      defaultValue: 1,
    },
    pageRows: {
      control: 'number',
      description: '페이지당 데이터 수',
      defaultValue: 10,
    },
    totalRows: {
      control: 'number',
      description: '전체 데이터 수',
      defaultValue: 100,
    },
    onPageChange: {
      action: '페이지 변경됨',
      description: '페이지 변경 시 호출되는 콜백 함수',
    },
  },
};

const Template = (args) => <CustomPagination {...args} />;

export const Default = Template.bind({});
Default.args = {
  page: 1,
  totalRows: 100,
  pageRows: 10,
};

export const Interactive = () => {
  const [page, setPage] = useState(1);
  return (
    <div>
      <CustomPagination
        page={page}
        totalRows={47}
        pageRows={10}
        onPageChange={(newPage) => setPage(newPage)}
      />
      <div style={{ marginTop: '16px' }}>
        현재 페이지: <strong>{page}</strong>
      </div>
    </div>
  );
};
