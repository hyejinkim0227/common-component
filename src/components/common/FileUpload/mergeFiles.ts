/**
 * <pre>
 * fileName    : mergeFiles
 * description : FileUpload 파일 선택 병합 순수 로직.
 *   - 단일 첨부(maxCnt === 1)는 '교체' 동작이므로 기존 파일과의 중복 제거를
 *     적용하지 않는다. (같은 파일을 다시 선택하면 중복 제거로 selectedFiles가
 *     빈 배열이 되어 선택이 사라지던 문제 방지)
 *   - 다중 첨부(maxCnt > 1)는 이름+크기 기준으로 중복을 제거한 뒤 기존 목록에 추가한다.
 *   - 두 경우 모두 개별 파일 크기(maxSize)와 전체 크기(maxTotalSize)를 검사한다.
 * </pre>
 */

/** name/size 만 참조하므로 DOM File 과 테스트 더블 양쪽에 호환되는 구조 타입 */
export interface FileLike {
  name: string;
  size: number;
}

export interface MergeFilesOptions {
  /** 최대 첨부 개수 */
  maxCnt: number;
  /** 개별 파일 최대 크기 (byte) */
  maxSize: number;
  /** 전체 파일 최대 크기 (byte). 미지정 시 검사하지 않음 */
  maxTotalSize?: number | null;
}

export interface MergeFilesResult<T extends FileLike> {
  /** 병합 결과 파일 목록 (전체 크기 초과 시 기존 목록 그대로) */
  files: T[];
  /** 전체 크기 초과로 병합이 거부되었는지 여부 */
  totalSizeExceeded: boolean;
}

/**
 * 기존 파일 목록에 새로 선택한 파일을 병합한다.
 *
 * @param prev          현재 첨부된 파일 목록
 * @param selectedFiles 새로 선택된 파일 목록
 * @param options       개수/크기 제한
 * @returns 병합 결과와 전체 크기 초과 여부
 */
export function mergeSelectedFiles<T extends FileLike>(
  prev: T[],
  selectedFiles: T[],
  { maxCnt, maxSize, maxTotalSize }: MergeFilesOptions,
): MergeFilesResult<T> {
  const prevSet = new Set(prev.map((f) => `${f.name}_${f.size}`));
  const sizeOkFiles = selectedFiles.filter((file) => file.size <= maxSize);

  // 단일 첨부는 교체 동작 → 기존 파일과의 중복 제거를 적용하지 않는다.
  const validFiles =
    maxCnt === 1
      ? sizeOkFiles
      : sizeOkFiles.filter(
          (file) => !prevSet.has(`${file.name}_${file.size}`),
        );

  const nextFiles =
    maxCnt === 1 ? validFiles.slice(0, 1) : [...prev, ...validFiles];
  const limitedFiles = nextFiles.slice(0, maxCnt);
  const totalSize = limitedFiles.reduce((sum, file) => sum + file.size, 0);

  if (maxTotalSize && totalSize > maxTotalSize) {
    return { files: prev, totalSizeExceeded: true };
  }

  return { files: limitedFiles, totalSizeExceeded: false };
}
