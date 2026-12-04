import {
  ChangeEvent,
  DragEvent,
  Fragment,
  ReactNode,
  useCallback,
  useRef,
  useState,
} from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import { TableColumn } from '@/components/common/TableList';
import TableListScroll from '@/components/common/TableListScroll';
import Text from '@/components/common/Text';
import { notify } from '@/components/common/Toast';
import Flex from '@/components/layout/containers/Flex';
import ModalBox from '@/components/layout/overlays/Modal';
import {
  ExcelBulkUploadResult,
  ExcelBulkUploadRowBase,
} from '@/types/excelBulkUpload';
import {
  buildExcelBulkUploadFailureResult,
  confirmExcelBulkUpload,
  downloadExcelBulkUploadFailures,
  getExcelBulkUploadDisplayState,
  getExcelBulkUploadErrorMessage,
  handleExcelBulkUploadFile,
  replaceExcelBulkUploadResult,
} from './excelBulkUploadModalLogic';

interface ExcelBulkUploadModalProps<TRow extends ExcelBulkUploadRowBase> {
  isOpen: boolean;
  title: string;
  columns: TableColumn[];
  onClose: () => void;
  upload: (file: File) => Promise<ExcelBulkUploadResult<TRow>>;
  failedDownload: (rows: TRow[]) => Promise<void>;
  onConfirm: (rows: TRow[]) => Promise<void>;
  rowKey?: string;
  noticeItems?: ReactNode[];
}

const ExcelBulkUploadModal = <TRow extends ExcelBulkUploadRowBase>({
  isOpen,
  title,
  columns,
  onClose,
  upload,
  failedDownload,
  onConfirm,
  rowKey = 'rowNum',
  noticeItems = [
    '목록에서 엑셀 다운로드 후 내용을 입력/수정하여 업로드 해 주세요.',
    '사업장 코드가 있는 항목은 업로드 한 내용대로 수정되며, 사업장 코드가 없는 항목은 신규 등록됩니다.',
    '안전경영실 외의 부서는 담당 사업장만 수정이 가능합니다.'
  ],
}: ExcelBulkUploadModalProps<TRow>) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadResult, setUploadResult] =
    useState<ExcelBulkUploadResult<TRow> | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isFailedDownloading, setIsFailedDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const {
    successRows,
    errorRows,
    displayRows,
    successCount,
    failCount,
    totalCount,
  } = getExcelBulkUploadDisplayState(uploadResult);

  const handleClose = useCallback(() => {
    if (isUploading || isSaving) return;
    setUploadResult(null);
    onClose();
  }, [isSaving, isUploading, onClose]);

  const uploadFile = useCallback(
    async (file: File) => {
      setIsUploading(true);
      try {
        const result = await handleExcelBulkUploadFile({
          file,
          upload,
        });
        setUploadResult((current) =>
          replaceExcelBulkUploadResult(current, result),
        );
      } catch (error) {
        console.error('엑셀 업로드 실패:', error);
        const errorMessage = getExcelBulkUploadErrorMessage(error);
        setUploadResult((current) =>
          replaceExcelBulkUploadResult(
            current,
            buildExcelBulkUploadFailureResult<TRow>(
              errorMessage.split('\n').filter(Boolean),
            ),
          ),
        );
      } finally {
        setIsUploading(false);
      }
    },
    [upload],
  );

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      await uploadFile(file);
    },
    [uploadFile],
  );

  const handleDragOver = useCallback((event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    async (event: DragEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setIsDragOver(false);
      const file = event.dataTransfer.files?.[0];
      if (!file) return;
      await uploadFile(file);
    },
    [uploadFile],
  );

  const handleDownloadFailed = useCallback(async () => {
    setIsFailedDownloading(true);
    try {
      await downloadExcelBulkUploadFailures({
        errorRows,
        failedDownload,
        notify,
      });
    } catch (error) {
      console.error('실패 엑셀 다운로드 실패:', error);
      notify('error', '실패 엑셀 다운로드에 실패했습니다.');
    } finally {
      setIsFailedDownloading(false);
    }
  }, [errorRows, failedDownload]);

  const handleConfirm = useCallback(async () => {
    setIsSaving(true);
    try {
      await confirmExcelBulkUpload({
        successRows,
        onConfirm,
        onClose: () => {
          setUploadResult(null);
          onClose();
        },
        notify,
      });
    } catch (error) {
      console.error('엑셀 일괄 저장 실패:', error);
      notify('error', getExcelBulkUploadErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }, [onClose, onConfirm, successRows]);

  return (
    <ModalBox
      isOpen={isOpen}
      title={title}
      handleClose={handleClose}
      size='1088px'
      fixedBtn={false}
      buttons={
        <>
          <Button onClick={handleClose} disabled={isUploading || isSaving}>
            취소
          </Button>
          <Button
            type='primary'
            disabled={successRows.length === 0 || isUploading || isSaving}
            onClick={handleConfirm}
          >
            저장(성공 {successRows.length}건)
          </Button>
        </>
      }
    >
      <ModalContent column gap='28px' align='stretch'>
        <Text tag='p' color='error' style={{ marginBottom: '12px' }}>
          {noticeItems.map((item, index) => (
            <Fragment key={typeof item === 'string' ? item : index}>
              {index > 0 && <br />}
              *{' '}
              {item}
            </Fragment>
          ))}
        </Text>
        {uploadResult ? (
          <Flex column gap='8px' align='stretch'>
            <TableListScroll
              rowKey={rowKey || '__excelRowKey'}
              columns={columns}
              rows={displayRows}
              loading={isUploading}
              totalRows={totalCount}
              placeholder='표시할 실패 데이터가 없습니다.'
              buttons={
                <Flex width='100%' gap='16px' align='center' justify='space-between'>
                  <Text>
                    성공 <BlueCount>{successCount}</BlueCount>건 / 실패{' '}
                    <RedCount>{failCount}</RedCount>건
                    {failCount > 0 && (
                      <MutedText>
                        {' '}
                        (오류 내용 확인 후 재업로드해주세요)
                      </MutedText>
                    )}
                  </Text>
                  {failCount > 0 && (
                    <Button
                      size='small'
                      variant='secondary'
                      onClick={handleDownloadFailed}
                      disabled={errorRows.length === 0 || isFailedDownloading}
                    >
                      실패 <RedCount>{errorRows.length}</RedCount>건 다운로드
                    </Button>
                  )}
                </Flex>
              }
            />
          </Flex>
        ) : (
          <UploadDropZone
            type='button'
            $isDragOver={isDragOver}
            disabled={isUploading || isSaving}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <Text color='gray'>
              {isUploading
                ? '업로드 중입니다.'
                : '이 곳을 클릭하거나, 파일을 드래그 해 주세요.'}
            </Text>
            <Text color='gray'>
              xls, xlsx 형식 지원 (파일 사이즈 최대 500MB)
            </Text>
          </UploadDropZone>
        )}
        <input
          ref={fileInputRef}
          type='file'
          accept='.xls,.xlsx'
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </ModalContent>
    </ModalBox>
  );
};

export default ExcelBulkUploadModal;

const ModalContent = styled(Flex)`
  padding-top: 6px;
`;

const UploadDropZone = styled.button<{ $isDragOver: boolean }>`
  width: 100%;
  min-height: 136px;
  padding: 24px;
  border: 1px solid
    ${({ $isDragOver }) =>
      $isDragOver ? 'var(--color-main-500)' : 'var(--color-gray-300)'};
  border-radius: 12px;
  background-color: ${({ $isDragOver }) =>
    $isDragOver ? 'var(--color-main-100)' : 'var(--color-white)'};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;

  &:disabled {
    cursor: default;
    background-color: var(--color-gray-100);
  }
`;

const BlueCount = styled.span`
  color: var(--color-main-600);
  font-weight: 700;
`;

const RedCount = styled.span`
  color: var(--color-error);
  font-weight: 700;
`;

const MutedText = styled.span`
  color: var(--color-gray-600);
  font-weight: 400;
`;
