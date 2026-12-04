import {
  ExcelBulkUploadResult,
  ExcelBulkUploadRowBase,
} from '@/types/excelBulkUpload';
import { ToastType } from '@/components/common/Toast';

interface RowNoCandidate {
  rowNo?: unknown;
}

type NotifyFn = (type: ToastType, message: string) => void;

export const MAX_EXCEL_UPLOAD_BYTES = 500 * 1024 * 1024;

interface ApiErrorResponseCandidate {
  response?: {
    data?: {
      detail?: unknown;
      title?: unknown;
      message?: unknown;
      errors?: unknown;
    };
  };
}

export type ExcelBulkUploadDisplayRow<TRow extends ExcelBulkUploadRowBase> =
  TRow & {
    rowNum: number;
    __excelRowKey: string;
  };

export interface ExcelBulkUploadDisplayState<
  TRow extends ExcelBulkUploadRowBase,
> {
  successRows: TRow[];
  errorRows: TRow[];
  displayRows: ExcelBulkUploadDisplayRow<TRow>[];
  fileErrorMessages: string[];
  successCount: number;
  failCount: number;
  totalCount: number;
}

export const isExcelFileName = (fileName: string) => {
  const lowerFileName = fileName.toLowerCase();
  return lowerFileName.endsWith('.xlsx') || lowerFileName.endsWith('.xls');
};

const flattenErrorMessages = (errors: unknown): string[] => {
  if (!errors) return [];
  if (typeof errors === 'string') return [errors];
  if (Array.isArray(errors)) {
    return errors.flatMap(flattenErrorMessages);
  }
  if (typeof errors === 'object') {
    return Object.values(errors as Record<string, unknown>).flatMap(
      flattenErrorMessages,
    );
  }
  return [];
};

export const getExcelBulkUploadErrorMessage = (error: unknown) => {
  const data = (error as ApiErrorResponseCandidate)?.response?.data;
  const errorMessages = flattenErrorMessages(data?.errors);
  if (errorMessages.length > 0) {
    return errorMessages.join('\n');
  }
  if (typeof data?.message === 'string' && data.message.trim()) {
    return data.message;
  }
  if (typeof data?.detail === 'string' && data.detail.trim()) {
    return data.detail;
  }
  if (typeof data?.title === 'string' && data.title.trim()) {
    return data.title;
  }
  return '엑셀 업로드에 실패했습니다.';
};

export const buildExcelBulkUploadFailureResult = <
  TRow extends ExcelBulkUploadRowBase,
>(
  messages: string | string[],
): ExcelBulkUploadResult<TRow> => {
  const errorMessages = Array.isArray(messages) ? messages : [messages];

  return {
    totalRowCount: 0,
    successRowCount: 0,
    failRowCount: 0,
    dataList: [],
    errorList: [],
    fileErrorMessages: errorMessages,
  };
};

export const normalizeExcelBulkUploadResult = <
  TRow extends ExcelBulkUploadRowBase,
>(
  result: ExcelBulkUploadResult<TRow> | null | undefined,
): ExcelBulkUploadResult<TRow> => ({
  totalRowCount: result?.totalRowCount,
  successRowCount: result?.successRowCount,
  failRowCount: result?.failRowCount,
  dataList: result?.dataList || [],
  errorList: result?.errorList || [],
  fileErrorMessages: result?.fileErrorMessages || [],
});

export const replaceExcelBulkUploadResult = <
  TRow extends ExcelBulkUploadRowBase,
>(
  _current: ExcelBulkUploadResult<TRow> | null,
  next: ExcelBulkUploadResult<TRow>,
) => normalizeExcelBulkUploadResult(next);

const getRowNumber = (row: ExcelBulkUploadRowBase, index: number) => {
  const rowNo = (row as RowNoCandidate).rowNo;
  const rowNum = row.rowNum ?? rowNo;
  return typeof rowNum === 'number' ? rowNum : index + 1;
};

const isSavableSuccessRow = (row: ExcelBulkUploadRowBase) =>
  !row.errorMessage?.trim();

export const getExcelBulkUploadDisplayState = <
  TRow extends ExcelBulkUploadRowBase,
>(
  uploadResult: ExcelBulkUploadResult<TRow> | null,
): ExcelBulkUploadDisplayState<TRow> => {
  const successRows = (uploadResult?.dataList || []).filter(
    isSavableSuccessRow,
  );
  const errorRows = uploadResult?.errorList || [];
  const displayRows = errorRows.map((row, index) => {
    const rowNum = getRowNumber(row, index);
    return {
      ...row,
      rowNum,
      __excelRowKey: `${rowNum}-${index}`,
    };
  });
  const successCount = uploadResult?.successRowCount ?? successRows.length;
  const failCount = uploadResult?.failRowCount ?? errorRows.length;
  const totalCount = uploadResult?.totalRowCount ?? successCount + failCount;
  const fileErrorMessages = uploadResult?.fileErrorMessages || [];

  return {
    successRows,
    errorRows,
    displayRows,
    fileErrorMessages,
    successCount,
    failCount,
    totalCount,
  };
};

export const handleExcelBulkUploadFile = async <
  TRow extends ExcelBulkUploadRowBase,
>({
  file,
  upload,
}: {
  file: File;
  upload: (file: File) => Promise<ExcelBulkUploadResult<TRow>>;
}) => {
  if (!isExcelFileName(file.name)) {
    return buildExcelBulkUploadFailureResult<TRow>(
      '엑셀 파일(.xlsx, .xls)만 업로드 가능합니다.',
    );
  }
  if (file.size > MAX_EXCEL_UPLOAD_BYTES) {
    return buildExcelBulkUploadFailureResult<TRow>(
      '엑셀 파일은 최대 500MB까지 업로드 가능합니다.',
    );
  }

  return normalizeExcelBulkUploadResult(await upload(file));
};

export const downloadExcelBulkUploadFailures = async <
  TRow extends ExcelBulkUploadRowBase,
>({
  errorRows,
  failedDownload,
  notify,
}: {
  errorRows: TRow[];
  failedDownload: (rows: TRow[]) => Promise<void>;
  notify: NotifyFn;
}) => {
  if (errorRows.length === 0) {
    notify('warning', '다운로드할 실패 데이터가 없습니다.');
    return false;
  }

  await failedDownload(errorRows);
  return true;
};

export const confirmExcelBulkUpload = async <
  TRow extends ExcelBulkUploadRowBase,
>({
  successRows,
  onConfirm,
  onClose,
  notify,
}: {
  successRows: TRow[];
  onConfirm: (rows: TRow[]) => Promise<void>;
  onClose: () => void;
  notify: NotifyFn;
}) => {
  const savableRows = successRows.filter(isSavableSuccessRow);

  if (savableRows.length === 0) {
    notify('warning', '저장할 성공 데이터가 없습니다.');
    return false;
  }

  await onConfirm(savableRows);
  onClose();
  return true;
};
