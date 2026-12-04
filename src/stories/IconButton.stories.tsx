import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import IconButton from '@/components/common/IconButton';
import IconSearch from '@/components/icons/search';

const meta = {
  id: 'common-iconbutton',
  title: 'common/버튼·조작/IconButton', component: IconButton } satisfies Meta<typeof IconButton>;
export default meta;

function ToggleIcon() {
  const [active, setActive] = useState(false);
  return (
    <IconButton aria-label="검색 선택" aria-pressed={active} className={active ? 'active' : undefined}
      onClick={() => setActive((value) => !value)}>
      <IconSearch color="currentColor" />
    </IconButton>
  );
}

export const Default: StoryObj = { render: () => <ToggleIcon /> };
