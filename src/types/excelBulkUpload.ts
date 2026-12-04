export interface ExcelBulkUploadRowBase {
  rowNum?: number;
  rowNo?: number;
  saveType?: 'I' | 'U' | 'R';
  errorMessage?: string;
  rawValues?: Record<string, string>;
}

export interface ExcelBulkUploadResult<
  TRow extends ExcelBulkUploadRowBase = ExcelBulkUploadRowBase,
> {
  totalRowCount?: number;
  successRowCount?: number;
  failRowCount?: number;
  dataList?: TRow[];
  errorList?: TRow[];
  fileErrorMessages?: string[];
}

export interface ExcelBulkSaveResult {
  insertCount?: number;
  updateCount?: number;
  totalCount?: number;
}
