/**
 * 첨부파일 문서 미리보기 훅.
 *
 * 흐름: POST /preview(변환 요청, 기존 변환 있으면 즉시 DONE) → 1초 폴링 → DONE이면
 * 변환된 PDF를 풀사이즈 새 창으로 오픈. 진행 중에는 토스트로 상태 표시.
 * 팝업이 차단되면 클릭 가능한 토스트로 안내한다(클릭 = 사용자 제스처라 창이 열림).
 *
 * useApi 대신 api를 직접 호출하는 이유: 클릭 핸들러 주도 + 타이머 폴링이라
 * react-query의 탭 활성화 게이팅(guardedRefetch)과 맞지 않음 (useBrowserFileDownload와 동일 예외).
 */
import { toast } from 'react-toastify';

import { api } from '@/api/axios.client';
import { notify } from '@/components/common/Toast';

const POLL_INTERVAL_MS = 1_000;
const POLL_TIMEOUT_MS = 120_000;

/** doc-viewer가 PDF로 변환할 수 있는 확장자 (이미지는 기존 썸네일/이미지 뷰어가 담당) */
const PREVIEWABLE_EXTENSIONS = [
  'csv',
  'doc',
  'docx',
  'hwp',
  'hwpx',
  'odp',
  'ods',
  'odt',
  'pdf',
  'ppt',
  'pptx',
  'rtf',
  'txt',
  'xls',
  'xlsx',
];

/** 브라우저가 그대로 표시할 수 있는 이미지 — 변환 없이 전용 뷰어 새 창으로 보여준다 */
const IMAGE_EXTENSIONS = ['bmp', 'gif', 'jpeg', 'jpg', 'png', 'svg', 'webp'];

const extensionOf = (fileName?: string): string =>
  fileName?.split('.').pop()?.toLowerCase() ?? '';

/** 이미지 첨부인지 — 이미지 뷰어 새 창, 그 외는 doc-viewer PDF 변환 흐름 */
export const isImagePreviewFile = (fileName?: string): boolean =>
  IMAGE_EXTENSIONS.includes(extensionOf(fileName));

export const isPreviewableFile = (fileName?: string): boolean => {
  const ext = extensionOf(fileName);
  return PREVIEWABLE_EXTENSIONS.includes(ext) || IMAGE_EXTENSIONS.includes(ext);
};

const previewUrlOf = (fileNo: string) => `/api/common/files/${fileNo}/preview`;

// 훅 인스턴스와 무관하게 같은 파일의 중복 요청을 막는다
const inFlight = new Set<string>();

const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const openWindowFullSize = (url: string) =>
  window.open(
    url,
    '_blank',
    `width=${window.screen.availWidth},height=${window.screen.availHeight}`,
  );

export const useFilePreview = () => {
  const openPreviewWindow = (url: string) => {
    if (openWindowFullSize(url)) return;

    // 팝업 차단 폴백 — 토스트 클릭(사용자 제스처)으로 창을 연다
    toast.warning(
      '팝업이 차단되었습니다. 여기를 클릭하면 미리보기가 열립니다.',
      {
        position: 'top-right',
        autoClose: 8_000,
        closeOnClick: true,
        onClick: () => openWindowFullSize(url),
      },
    );
  };

  const openFilePreview = async (fileNo: string, fileName?: string) => {
    if (!fileNo || inFlight.has(fileNo)) return;

    // 이미지는 변환 없이 전용 뷰어(줌/팬/툴바)를 새 창으로 — 클릭 제스처 안에서
    // 동기로 열리므로 팝업 차단이 걸리지 않는다 (gh1과 동일 UX)
    if (isImagePreviewFile(fileName)) {
      openPreviewWindow(
        `/file-preview/image?fileNo=${encodeURIComponent(fileNo)}&name=${encodeURIComponent(fileName ?? '')}`,
      );
      return;
    }

    inFlight.add(fileNo);

    const toastId = toast.loading('문서를 준비하고 있습니다…', {
      position: 'top-right',
    });
    try {
      const { data: requested } = await api.post(previewUrlOf(fileNo));
      let status: string | undefined = requested?.status;

      if (status !== 'DONE' && status !== 'FAILED') {
        toast.update(toastId, {
          render: fileName
            ? `"${fileName}" 문서를 변환하고 있습니다…`
            : '문서를 변환하고 있습니다…',
        });
        const deadline = Date.now() + POLL_TIMEOUT_MS;
        while (Date.now() < deadline) {
          await sleep(POLL_INTERVAL_MS);
          const { data: polled } = await api.get(
            `${previewUrlOf(fileNo)}/status`,
          );
          status = polled?.status;
          if (status === 'DONE' || status === 'FAILED') break;
        }
      }

      toast.dismiss(toastId);
      if (status === 'DONE') {
        openPreviewWindow(`${previewUrlOf(fileNo)}/pdf`);
      } else if (status === 'FAILED') {
        notify('error', '문서 변환에 실패했습니다. 다운로드로 확인해 주세요.');
      } else {
        notify(
          'error',
          '문서 변환이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.',
        );
      }
    } catch (error) {
      toast.dismiss(toastId);
      notify('error', '미리보기 요청 중 오류가 발생했습니다.');
    } finally {
      inFlight.delete(fileNo);
    }
  };

  return { openFilePreview };
};
