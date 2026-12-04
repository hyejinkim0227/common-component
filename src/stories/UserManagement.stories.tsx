import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import CustomSelect from '@/components/common/CustomSelect';
import Pagination from '@/components/common/Pagination';
import QueryState from '@/components/common/QueryState';
import { Radio, RadioGroup } from '@/components/common/Radio';
import TableForm, { Td } from '@/components/common/TableForm';
import TableList, { type TableColumn } from '@/components/common/TableList';
import TypeInput from '@/components/common/TypeInput';
import { AlertProvider, useAlert } from '@/context/alert';
import SearchBox, { FilterGroup } from '@/components/layout/navigation/SearchBox';
import ModalBox from '@/components/layout/overlays/Modal';

interface UserRecord {
  id: number;
  name: string;
  userId: string;
  phone: string;
  email: string;
  permission: string;
  accountRole: string;
  enabled: 'Y' | 'N';
  createdAt: string;
}

type UserForm = Omit<UserRecord, 'id' | 'createdAt'>;
type ModalMode = 'create' | 'edit' | null;
type FormErrors = Partial<Record<keyof UserForm, string>>;

const permissionOptions = [
  { value: 'admin', label: '최고 관리자' },
  { value: 'manager', label: '사용자 관리' },
  { value: 'viewer', label: '조회 전용' },
];
const accountRoleOptions = [
  { value: 'system', label: '시스템 관리자' },
  { value: 'operator', label: '운영자' },
  { value: 'member', label: '일반 사용자' },
];
const statusOptions = [
  { value: 'all', label: '전체' },
  { value: 'Y', label: '사용' },
  { value: 'N', label: '미사용' },
];
const pageSize = 5;

const initialUsers: UserRecord[] = [
  {
    id: 1,
    name: '김민수',
    userId: 'minsukim',
    phone: '010-1234-5678',
    email: 'minsukim@example.com',
    permission: '최고 관리자',
    accountRole: '시스템 관리자',
    enabled: 'Y',
    createdAt: '2024-02-12',
  },
  {
    id: 2,
    name: '이서연',
    userId: 'seoyeonlee',
    phone: '010-2345-6789',
    email: 'seoyeon.lee@example.com',
    permission: '사용자 관리',
    accountRole: '운영자',
    enabled: 'Y',
    createdAt: '2024-03-06',
  },
  {
    id: 3,
    name: '박지훈',
    userId: 'jihoonpark',
    phone: '010-3456-7890',
    email: 'jihoon.park@example.com',
    permission: '조회 전용',
    accountRole: '일반 사용자',
    enabled: 'Y',
    createdAt: '2024-04-18',
  },
  {
    id: 4,
    name: '최유진',
    userId: 'yujinchoi',
    phone: '010-4567-8901',
    email: 'yujin.choi@example.com',
    permission: '사용자 관리',
    accountRole: '운영자',
    enabled: 'N',
    createdAt: '2024-05-22',
  },
  {
    id: 5,
    name: '정도현',
    userId: 'dohyunjeong',
    phone: '010-5678-9012',
    email: 'dohyun.jeong@example.com',
    permission: '조회 전용',
    accountRole: '일반 사용자',
    enabled: 'Y',
    createdAt: '2024-06-11',
  },
  {
    id: 6,
    name: '한지민',
    userId: 'jiminhan',
    phone: '010-6789-0123',
    email: 'jimin.han@example.com',
    permission: '조회 전용',
    accountRole: '일반 사용자',
    enabled: 'Y',
    createdAt: '2024-07-03',
  },
  {
    id: 7,
    name: '오세진',
    userId: 'sejinoh',
    phone: '010-7890-1234',
    email: 'sejin.oh@example.com',
    permission: '사용자 관리',
    accountRole: '운영자',
    enabled: 'N',
    createdAt: '2024-08-09',
  },
];

const emptyForm: UserForm = {
  name: '',
  userId: '',
  phone: '',
  email: '',
  permission: '',
  accountRole: '',
  enabled: 'Y',
};

const columns: TableColumn[] = [
  { id: 'No', headerName: 'No.', width: '64px', align: 'center' },
  { id: 'name', headerName: '사용자명', width: '100px', align: 'center' },
  { id: 'userId', headerName: '사용자 ID', width: '130px', align: 'center' },
  { id: 'phone', headerName: '휴대폰 번호', width: '130px', align: 'center' },
  { id: 'email', headerName: '이메일 주소' },
  { id: 'permission', headerName: '사용 권한', width: '130px', align: 'center' },
  {
    id: 'enabled',
    headerName: '사용 여부',
    width: '90px',
    align: 'center',
    render: (row: UserRecord) => (row.enabled === 'Y' ? '사용' : '미사용'),
  },
  { id: 'createdAt', headerName: '등록일', width: '120px', align: 'center' },
];

function UserManagementExample() {
  return (
    <AlertProvider>
      <UserManagementPage />
    </AlertProvider>
  );
}

function UserManagementPage() {
  const { Alert } = useAlert();
  const [users, setUsers] = useState(() => [...initialUsers].reverse());
  const [selection, setSelection] = useState<UserRecord[]>([]);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<UserForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [checkedUserId, setCheckedUserId] = useState('');
  const [notice, setNotice] = useState('');
  const [keywordInput, setKeywordInput] = useState('');
  const [statusInput, setStatusInput] = useState('all');
  const [appliedFilters, setAppliedFilters] = useState({
    keyword: '',
    status: 'all',
  });
  const [page, setPage] = useState(1);

  const filteredUsers = useMemo(() => {
    const keyword = appliedFilters.keyword.toLocaleLowerCase();
    return users.filter((user) => {
      const matchesKeyword = `${user.name} ${user.userId}`
        .toLocaleLowerCase()
        .includes(keyword);
      const matchesStatus =
        appliedFilters.status === 'all' ||
        user.enabled === appliedFilters.status;
      return matchesKeyword && matchesStatus;
    });
  }, [appliedFilters, users]);

  const pageUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);
  const queryStatus = filteredUsers.length
    ? 'success'
    : appliedFilters.keyword || appliedFilters.status !== 'all'
      ? 'no-results'
      : 'empty';

  function applySearch(keyword = keywordInput, status = statusInput) {
    setAppliedFilters({ keyword: keyword.trim(), status });
    setSelection([]);
    setPage(1);
    setNotice('');
  }

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setCheckedUserId('');
    setModalMode('create');
    setNotice('');
  }

  function openEdit(user: UserRecord) {
    setEditingId(user.id);
    setForm({
      name: user.name,
      userId: user.userId,
      phone: user.phone,
      email: user.email,
      permission:
        permissionOptions.find(({ label }) => label === user.permission)?.value ?? '',
      accountRole:
        accountRoleOptions.find(({ label }) => label === user.accountRole)?.value ?? '',
      enabled: user.enabled,
    });
    setErrors({});
    setCheckedUserId(user.userId);
    setModalMode('edit');
    setNotice('');
  }

  function closeModal() {
    setModalMode(null);
    setErrors({});
  }

  function updateForm<K extends keyof UserForm>(field: K, value: UserForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function checkUserId() {
    const normalizedId = form.userId.trim().toLocaleLowerCase();
    if (!/^[a-z0-9]{5,20}$/.test(normalizedId)) {
      setErrors((current) => ({
        ...current,
        userId: '영문 소문자와 숫자로 5~20자 입력해 주세요.',
      }));
      setCheckedUserId('');
      return;
    }

    const duplicate = users.some(
      (user) =>
        user.id !== editingId &&
        user.userId.toLocaleLowerCase() === normalizedId,
    );
    if (duplicate) {
      setErrors((current) => ({
        ...current,
        userId: '이미 사용 중인 사용자 ID입니다.',
      }));
      setCheckedUserId('');
      return;
    }

    setErrors((current) => ({ ...current, userId: undefined }));
    setCheckedUserId(form.userId.trim());
  }

  function saveUser() {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = '사용자명을 입력해 주세요.';
    if (!form.userId.trim()) nextErrors.userId = '사용자 ID를 입력해 주세요.';
    else if (checkedUserId !== form.userId.trim()) {
      nextErrors.userId = '사용자 ID 중복 확인을 해주세요.';
    }
    if (!form.phone.trim()) nextErrors.phone = '휴대폰 번호를 입력해 주세요.';
    if (!form.email.trim()) nextErrors.email = '이메일 주소를 입력해 주세요.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = '올바른 이메일 주소를 입력해 주세요.';
    }
    if (!form.permission) nextErrors.permission = '사용 권한을 선택해 주세요.';
    if (!form.accountRole) nextErrors.accountRole = '계정 권한을 선택해 주세요.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const now = new Date().toLocaleDateString('sv-SE');
    const savedUser: UserRecord = {
      id: editingId ?? Math.max(0, ...users.map(({ id }) => id)) + 1,
      name: form.name.trim(),
      userId: form.userId.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      permission:
        permissionOptions.find(({ value }) => value === form.permission)?.label ?? '',
      accountRole:
        accountRoleOptions.find(({ value }) => value === form.accountRole)?.label ?? '',
      enabled: form.enabled,
      createdAt:
        users.find(({ id }) => id === editingId)?.createdAt ?? now,
    };

    setUsers((current) =>
      modalMode === 'edit'
        ? current.map((user) => (user.id === editingId ? savedUser : user))
        : [savedUser, ...current],
    );
    setModalMode(null);
    setErrors({});
    setSelection([]);
    setPage(1);
    setNotice(
      modalMode === 'edit'
        ? '사용자 정보를 수정했습니다.'
        : '사용자를 등록했습니다.',
    );
  }

  async function deleteSelected() {
    if (!selection.length) return;
    const confirmed = await Alert(
      `선택한 사용자 ${selection.length}명을 삭제하시겠습니까?`,
      '삭제 후에는 되돌릴 수 없습니다.',
      { submit: '삭제', cancel: '취소' },
    );
    if (!confirmed) return;

    const selectedIds = new Set(selection.map(({ id }) => id));
    setUsers((current) => current.filter(({ id }) => !selectedIds.has(id)));
    setSelection([]);
    setPage(1);
    setNotice(`${selectedIds.size}명의 사용자를 삭제했습니다.`);
  }

  const selectedPermission = (value: string) =>
    permissionOptions.some((option) => option.value === value) ? value : '';
  const selectedAccountRole = (value: string) =>
    accountRoleOptions.some((option) => option.value === value) ? value : '';

  return (
    <Page>
      <h1>게시판 리스트</h1>

      <SearchBox
        onReset={() => {
          setKeywordInput('');
          setStatusInput('all');
          applySearch('', 'all');
        }}
        onSubmit={() => applySearch()}
        filter={
          <>
            <FilterGroup label='사용자명 / ID'>
              <TypeInput
                aria-label='사용자명 또는 ID 검색'
                placeholder='검색어를 입력해 주세요'
                value={keywordInput}
                size='auto'
                onChange={(value) => setKeywordInput(value ?? '')}
                onKeyDownEnter={(value) => applySearch(value ?? '', statusInput)}
              />
            </FilterGroup>
            <FilterGroup label='사용 여부'>
              <CustomSelect
                aria-label='사용 여부 필터'
                size='small'
                options={statusOptions}
                selectedValue={statusInput}
                onChange={(value) => setStatusInput(String(value))}
              />
            </FilterGroup>
          </>
        }
      />

      {notice && <Notice role='status'>{notice}</Notice>}

      <QueryState status={queryStatus}>
        <TableList
          key={`${page}:${appliedFilters.keyword}:${appliedFilters.status}`}
          caption='게시판 목록'
          rowKey='id'
          columns={columns}
          rows={pageUsers}
          selectedItem={selection.map(({ id }) => id)}
          onSelectItem={setSelection}
          onClickRow={openEdit}
          page={page}
          pageRows={pageSize}
          totalRows={filteredUsers.length}
          buttons={
            <>
              <Button
                type='primaryLine'
                disabled={!selection.length}
                onClick={deleteSelected}
              >
                삭제
              </Button>
              <Button type='primary' onClick={openCreate}>
                등록
              </Button>
            </>
          }
        />
        <Pagination
          page={page}
          pageRows={pageSize}
          totalRows={filteredUsers.length}
          onPageChange={(nextPage) => {
            setSelection([]);
            setPage(nextPage);
          }}
        />
      </QueryState>

      <ModalBox
        isOpen={modalMode !== null}
        handleClose={closeModal}
        title={modalMode === 'edit' ? '사용자 수정' : '사용자 등록'}
        size='medium'
        buttons={
          <>
            <Button onClick={closeModal}>취소</Button>
            <Button type='primary' onClick={saveUser}>
              {modalMode === 'edit' ? '저장' : '등록'}
            </Button>
          </>
        }
      >
        <TableForm type={modalMode === 'edit' ? 'edit' : 'create'}>
          <table>
            <colgroup>
              <col style={{ width: 168 }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th scope='row' className='rqd'>사용자명</th>
                <Td>
                  {modalMode === 'edit' ? (
                    form.name
                  ) : (
                    <TypeInput
                      aria-label='사용자명'
                      size='auto'
                      placeholder='이름을 입력해 주세요'
                      value={form.name}
                      error={errors.name || false}
                      onChange={(value) => updateForm('name', value ?? '')}
                    />
                  )}
                </Td>
              </tr>
              <tr>
                <th scope='row' className='rqd'>사용자 ID</th>
                <Td>
                  {modalMode === 'edit' ? (
                    form.userId
                  ) : (
                    <TypeInput
                      aria-label='사용자 ID'
                      size='auto'
                      placeholder='사용자 ID를 입력해 주세요'
                      bottom='영문 소문자와 숫자로 5~20자 입력해 주세요.'
                      value={form.userId}
                      error={errors.userId || false}
                      onChange={(value) => {
                        updateForm('userId', value ?? '');
                        setCheckedUserId('');
                      }}
                      after={
                        <Button onClick={checkUserId}>
                          중복체크
                        </Button>
                      }
                    />
                  )}
                </Td>
              </tr>
              <tr>
                <th scope='row' className='rqd'>휴대폰 번호</th>
                <Td>
                  <TypeInput
                    aria-label='휴대폰 번호'
                    size='auto'
                    type='phone'
                    placeholder='휴대폰 번호를 입력해 주세요'
                    value={form.phone}
                    error={errors.phone || false}
                    onChange={(value) => updateForm('phone', value ?? '')}
                  />
                </Td>
              </tr>
              <tr>
                <th scope='row' className='rqd'>이메일 주소</th>
                <Td>
                  <TypeInput
                    aria-label='이메일 주소'
                    size='auto'
                    placeholder='이메일 주소를 입력해 주세요'
                    value={form.email}
                    error={errors.email || false}
                    onChange={(value) => updateForm('email', value ?? '')}
                  />
                </Td>
              </tr>
              <tr>
                <th scope='row' className='rqd'>사용 권한</th>
                <Td>
                  <CustomSelect
                    aria-label='사용 권한'
                    size='auto'
                    placeholder='사용 권한을 선택해 주세요'
                    options={permissionOptions}
                    selectedValue={selectedPermission(form.permission)}
                    error={errors.permission || false}
                    onChange={(value) => updateForm('permission', String(value))}
                  />
                </Td>
              </tr>
              <tr>
                <th scope='row' className='rqd'>계정 권한</th>
                <Td>
                  <CustomSelect
                    aria-label='계정 권한'
                    size='auto'
                    placeholder='계정 권한을 선택해 주세요'
                    options={accountRoleOptions}
                    selectedValue={selectedAccountRole(form.accountRole)}
                    error={errors.accountRole || false}
                    onChange={(value) => updateForm('accountRole', String(value))}
                  />
                </Td>
              </tr>
              <tr>
                <th scope='row'>사용 여부</th>
                <Td>
                  <RadioGroup
                    aria-label='사용 여부'
                    selectedValue={form.enabled}
                    onChange={(value) => updateForm('enabled', value as 'Y' | 'N')}
                  >
                    <Radio value='Y'>Y</Radio>
                    <Radio value='N'>N</Radio>
                  </RadioGroup>
                </Td>
              </tr>
              {modalMode === 'edit' && (
                <tr>
                  <th scope='row'>계정 등록일</th>
                  <Td>{users.find(({ id }) => id === editingId)?.createdAt}</Td>
                </tr>
              )}
            </tbody>
          </table>
        </TableForm>
      </ModalBox>
    </Page>
  );
}

const Page = styled.main`
  display: grid;
  gap: 16px;
  width: min(100%, 1280px);
  margin: 0 auto;
  color: var(--color-font);

  h1 {
    margin: 0;
    font-size: var(--font-size-xxlarge);
  }
`;

const Notice = styled.p`
  margin: 0;
`;

const meta = {
  id: 'user-management',
  title: '예제/게시판 리스트',
  component: UserManagementExample,
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '검색 조건, 선택 삭제, 페이지 이동, 사용자 등록·수정 팝업을 샘플 데이터로 확인합니다. 변경 사항은 현재 스토리 세션에만 저장됩니다.',
      },
    },
  },
} satisfies Meta<typeof UserManagementExample>;

export default meta;
export const Default: StoryObj<typeof meta> = {
  name: '검색·목록·등록 수정 팝업',
};
