import { useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import DescriptionList from '@/components/common/DescriptionList';
import FilterBox from '@/components/common/FilterBox';
import FormField from '@/components/common/FormField';
import Pagination from '@/components/common/Pagination';
import QueryState from '@/components/common/QueryState';
import TableList, { type TableColumn } from '@/components/common/TableList';
import TableToolbar from '@/components/common/TableToolbar';
import TypeInput from '@/components/common/TypeInput';

interface Work {
  id: number;
  name: string;
  site: string;
  category: string;
}

const initialRows: Work[] = [
  { id: 1, name: '현장 정기 점검', site: '서울 사업장', category: '점검' },
  { id: 2, name: '신규 작업자 교육', site: '인천 사업장', category: '교육' },
  { id: 3, name: '작업 전 안전 점검', site: '수원 사업장', category: '점검' },
  { id: 4, name: '비상 대피 훈련', site: '서울 사업장', category: '교육' },
  { id: 5, name: '보호구 상태 확인', site: '인천 사업장', category: '점검' },
  { id: 6, name: '안전 수칙 교육', site: '수원 사업장', category: '교육' },
  { id: 7, name: '장비 점검', site: '서울 사업장', category: '점검' },
];

const columns: TableColumn[] = [
  { id: 'name', headerName: '작업명' },
  { id: 'site', headerName: '사업장' },
  { id: 'category', headerName: '구분' },
];

const pageSize = 3;

function downloadRows(rows: Work[]) {
  const csvCell = (value: string) => {
    const safeValue = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
    return `"${safeValue.replace(/"/g, '""')}"`;
  };
  const csv = rows.map(({ name, site, category }) =>
    [name, site, category].map(csvCell).join(','),
  );
  const file = new Blob(
    ['\uFEFF', ['작업명,사업장,구분', ...csv].join('\r\n')],
    { type: 'text/csv;charset=utf-8' },
  );
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = '작업-목록.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function WorkList() {
  const [rows, setRows] = useState(initialRows);
  const [input, setInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [selection, setSelection] = useState<Work[]>([]);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [addError, setAddError] = useState('');
  const [notice, setNotice] = useState('');

  const filtered = rows.filter(({ name, site }) =>
    `${name} ${site}`.includes(keyword),
  );
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const status = filtered.length ? 'success' : keyword ? 'no-results' : 'empty';
  const [firstSelected] = selection;

  function applySearch(value: string) {
    setKeyword(value.trim());
    setPage(1);
    setSelection([]);
    setNotice('');
  }

  function changePage(nextPage: number) {
    setSelection([]);
    setPage(nextPage);
  }

  function addRow(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) {
      setAddError('작업명을 입력해 주세요.');
      return;
    }
    setRows((current) => [
      { id: current.length + 1, name, site: '서울 사업장', category: '점검' },
      ...current,
    ]);
    setNewName('');
    setAddError('');
    setAdding(false);
    setInput('');
    applySearch('');
    setNotice(`${name} 작업이 등록되었습니다.`);
  }

  return (
    <Example>
      <h1>작업 목록</h1>
      <FilterBox
        onReset={() => {
          setInput('');
          applySearch('');
        }}
        onSearch={() => applySearch(input)}
      >
        <FormField label='작업명 또는 사업장'>
          {(props) => (
            <TypeInput
              {...props}
              placeholder='검색어를 입력하세요'
              value={input}
              onChange={(value) => setInput(value ?? '')}
              onKeyDownEnter={(value) => applySearch(value ?? '')}
            />
          )}
        </FormField>
      </FilterBox>
      <TableToolbar
        totalCount={filtered.length}
        selectedCount={selection.length}
        onDownload={() => downloadRows(selection.length ? selection : filtered)}
        downloadLabel={
          selection.length ? '선택 항목 CSV 다운로드' : 'CSV 다운로드'
        }
        downloadDisabled={filtered.length === 0}
        onAdd={() => {
          setAdding(true);
          setNotice('');
        }}
        addDisabled={adding}
      />
      {notice && <p role='status'>{notice}</p>}
      {adding && (
        <AddForm onSubmit={addRow} aria-label='작업 등록'>
          <FormField label='새 작업명' required errorMessage={addError}>
            {(props) => (
              <TypeInput
                {...props}
                value={newName}
                error={Boolean(addError)}
                onChange={(value) => {
                  setNewName(value ?? '');
                  setAddError('');
                }}
              />
            )}
          </FormField>
          <Actions>
            <Button
              onClick={() => {
                setAdding(false);
                setNewName('');
                setAddError('');
              }}
            >
              취소
            </Button>
            <Button type='primary' htmlType='submit'>
              등록 완료
            </Button>
          </Actions>
        </AddForm>
      )}
      <QueryState status={status}>
        <TableList
          key={`${keyword}:${page}`}
          caption='작업 목록'
          rowKey='id'
          columns={columns}
          rows={pageRows}
          selectedItem={selection.map(({ id }) => id)}
          onSelectItem={setSelection}
        />
        <Pagination
          page={page}
          pageRows={pageSize}
          totalRows={filtered.length}
          onPageChange={changePage}
        />
      </QueryState>
      {firstSelected && (
        <section aria-labelledby='work-detail-title'>
          <h2 id='work-detail-title'>선택한 작업</h2>
          <DescriptionList
            items={[
              { id: 'name', label: '작업명', value: firstSelected.name },
              { id: 'site', label: '사업장', value: firstSelected.site },
              { id: 'category', label: '구분', value: firstSelected.category },
            ]}
          />
        </section>
      )}
    </Example>
  );
}

const Example = styled.main`
  display: grid;
  gap: 16px;
  max-width: 1040px;
  margin: 0 auto;
  color: var(--color-font);

  h1,
  h2,
  p {
    margin: 0;
  }
  h1 {
    font-size: var(--font-size-xxlarge);
  }
  h2 {
    font-size: var(--font-size-title);
    margin-bottom: 8px;
  }
`;

const AddForm = styled.form`
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--color-border-table);
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
`;

const meta = {
  id: 'work-list',
  title: '예제/작업 목록',
  component: WorkList,
  tags: ['!autodocs'],
} satisfies Meta<typeof WorkList>;
export default meta;
export const Default: StoryObj<typeof meta> = { name: '검색과 페이지 이동' };
