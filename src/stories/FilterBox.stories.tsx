import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import FilterBox from '@/components/common/FilterBox';
import TypeInput from '@/components/common/TypeInput';

const meta = {
  id: 'common-filterbox',
  title: 'common/탐색·필터/FilterBox', component: FilterBox } satisfies Meta<typeof FilterBox>;
export default meta;

function Example() {
  const [keyword, setKeyword] = useState('');
  const [result, setResult] = useState('');

  return (
    <>
      <FilterBox onReset={() => { setKeyword(''); setResult(''); }} onSearch={() => setResult(keyword)}>
        <TypeInput title="검색어" placeholder="검색어 입력" value={keyword} onChange={setKeyword} />
      </FilterBox>
      <p role="status">{result && `검색어: ${result}`}</p>
    </>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
