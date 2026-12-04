import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import List from '@/components/common/List';

const meta = {
  id: 'common-list',
  title: 'common/목록·테이블/List', component: List } satisfies Meta<typeof List>;
export default meta;

const items = [
  { id: 1, name: '안전 점검' },
  { id: 2, name: '정기 교육' },
  { id: 3, name: '조치 결과' },
];

function Example() {
  const [selected, setSelected] = useState(items[0]);
  return <List items={items} selectedItem={selected} onClickItem={setSelected}
    itemKey="id" itemName="name" height="220px" filter={undefined} auth={undefined} />;
}

export const Default: StoryObj = { render: () => <Example /> };
