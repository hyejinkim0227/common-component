import { useState } from 'react';
import TableList, { type TableColumn } from '@/components/common/TableList';
import Flex from '@/components/layout/containers/Flex';
import CustomSelect from '@/components/common/CustomSelect';
import Button from '@/components/common/Button';
import CustomPagination from '@/components/common/Pagination';
import Checkbox from '@/components/common/Checkbox/index';
import { formatComma, formatPhoneNumber } from '@/utils/format';
export default {
  id: 'common-tablelist',
  title: 'common/목록·테이블/TableList',
  component: TableList,
  argTypes: {
    totalRows: {
      control: 'number',
      description: '총 행 개수 ("총 N개" 텍스트 표시용)',
    },
    loading: {
      control: 'boolean',
      description: '데이터 로딩 여부 (로딩 스피너 표시)',
    },
    rowKey: {
      control: 'text',
      description: '각 row의 고유 식별 필드명 (기본값: id)',
    },
    top: {
      control: 'text',
      description: '테이블 상단에 표시할 요소',
    },
    bottom: {
      control: 'text',
      description: '테이블 하단에 표시할 요소',
    },
    buttons: {
      control: 'text',
      description: '상단 우측에 표시할 버튼 영역',
    },
    onClickRow: {
      action: 'onClickRow',
      description: '행 클릭 시 호출 (row 객체를 인자로 전달)',
    },
    onSelectItem: {
      action: 'onSelectItem',
      description: '행 체크 선택 시 호출 (선택된 행 목록 반환)',
    },
    onClickSort: {
      action: 'onClickSort',
      description: '정렬 아이콘 클릭 시 호출 (컬럼 ID 반환)',
    },
    selectedItem: {
      control: 'array',
      description: '선택된 행의 고유 키 배열',
    },
  },
};

const columns: TableColumn[] = [
  { headerName: '사용자 ID', id: 'userId', width: '120px' },

  { headerName: '이메일 주소', id: 'email', width: '200px' },
  { headerName: '사용자명', id: 'userName', width: '120px', align: 'center' },
  {
    headerName: '휴대폰 번호',
    id: 'phonNumber',
    width: '160px',
    align: 'center',
    render: (row) => formatPhoneNumber(row.phonNumber),
  },
  {
    align: 'center',
    headerName: '사용 권한',
    id: 'permission',
    width: '140px',
    render: (row) => (
      <CustomSelect
        size='100px'
        selectedValue={row.permission}
        options={[
          { value: '최고관리자', label: '최고관리자' },
          { value: '운영관리자', label: '운영관리자' },
          { value: '현장관리자', label: '현장관리자' },
        ]}
        placeholder='사용자 선택'
      />
    ),
  },
  {
    align: 'center',
    headerName: '사용 여부',
    id: 'Availability',
    width: '80px',
  },
  {
    align: 'center',
    headerName: '동의 여부',
    id: 'agree',
    width: '80px',
    render: (row) => <Checkbox checked={row.agree} />,
  },
  {
    align: 'center',
    headerName: '삭제/수정',
    id: 'delete',
    width: '200px',
    render: (row) => (
      <Flex inline>
        <Button size='small'>{row.userName} 삭제</Button>
        <Button size='small' type='primary'>
          수정
        </Button>
      </Flex>
    ),
  },
  {
    align: 'center',
    headerName: '등록일시',
    id: 'Registration_date',
    width: '180px',
  },
  {
    align: 'right',
    headerName: '대출',
    id: 'loan',
    width: '180px',
    render: (row) => `${formatComma(row.loan)} 원`,
  },
];

const rows = [
  {
    userName: '최고관리자',
    userId: 'songzero',
    phonNumber: '01012345678',
    email: 'dongzero@riskzero.kr',
    permission: '최고관리자',
    Availability: 'N',
    agree: true,
    Registration_date: '2024-01-01 12:34',
    loan: '10000',
  },
  {
    userName: '홍길동',
    userId: 'honggildong',
    phonNumber: '01012345675',
    email: 'dongzero@riskzero.kr',
    permission: '운영관리자',
    Availability: 'Y',
    agree: false,
    Registration_date: '2024-01-06 12:34',
    loan: '112312312',
  },
  {
    userName: '김철수',
    userId: 'kimcheolsoo',
    phonNumber: '01055551234',
    email: 'dongzero@riskzero.kr',
    permission: '현장관리자',
    Availability: 'N',
    agree: true,
    Registration_date: '2024-01-05 12:34',
    loan: '56756756',
  },
  {
    userName: '김영희',
    userId: 'kimyounghee',
    phonNumber: '01066661234',
    email: 'dongzero@riskzero.kr',
    permission: '최고관리자',
    Availability: 'Y',
    agree: false,
    Registration_date: '2024-01-03 12:34',
    loan: '890890890',
  },
];

const Template = (args) => <TableList {...args} />;

export const Default = Template.bind({});
Default.args = {
  columns,
  rows,
  rowKey: 'userId',
};

export const WithSelectedItem = Template.bind({});
WithSelectedItem.args = {
  columns,
  rows,
  selectedItem: ['honggildong', 'kimyounghee'],
  onSelectItem: (selected) => console.log('선택된 행', selected),
  rowKey: 'userId',
};

export const WithLoading = Template.bind({});
WithLoading.args = {
  columns,
  loading: true,
  rowKey: 'userId',
};

export const EmptyData = Template.bind({});
EmptyData.args = {
  columns,
  rows: [],
  rowKey: 'userId',
};

export const WithTopAndBottom = Template.bind({});
WithTopAndBottom.args = {
  columns,
  rows,
  top: <div>상단 컨텐츠</div>,
  bottom: <div>하단 컨텐츠</div>,
  rowKey: 'userId',
};

export const WithButtons = Template.bind({});
WithButtons.args = {
  columns,
  rows,
  rowKey: 'userId',
  buttons: (
    <>
      <Button type='default'>초기화</Button>
      <Button type='primary'>신규 등록</Button>
    </>
  ),
};

export const Example = () => {
  const [selectedItem, setSelectedItem] = useState([]);
  const [clickItem, setClickItem] = useState({});
  const [columnId, setColumnId] = useState('');

  const handleRowClick = (row) => {
    setClickItem(row);
  };

  const handleSelectItem = (selected) => {
    setSelectedItem(selected);
  };

  const handleClickSortBtn = (id) => {
    setColumnId(id);
  };

  return (
    <>
      <TableList
        columns={columns}
        rows={rows}
        selectedItem={selectedItem}
        onClickRow={handleRowClick}
        onSelectItem={handleSelectItem}
        onClickSort={handleClickSortBtn}
        loading={false}
        totalRows={4}
        rowKey='userId'
        buttons={
          <>
            <Button>삭제</Button>
            <Button type='primary'>등록</Button>
          </>
        }
        bottom={
          <Flex ratio={[1, 1, 1]}>
            <CustomSelect
              onChange={(e) => {
                console.log(e);
              }}
              options={[
                { value: 10, label: '10개씩 보기' },
                { value: 25, label: '25개씩 보기' },
                { value: 50, label: '50개씩 보기' },
                { value: 100, label: '100개씩 보기' },
              ]}
              placeholder='선택하세요'
              selectedValue={10}
              size='small'
            />
            <CustomPagination
              onPageChange={(e) => {
                console.log(e);
              }}
              page={1}
              pageRows={10}
              totalRows={4}
            />
            <span></span>
          </Flex>
        }
      />
      <div style={{ marginTop: '20px' }}>
        <p>선택된 행 : {JSON.stringify(selectedItem)}</p>
        <p>클릭한 행 : {JSON.stringify(clickItem)}</p>
        <p>정렬버튼 컬럼id : {JSON.stringify(columnId)}</p>
      </div>
    </>
  );
};

export const RowActions = () => {
  const [table, setTable] = useState({
    rows: [
      { id: 1, name: '현장 정기 점검', category: '점검' },
      { id: 2, name: '신규 작업자 교육', category: '교육' },
    ],
    nextId: 3,
  });

  return (
    <TableList
      caption='행 추가 및 삭제 예제'
      columns={[
        { id: 'name', headerName: '작업명' },
        { id: 'category', headerName: '구분' },
      ]}
      rows={table.rows}
      totalRows={table.rows.length}
      rowKey='id'
      onAddRow={() =>
        setTable(({ rows, nextId }) => ({
          rows: [...rows, { id: nextId, name: `새 작업 ${nextId}`, category: '점검' }],
          nextId: nextId + 1,
        }))
      }
      onRemoveRow={(index) =>
        setTable(({ rows, nextId }) => ({
          rows: rows.filter((_, rowIndex) => rowIndex !== index),
          nextId,
        }))
      }
    />
  );
};

RowActions.storyName = '행 추가 및 삭제';
RowActions.parameters = {
  docs: {
    description: {
      story: '표 머리의 추가 버튼은 새 행을 붙이고, 각 행의 삭제 버튼은 해당 행을 제거합니다. 이 모드는 체크박스 선택 모드와 별도로 사용합니다.',
    },
  },
};
