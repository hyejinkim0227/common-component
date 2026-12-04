import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Button from '@/components/common/Button';
import ExcelBulkUploadModal from '@/components/common/ExcelBulkUploadModal';
import Toast from '@/components/common/Toast';

const meta = {
  id: 'common-excelbulkuploadmodal',
  title: 'common/파일·첨부/ExcelBulkUploadModal', component: ExcelBulkUploadModal } satisfies Meta<typeof ExcelBulkUploadModal>;
export default meta;

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>엑셀 업로드 열기</Button>
      <ExcelBulkUploadModal
        isOpen={open}
        title="엑셀 일괄 업로드"
        columns={[{ id: 'name', headerName: '사업장명' }]}
        onClose={() => setOpen(false)}
        noticeItems={['엑셀 파일을 선택하면 미리보기용 샘플 행이 표시됩니다.']}
        upload={async () => ({ totalRowCount: 1, successRowCount: 1, failRowCount: 0, dataList: [{ rowNum: 2, name: '샘플 사업장', saveType: 'I' }] })}
        failedDownload={async () => {}}
        onConfirm={async () => setOpen(false)}
      />
      <Toast />
    </>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
