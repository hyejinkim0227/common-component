/**
 * HTTP 응답의 content-disposition 헤더에서 파일 이름을 추출하고 디코딩합니다.
 *
 * 이 함수는 제공된 응답 객체에서 'Content-Disposition' 헤더를 검색하고,
 * 헤더 값에서 파일 이름을 추출한 다음 디코딩하여 파일 이름 문자열을 반환합니다.
 *
 * @param {Object} response - 헤더가 포함된 HTTP 응답 객체
 * @param {Object} response.headers - HTTP 응답의 헤더
 * @returns {string} content-disposition 헤더에서 추출된 디코딩된 파일 이름
 * @throws {TypeError} content-disposition 헤더가 없거나 잘못된 형식인 경우 오류가 발생합니다.
 */
export const extractDownloadFilename = (response: any): string => {
  const disposition = response.headers['content-disposition'];
  return decodeURI(
    disposition
      .match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/)[1]
      .replace(/['"]/g, ''),
  );
};

/**
 * 지정된 파일 이름으로 주어진 응답에서 파일 다운로드를 시작합니다.
 * 파일 이름이 제공되지 않은 경우 응답에서 파일 이름을 추출하려고 시도합니다.
 *
 * @param {Blob|string|ArrayBuffer} response - 파일로 다운로드할 데이터
 * @param {string} [fileName] - 다운로드할 파일의 원하는 이름. 제공되지 않은 경우 가능한 경우 이름이 추출됩니다.
 * @return {void}
 */
export function downloadFile(response: any, fileName?: string): void {
  const blob =
    response.data instanceof Blob ? response.data : new Blob([response]);
  const fileObjectUrl = window.URL.createObjectURL(blob);

  const disposition = response.headers?.['content-disposition'];
  if (disposition) {
    const match = disposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
    if (match?.[1]) {
      fileName = decodeURIComponent(
        match[1].replace(/UTF-8''/, '').replace(/['"]/g, ''),
      );
    }
  }

  const link = document.createElement('a');
  link.href = fileObjectUrl;
  link.style.display = 'none';
  link.download = fileName || extractDownloadFilename(response);
  document.body.appendChild(link);
  link.click();
  link.remove();
  // 다운로드가 끝난 리소스(객체 URL)를 해제합니다.
  window.URL.revokeObjectURL(fileObjectUrl);
}

/**
 * 브라우저 기본 다운로드 흐름으로 다운로드를 시작합니다.
 * 대용량 파일을 프론트 메모리의 Blob으로 들고 있지 않고, 브라우저 다운로드 UI에서 진행 상태를 표시합니다.
 *
 * @param {string} url - 다운로드 URL
 * @return {void}
 */
export function openBrowserDownload(url: string): void {
  if (!url) return;
  window.location.assign(url);
}

/**
 * ZIP 파일을 다운로드합니다.
 * @param {any} response - ZIP 파일 응답 데이터
 * @param {string} [fileName] - 다운로드할 ZIP 파일명 (기본값: 'download.zip')
 * @return {void}
 */
export function downloadZipFile(
  response: any,
  fileName: string = 'download.zip',
): void {
  const blob =
    response.data instanceof Blob ? response.data : new Blob([response]);
  const fileObjectUrl = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = fileObjectUrl;
  link.style.display = 'none';
  link.download = fileName.endsWith('.zip') ? fileName : `${fileName}.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // 다운로드가 끝난 리소스(객체 URL)를 해제합니다.
  window.URL.revokeObjectURL(fileObjectUrl);
}

/**
 * fetch 응답이 실제 정적 파일인지 검증합니다.
 *
 * nginx의 `try_files $uri $uri/ /index.html` 설정 때문에 경로가 틀리면
 * 404가 아니라 index.html이 200으로 내려옵니다. 이 경우를 잡지 않으면
 * HTML이 원래 확장자 이름으로 저장되어 열리지 않는 파일이 만들어집니다.
 *
 * @param {Response} response - fetch 응답
 * @param {string} path - 요청한 정적 파일 경로 (에러 메시지용)
 * @return {void}
 * @throws {Error} HTTP 실패 또는 HTML 응답인 경우
 */
export function assertStaticFileResponse(
  response: Response,
  path: string,
): void {
  if (!response.ok) {
    throw new Error(`정적 파일 요청 실패(${response.status}): ${path}`);
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('text/html')) {
    throw new Error(`정적 파일 대신 HTML이 반환됨: ${path}`);
  }
}

/**
 * `public/` 아래 정적 파일을 지정한 이름으로 다운로드합니다.
 *
 * 인증·DB·Object Storage를 경유하지 않으므로 환경별 식별자 불일치가
 * 발생하지 않습니다. 고정 서식(양식, 가이드 문서) 다운로드에 사용합니다.
 *
 * @param {string} path - 정적 파일 경로 (예: `/files/form.hwp`)
 * @param {string} fileName - 사용자에게 저장될 파일명
 * @return {Promise<void>}
 * @throws {Error} 파일을 가져올 수 없는 경우
 */
export async function downloadStaticFile(
  path: string,
  fileName: string,
): Promise<void> {
  const response = await fetch(path);
  assertStaticFileResponse(response, path);

  const objectUrl = URL.createObjectURL(await response.blob());
  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Blob 객체를 Base64로 인코딩된 문자열로 변환합니다.
 * 이 함수는 FileReader를 사용하여 제공된 Blob을 읽고 Base64 형식으로 변환된 데이터를 반환합니다.
 * 변환이나 읽기 과정이 실패하면 에러 메시지와 함께 reject합니다.
 *
 * @param {Blob} blob - Base64 문자열로 변환할 Blob 객체
 * @returns {Promise<string>} Blob 데이터의 Base64로 인코딩된 문자열을 포함하는 Promise,
 * 변환 실패시 에러와 함께 reject됩니다.
 */
export const blobToBase64 = async (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert blob to base64.'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read blob.'));
    };

    reader.readAsDataURL(blob);
  });
};

/**
 * Base64 문자열을 Blob 데이터로 변환합니다.
 * @param {string} base64String 변환할 Base64 문자열
 * @param {string} contentType Blob 데이터의 Content-Type (예: 'image/jpeg', 'text/plain')
 * @returns {Blob} Blob 데이터
 */
export const base64ToBlob = (
  base64String: string,
  contentType: string = '',
): Blob => {
  const byteCharacters = atob(base64String.split(',')[1]);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  return new Blob(byteArrays, { type: contentType });
};
