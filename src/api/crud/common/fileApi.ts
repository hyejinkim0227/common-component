import { METHOD, useApi } from '@/hooks/useApi';
import type { AxiosProgressEvent } from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * 파일 다운로드 URL을 생성합니다.
 * 브라우저 기본 다운로드 흐름이 필요한 대용량 다운로드에서 사용합니다.
 *
 * @param {string|number} fileNo - 다운로드할 파일 번호
 * @returns {string} 파일 다운로드 API URL
 */
export const getFileDownloadUrl = (fileNo: string | number) =>
  `/api/common/files/${encodeURIComponent(String(fileNo))}/download`;

/**
 * presigned GET 다운로드 URL 발급 엔드포인트 경로를 반환합니다.
 * departmentsafetyplan 전용 — 공용 downloadFileApi(blob)와 분리.
 * 브라우저가 Object Storage에 직접 GET 요청하므로 백엔드를 통한
 * blob 버퍼링이 발생하지 않습니다(D-13-03).
 *
 * @param {string|number} fileNo - 다운로드할 파일 번호
 * @returns {string} presign 발급 엔드포인트 URL (query param 포함)
 */
export const getPresignDownloadUrl = (fileNo: string | number): string =>
  `/api/common/files/presign/download-url?fileNo=${encodeURIComponent(String(fileNo))}`;

/**
 * 파일을 서버에 업로드하는 API입니다.
 * 멀티파트 폼데이터를 사용하여 POST 요청을 수행합니다.
 *
 * @param {FormData} formData - 업로드할 파일과 데이터를 포함한 FormData 객체
 * @param {Object} options - 업로드 요청 옵션
 * @param {Function} options.onUploadProgress - 업로드 진행률 콜백 함수
 * @returns {Object} useApi 함수에서 처리된 API 응답
 */
export const uploadFileApi = (
  formData?: FormData,
  options?: {
    onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
  },
) =>
  useApi({
    method: METHOD.POST,
    url: '/api/common/files',
    data: {
      header: {
        'Content-Type': `multipart/form-data`,
      },
      transformRequest: [() => formData],
    },
    options: {
      query: { enabled: false },
      axios: {
        onUploadProgress: options?.onUploadProgress,
      },
    },
  });

/**
 * 특정 파일을 다운로드하는 API입니다.
 * blob 형식으로 파일을 받아오며, 쿼리 캐싱은 비활성화합니다.
 *
 * @param {string|number} fileNo - 다운로드할 파일의 No
 * @returns {Object} useDownloadApi 함수에서 처리된 다운로드 응답
 */
export const downloadFileApi = (fileNo: string | number) =>
  useApi({
    method: METHOD.GET,
    url: fileNo ? getFileDownloadUrl(fileNo) : null,
    options: {
      query: { enabled: false, applyResponseReturn: true },
      axios: {
        responseType: 'blob',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          Pragma: 'no-cache',
        },
      },
    },
    key: fileNo ? `file-download-${fileNo}` : 'no-file-download',
  });

/**
 * 특정 파일의 썸네일을 다운로드하는 API입니다.
 * 원본 다운로드와 별도 캐시 키를 사용하며, blob 형식으로 썸네일을 받아옵니다.
 *
 * @param {string|number} fileNo - 썸네일을 다운로드할 파일의 No
 * @returns {Object} useApi 함수에서 처리된 썸네일 응답
 */
export const downloadThumbnailFileApi = (fileNo?: string | number) =>
  useApi({
    method: METHOD.GET,
    url: fileNo ? `/api/common/files/${fileNo}/thumbnail` : null,
    options: {
      query: { enabled: false, applyResponseReturn: true },
      axios: {
        responseType: 'blob',
      },
    },
    key: fileNo ? `file-thumbnail-${fileNo}` : 'no-file-thumbnail',
  });

/**
 * 파일 목록을 조회하는 API 함수입니다.
 *
 * @param {Object} param - 파일 목록 조회를 위한 파라미터 객체
 * @returns {Object} useApi 함수의 반환 객체
 *  - data: 조회된 파일 목록 데이터
 *  - error: 에러 발생 시 에러 객체
 *  - isError: 에러 발생 여부
 *  - isPending: 로딩 중 여부
 *  - isSuccess: 성공 여부
 *  - status: 요청 상태
 *  - mutate: 데이터 수정 함수
 *  - 기타 react-query 관련 속성들
 */
export const fileListApi = (param?: Record<string, any>) => {
  return useApi({
    method: METHOD.GET,
    url: `/api/common/files`,
    data: { param },
    options: {
      query: {
        staleTime: 0,
        gcTime: 0,
      },
    },
  });
};

/**
 * 파일 삭제 API
 * @param {string|number} fileNo - 삭제할 파일 번호
 * @returns {Object} useApi 훅 반환 객체
 */
export const deleteFileApi = (fileNo?: string | number) =>
  useApi({
    method: METHOD.DELETE,
    url: fileNo ? `/api/common/files/${fileNo}` : null,
    options: {
      query: { enabled: false },
    },
    key: fileNo ? `file-delete-${fileNo}` : 'no-file-delete',
  });

/**
 * 파일 삭제를 명시적으로 실행하는 요청 헬퍼 훅
 * @returns {Object} deleteFile 함수와 useApi mutation 반환 객체
 */
export const useDeleteFileRequest = () => {
  const [request, setRequest] = useState<{
    fileNo?: string | number;
    nonce: number;
  }>({ nonce: 0 });
  const pendingRef = useRef<{
    resolve: (value: unknown) => void;
    reject: (error: unknown) => void;
  } | null>(null);
  const mutation = deleteFileApi(request.fileNo);

  useEffect(() => {
    if (!request.fileNo || !pendingRef.current) return;

    const pending = pendingRef.current;
    pendingRef.current = null;

    mutation.mutate(undefined, {
      onSuccess: pending.resolve,
      onError: pending.reject,
    });
  }, [request, mutation]);

  const deleteFile = useCallback((fileNo: string | number) => {
    return new Promise((resolve, reject) => {
      pendingRef.current = { resolve, reject };
      setRequest((prev) => ({ fileNo, nonce: prev.nonce + 1 }));
    });
  }, []);

  return {
    ...mutation,
    deleteFile,
  };
};

/**
 * 여러 파일을 ZIP으로 압축하여 다운로드하는 API입니다.
 * blob 형식으로 ZIP 파일을 받아오며, 쿼리 캐싱은 비활성화합니다.
 *
 * @param {string} [docId] - 문서 ID (문서의 모든 파일을 ZIP으로 다운로드)
 * @param {string[]|number[]} [fileNos] - 파일 번호 배열 (특정 파일들만 ZIP으로 다운로드)
 * @param {string} [zipFileName] - ZIP 파일명
 * @returns {Object} useApi 훅 반환 객체 (refetch로 다운로드 실행)
 *
 * @example
 * // docId로 문서의 모든 파일 다운로드
 * const { refetch } = downloadZipFileApi({ docId: 'DOC20251219001', zipFileName: '사용내역서' });
 * const response = await refetch();
 *
 * @example
 * // fileNos로 특정 파일들만 다운로드
 * const { refetch } = downloadZipFileApi({ fileNos: ['file001', 'file002'], zipFileName: '내문서' });
 * const response = await refetch();
 */
export const downloadZipFileApi = (params?: {
  docId?: string;
  fileNos?: (string | number)[];
  zipFileName?: string;
}) =>
  useApi({
    method: METHOD.GET,
    url:
      params?.docId || params?.fileNos
        ? `/api/common/files/download/zip`
        : null,
    data: {
      param: {
        ...(params?.docId && { docId: params.docId }),
        ...(params?.fileNos && { fileNos: params.fileNos }),
        ...(params?.zipFileName && { zipFileName: params.zipFileName }),
      },
    },
    options: {
      query: {
        enabled: !!(params?.docId || params?.fileNos),
        applyResponseReturn: true,
      },
      axios: { responseType: 'blob' },
    },
    key: (() => {
      if (params?.docId) return `zip-download-${params.docId}`;
      if (params?.fileNos) return `zip-download-${params.fileNos.join(',')}`;
      return 'no-zip-download';
    })(),
  });
