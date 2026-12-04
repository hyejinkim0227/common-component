import {
  MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { Accept } from 'react-dropzone';
import { useDropzone } from 'react-dropzone';

import { downloadThumbnailFileApi } from '@/api/crud/common/fileApi';
import Text from '@/components/common/Text';
import { useAuthority } from '@/hooks/useAuthority';
import type { AuthOptionalProps } from '@/types/components';
import {
  IMAGE_EXTENSIONS,
  isImageFile as isSupportedImageFile,
} from '@/utils/fileImageUtils';
import type { ImageFileLike } from '@/utils/fileImageUtils';
import { blobToBase64 } from '@/utils/fileUtils';
import IconFile from '../icons/File';
import IconClose from '../icons/close';
import Flex from '@/components/layout/containers/Flex';

/**
 * 파일 업로드 및 미리보기 컴포넌트
 * - 드래그 앤 드롭으로 파일 업로드 지원
 * - 이미지 파일 미리보기 기능
 * - 다양한 파일 형식 지원 (이미지, 문서 등)
 * - 업로드된 파일 다운로드 및 표시 기능
 */
type FileUploadWithPreviewProps = AuthOptionalProps & {
  maxSize?: number; // 최대 파일 크기 (바이트)
  maxCnt?: number; // 최대 업로드 파일 개수
  disabled?: boolean;
  helpText?: boolean;
  helpTextCustom?: string;
  dragText?: string;
  showDeleteButton?: boolean;
  onChangeFileData?: (files: PreviewFile[]) => void;
  uploadedFiles?: PreviewFile[];
  accept?: string | null;
  customClickHandler?:
    | ((event?: ReactMouseEvent<HTMLDivElement>) => void)
    | null;
  error?: string; // 에러 메시지
};

type PreviewFile = ImageFileLike & {
  file?: File | PreviewFile;
  preview?: string;
  deletedYn?: 'Y' | 'N';
  uploadedFileYn?: 'Y' | 'N';
  fileNo?: string;
  fileBase64?: string;
  thumbnailAvailableYn?: 'Y' | 'N';
};

const FileUploadWithPreview = ({
  maxSize = 10 * 1024 * 1024, // 최대 파일 크기 (10MB)
  maxCnt = 5, // 최대 업로드 파일 개수
  disabled = false, // 업로드 비활성화 여부
  helpText = true, // 도움말 텍스트 표시 여부
  helpTextCustom, // 사용자 정의 도움말 텍스트
  dragText, // 드래그 영역 텍스트 사용자 정의
  showDeleteButton = true, // 삭제 버튼 표시 여부
  onChangeFileData, // 파일 데이터 변경 콜백 함수
  uploadedFiles, // 서버에서 업로드된 파일 목록
  accept = null, // 등록 가능한 확장자 지정 ex) 'jpg, png'
  customClickHandler = null, // 커스텀 클릭 핸들러 (파일 업로드 대신 다른 동작 수행)
  error, // 에러 메시지
  auth,
  fallback = null,
}: FileUploadWithPreviewProps) => {
  const { can } = useAuthority(auth);
  const normalizedUploadedFiles = Array.isArray(uploadedFiles)
    ? uploadedFiles
    : [];

  // 상태 변수들
  const [files, setFiles] = useState<PreviewFile[]>([]); // 업로드된 파일 목록 (미리보기용)
  const [uploadedFileId, setUploadedFileId] = useState(''); // 현재 다운로드 중인 파일 ID
  const [currentDownloadFile, setCurrentDownloadFile] =
    useState<PreviewFile | null>(null); // 현재 다운로드 처리 중인 파일
  const [currentDownloadFileIndex, setCurrentDownloadFileIndex] = useState(-1); // 다운로드 처리 인덱스
  const [acceptList, setAcceptList] = useState<Accept>({}); // 허용된 파일 형식 목록
  const filesRef = useRef<PreviewFile[]>([]);

  const isPersistedFile = (file?: PreviewFile | null) =>
    file?.uploadedFileYn === 'Y' || Boolean(file?.fileNo);

  const isImageOnlyAccept = () => {
    if (!accept) return true;
    const acceptValue = accept.toLowerCase();
    const acceptTokens = acceptValue
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    return (
      acceptTokens.length > 0 &&
      acceptTokens.every(
        (item) =>
          item.startsWith('image/') ||
          IMAGE_EXTENSIONS.includes(item.replace('.', '')),
      )
    );
  };

  const isImageFile = (file?: PreviewFile | null) => {
    return (
      isSupportedImageFile(file) ||
      (isPersistedFile(file) && isImageOnlyAccept())
    );
  };

  const revokePreviewUrl = (file?: PreviewFile) => {
    if (typeof file?.preview === 'string' && file.preview.startsWith('blob:')) {
      URL.revokeObjectURL(file.preview);
    }
  };

  /**
   * 등록 가능한 확장자 지정 핸들러
   * accept prop에 따라 허용할 파일 형식을 설정
   */
  const handleAccept = () => {
    const type: { id: string; val: string[] }[] = [];
    // accept가 없을시 이미지 전체로 등록가능하게 지정
    if (!accept) {
      setAcceptList({ 'image/*': [] });
      return;
    }

    // 지원하는 파일 형식별로 MIME 타입 설정
    if (accept.indexOf('jpg') > -1) {
      type.push({ id: 'image/jpeg', val: ['.jpg', '.jpeg'] });
    }
    if (accept.indexOf('png') > -1) {
      type.push({ id: 'image/png', val: ['.png'] });
    }
    if (accept.indexOf('gif') > -1) {
      type.push({ id: 'image/gif', val: ['.gif'] });
    }
    if (accept.indexOf('xls') > -1) {
      type.push({ id: 'application/vnd.ms-excel', val: ['.xls', '.xlsx'] });
    }
    if (accept.indexOf('doc') > -1) {
      type.push({ id: 'application/msword', val: ['.doc', '.docx'] });
    }
    if (accept.indexOf('ppt') > -1) {
      type.push({
        id: 'application/vnd.ms-powerpoint',
        val: ['.ppt', '.pptx'],
      });
    }
    if (accept.indexOf('pdf') > -1) {
      type.push({ id: 'application/pdf', val: ['.pdf'] });
    }
    if (accept.indexOf('hwp') > -1) {
      type.push({ id: 'application/x-hwp', val: ['.hwp'] });
    }
    if (accept.indexOf('hwpx') > -1) {
      type.push({ id: 'application/x-hwpx', val: ['.hwpx'] });
    }
    if (accept.indexOf('txt') > -1) {
      type.push({ id: 'application/txt', val: ['.txt'] });
    }

    // MIME 타입 객체로 변환
    const acceptType: Record<string, string[]> = {};
    for (const element of type) {
      acceptType[element.id] = element.val;
    }

    setAcceptList(acceptType);
  };

  /**
   * 파일 드롭 핸들러
   * 드래그 앤 드롭으로 파일이 추가될 때 실행되는 함수
   */
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      // 새로 추가된 파일들을 객체 형태로 변환
      const newFiles: PreviewFile[] = acceptedFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file), // 미리보기 URL 생성
        deletedYn: 'N', // 삭제 여부
      }));

      setFiles((prevFiles) => {
        const activeFiles = prevFiles.filter((item) => item.deletedYn !== 'Y');
        const deletedPersistedFiles = prevFiles.filter(
          (item) => item.deletedYn === 'Y' && isPersistedFile(item),
        );

        // 새 파일을 앞에 두어 교체 UX는 유지하되, 초과한 로컬 파일은 즉시 정리한다.
        const nextActiveFiles = [...newFiles, ...activeFiles];
        const keptFiles = nextActiveFiles.slice(0, maxCnt);
        const overflowFiles = nextActiveFiles.slice(maxCnt);

        overflowFiles
          .filter((item) => !isPersistedFile(item))
          .forEach(revokePreviewUrl);

        const deletedOverflowPersistedFiles = overflowFiles
          .filter((item) => isPersistedFile(item))
          .map<PreviewFile>((item) => ({
            ...item,
            deletedYn: 'Y' as const,
          }));

        return [
          ...keptFiles,
          ...deletedPersistedFiles,
          ...deletedOverflowPersistedFiles,
        ];
      });
    },
    [maxCnt],
  );

  // 드래그 앤 드롭 설정
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: true,
    accept: acceptList, // 확장자 지정
    maxSize,
    disabled,
    noClick: !!customClickHandler, // 커스텀 핸들러가 있으면 기본 클릭 비활성화
  });

  /**
   * 파일 미리보기 렌더링
   * 삭제되지 않은 파일들을 썸네일 형태로 표시
   */
  const thumbs = files
    .filter((file) => file.deletedYn === 'N')
    .map((file, index) => {
      const displayName =
        file.name ||
        file.origFileName ||
        file.fileName ||
        file.file?.name ||
        `파일 ${index + 1}`;

      return (
        <div
          key={`${file?.fileNo || file?.file?.name || file?.fileName}_${index}`}
          style={{
            display: 'inline-block',
            marginRight: '20px',
            position: 'relative',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
          }}
        >
          <div
            style={{
              width: '100px',
              height: '100px',
              overflow: 'hidden',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: file.preview ? 0 : '8px',
            }}
          >
            {file.preview ? (
              <img
                src={file.preview}
                alt={`미리보기 ${index}`}
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
            ) : (
              <Flex column align='center' gap='6px'>
                <IconFile />
                <Text
                  fontSize={11}
                  color='var(--color-gray-600)'
                  style={{
                    maxWidth: '84px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {displayName}
                </Text>
              </Flex>
            )}
          </div>
          {/* 삭제 버튼 */}
          {showDeleteButton && (
            <button
              type='button'
              onClick={(event) => handleDelete(event, file)}
              aria-label={`${displayName} 삭제`}
              style={{
                cursor: 'pointer',
                position: 'absolute',
                display: 'block',
                right: '-23px',
                top: '-3px',
                padding: 0,
                border: 'none',
                background: 'none',
              }}
            >
              <IconClose
                width='22px'
                height='22px'
                color='var(--color-gray-500)'
              />
            </button>
          )}
        </div>
      );
    });

  /**
   * 파일 삭제 핸들러
   * 파일을 실제로 삭제하지 않고 deletedYn을 'Y'로 변경하여 숨김 처리
   */
  const handleDelete = (
    event: ReactMouseEvent<HTMLButtonElement>,
    file: PreviewFile,
  ) => {
    setFiles((prevFiles) => {
      if (isPersistedFile(file)) {
        return prevFiles.map((item) =>
          item === file ? { ...item, deletedYn: 'Y' } : item,
        );
      }

      revokePreviewUrl(file);
      return prevFiles.filter((item) => item !== file);
    });
    event.stopPropagation(); // 이벤트 버블링 방지
  };

  /**
   * 커스텀 클릭 핸들러 처리
   * 커스텀 핸들러가 있을 경우 기본 파일 업로드 동작 대신 실행
   */
  const handleCustomClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (customClickHandler) {
      e.stopPropagation();
      customClickHandler(e);
    }
  };

  // 페이지 첫 로드시 확장자 핸들러 함수 실행
  useEffect(() => {
    handleAccept();
  }, [accept]);

  // 선택한 파일이 존재할 때 부모 컴포넌트에 파일 데이터 전달
  const isInitialMount = useRef(true);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  useEffect(() => {
    // 마운트 시점에는 콜백 호출하지 않음 (부모 데이터 덮어쓰기 방지)
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    onChangeFileData?.(files);
  }, [files]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach(revokePreviewUrl);
    };
  }, []);

  // ========================================================================================================= //
  // == 업로드 된 파일 다운로드하여 view 처리 기능 Block ==

  /**
   * 파일 다운로드 API
   * 서버에 업로드된 파일을 다운로드하여 미리보기 표시용
   */
  const downFileApi = downloadThumbnailFileApi(uploadedFileId);

  const moveToNextDownloadFile = useCallback(() => {
    const nextDownloadIndex = normalizedUploadedFiles.findIndex(
      (file, index) =>
        index > currentDownloadFileIndex &&
        file?.fileNo &&
        !file?.preview &&
        !file?.fileBase64 &&
        filesRef.current.every((item) => item.fileNo !== file.fileNo),
    );

    if (nextDownloadIndex > -1) {
      setCurrentDownloadFileIndex(nextDownloadIndex);
      return;
    }

    setUploadedFileId('');
    setCurrentDownloadFile(null);
    setCurrentDownloadFileIndex(-1);
  }, [currentDownloadFileIndex, normalizedUploadedFiles]);

  const appendPersistedFile = useCallback(
    (file: PreviewFile, preview?: string) => {
      setFiles((prevFiles) => {
        const existsFile = prevFiles.some(
          (item) => item.fileNo === file.fileNo,
        );

        if (existsFile) {
          return prevFiles;
        }

        return [
          ...prevFiles,
          {
            ...file,
            preview,
            deletedYn: 'N',
            uploadedFileYn: 'Y',
            fileNo: file.fileNo,
            file,
          },
        ];
      });
    },
    [],
  );

  /**
   * 1단계: 업로드된 파일 목록이 있으면 다운로드 처리 시작
   * uploadedFiles prop이 변경되면 첫 번째 파일부터 다운로드 시작
   */
  useEffect(() => {
    if (normalizedUploadedFiles.length === 0) return;
    if (currentDownloadFileIndex !== -1) return;

    const nextDownloadIndex = normalizedUploadedFiles.findIndex(
      (file) =>
        file?.fileNo &&
        !file?.preview &&
        !file?.fileBase64 &&
        files.every((item) => item.fileNo !== file.fileNo),
    );

    if (nextDownloadIndex > -1) {
      setCurrentDownloadFileIndex(nextDownloadIndex);
    }
  }, [normalizedUploadedFiles, currentDownloadFileIndex, files]);

  /**
   * 2단계: 다운로드 인덱스가 변경되면 해당 파일을 현재 처리 파일로 설정
   */
  useEffect(() => {
    if (currentDownloadFileIndex > -1) {
      setCurrentDownloadFile(
        normalizedUploadedFiles[currentDownloadFileIndex] ?? null,
      );
    }
  }, [currentDownloadFileIndex, normalizedUploadedFiles]);

  /**
   * 3단계: 현재 처리할 파일이 설정되면 파일 ID를 설정하여 다운로드 시작
   */
  useEffect(() => {
    if (
      currentDownloadFile &&
      !currentDownloadFile.fileBase64 &&
      !currentDownloadFile.preview &&
      currentDownloadFile.fileNo
    ) {
      if (!isImageFile(currentDownloadFile)) {
        appendPersistedFile(currentDownloadFile);
        moveToNextDownloadFile();
        return;
      }

      setUploadedFileId(currentDownloadFile.fileNo);
    }
  }, [currentDownloadFile]);

  /**
   * 4단계: 파일 다운로드 API 실행
   * 이미 다운로드된 파일이 아닌 경우에만 다운로드 실행
   */
  useEffect(() => {
    // 이미 다운로드 된 파일 존재 여부 확인
    const existsFile =
      files.filter((file) => file.fileNo === uploadedFileId).length > 0;

    if (uploadedFileId && !existsFile) {
      downFileApi.refetch().then();
    }
  }, [uploadedFileId]);

  /**
   * 5단계: 다운로드 완료 후 파일 처리
   * blob 데이터를 base64로 변환하여 미리보기에 추가
   * 다음 파일이 있으면 연속으로 다운로드 처리
   */
  useEffect(() => {
    if (uploadedFileId && downFileApi.isError) {
      if (currentDownloadFile) appendPersistedFile(currentDownloadFile);
      moveToNextDownloadFile();
      return;
    }

    if (uploadedFileId && downFileApi.isSuccess) {
      const thumbnailBlob = downFileApi.data?.data || downFileApi.data;
      if (!(thumbnailBlob instanceof Blob) || thumbnailBlob.size === 0) {
        if (currentDownloadFile) appendPersistedFile(currentDownloadFile);
        moveToNextDownloadFile();
        return;
      }

      blobToBase64(thumbnailBlob)
        .then((base64) => {
          if (currentDownloadFile) {
            appendPersistedFile(currentDownloadFile, base64);
          }
        })
        .finally(moveToNextDownloadFile);
    }
  }, [downFileApi.isError, downFileApi.isSuccess, downFileApi.data]);

  // == 업로드 된 파일 다운로드하여 view 처리 기능 Block ==
  // ========================================================================================================= //

  if (auth && !can) return fallback;

  return (
    <div style={{ width: '100%', textAlign: 'center' }}>
      {/* 드래그 앤 드롭 영역 */}
      <div
        {...getRootProps({
          className: 'dropzone',
          onClick: customClickHandler ? handleCustomClick : undefined, // 커스텀 핸들러가 있으면 덮어쓰기
        })}
        style={{
          border: `1px solid ${error ? 'var(--color-error)' : 'var(--color-border)'}`,
          borderRadius: '4px',
          padding: '20px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          backgroundColor: disabled
            ? 'var(--color-gray-100)'
            : 'var(--color-white)',
        }}
      >
        {/* 파일 미리보기 영역 */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            gap: '5px',
          }}
        >
          {thumbs}
        </div>
        <input {...getInputProps()} />
        {/* 파일이 없을 때 표시되는 안내 영역 */}
        {files.filter((file) => file.deletedYn === 'N').length === 0 ? (
          <Flex column align='center' gap='8px'>
            <IconFile />
            <Text fontSize={14} color={'var(--color-gray-500)'}>
              {dragText || (
                <>
                  이곳을 클릭하거나, 파일을 드래그해 주세요
                  <br />
                  (파일 사이즈 최대 {maxSize / (1024 * 1024) || 10}MB)
                </>
              )}
            </Text>
          </Flex>
        ) : null}
      </div>

      {/* 도움말 텍스트 영역 */}
      {helpText && (
        <div
          style={{
            margin: '4px 0 0 4px',
            color: 'var(--color-gray-600)',
            fontSize: '12px',
            textAlign: 'left',
          }}
        >
          {helpTextCustom ||
            `${accept} 형식의 파일만 첨부 가능(파일 사이즈 최대 ${maxSize / (1024 * 1024) || 500}MB${maxCnt > 1 ? `, ${maxCnt}개 까지 첨부 가능` : ''})`}
        </div>
      )}

      {/* 에러 메시지 영역 */}
      {error && (
        <div
          style={{
            margin: '4px 0 0 4px',
            color: 'var(--color-error)',
            fontSize: '12px',
            textAlign: 'left',
          }}
        >
          {error}
        </div>
      )}

      {/* 업로드 버튼 (현재 주석 처리됨) */}
      {/* <Button
        type='primary'
        disabled={
          files.filter((file) => file.deletedYn === 'N').length === 0 ||
          disabled
        }
        style={{ marginTop: '20px' }}
        onClick={() => alert('업로드 완료!')}
      >
        업로드
      </Button> */}
    </div>
  );
};

export default FileUploadWithPreview;
