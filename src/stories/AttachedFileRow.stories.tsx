import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import AttachedFileRow from '@/components/common/AttachedFileRow';
import Button from '@/components/common/Button';

const meta = {
  id: 'common-attachedfilerow',
  title: 'common/파일·첨부/AttachedFileRow', component: AttachedFileRow } satisfies Meta<typeof AttachedFileRow>;
export default meta;

function Example() {
  const [removed, setRemoved] = useState(false);
  return removed
    ? <Button onClick={() => setRemoved(false)}>파일 복원</Button>
    : <AttachedFileRow fileName="안전점검표.xlsx" onRemove={() => setRemoved(true)} />;
}

export const Default: StoryObj = { render: () => <Example /> };
