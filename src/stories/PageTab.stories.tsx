import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Button from '@/components/common/Button';
import PageTab from '@/components/layout/navigation/PageTab';

const meta = {
  id: 'layout-page-tab',
  title: 'layout/PageTab',
  component: PageTab,
  args: {
    defaultTabs: [
      {
        id: 'work',
        label: '작업 목록',
        content: <p>오늘의 작업 목록입니다.</p>,
      },
      {
        id: 'workers',
        label: '근로자 관리',
        content: <p>현장의 근로자를 확인합니다.</p>,
      },
      {
        id: 'equipment',
        label: '장비 현황',
        content: <p>등록된 장비를 확인합니다.</p>,
      },
    ],
  },
} satisfies Meta<typeof PageTab>;

export default meta;
export const Interactive: StoryObj<typeof meta> = {
  name: '페이지 전환과 닫기',
  render: (args) => {
    const [version, setVersion] = useState(0);
    return (
      <>
        <PageTab key={version} {...args} />
        <Button
          size='small'
          style={{ marginTop: 12 }}
          onClick={() => setVersion((current) => current + 1)}
        >
          탭 다시 열기
        </Button>
      </>
    );
  },
};

export const LongLabel: StoryObj<typeof meta> = {
  name: '긴 탭 제목',
  args: {
    defaultTabs: [
      {
        id: 'risk',
        label: '협력업체 위험성평가 결과 및 개선대책 이행 확인',
        content: <p>위험성평가 결과를 확인합니다.</p>,
      },
      {
        id: 'permit',
        label: '고소작업 및 화기작업 작업허가서 승인 요청 목록',
        content: <p>작업허가 요청을 확인합니다.</p>,
      },
      {
        id: 'equipment',
        label: '장비 현황',
        content: <p>등록된 장비를 확인합니다.</p>,
      },
    ],
  },
};
