/**
 * 파일 업로드 컴포넌트 (MUI 기반)
 *
 * @param {number} maxSize - 파일 최대 크기 (bytes), 기본 5MB
 * @param {number} maxCnt - 업로드 가능한 최대 파일 개수
 * @param {boolean} disabled - 버튼 비활성화 여부
 * @param {string} placeholder - 안내문구 커스텀 텍스트
 * @param {boolean} showFileExtensions - 확장자 표시 여부
 * @param {string} accept - 허용 파일 형식 (e.g. '.pdf,.jpg')
 */
import { useEffect, useRef, useState } from 'react';

import clipIcon from '@/assets/icons/icon_clip.svg';
import deleteIcon from '@/assets/icons/icon_delete.svg';
import downloadIcon from '@/assets/icons/icon_download.svg';
import previewIcon from '@/assets/icons/icon_preview.svg';
import { isPreviewableFile, useFilePreview } from '@/hooks/useFilePreview';
import Button from '@/components/common/Button';
import Text from '@/components/common/Text';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps, FileNameProps } from '@/types/components';

import { notify } from '../Toast';
import { mergeSelectedFiles } from './mergeFiles';
import {
  FileActionIcons,
  FileIconButton,
  FileItemList,
  FileItemRow,
  FileItemText,
  FileItemWrap,
  Message,
  StyledFileItem,
} from './styled.FileUpload';

const formatFileSizeMb = (size: number) => {
  const sizeMb = size / (1024 * 1024);
  return Number.isInteger(sizeMb) ? `${sizeMb}MB` : `${sizeMb.toFixed(1)}MB`;
};

export const FileItem = ({
  fileName,
  onClick,
  previewFileNo,
}: FileNameProps) => {
  const { openFilePreview } = useFilePreview();

  const handleClickItem = () => {
    onClick?.();
  };

  // 이미지/문서 분기는 openFilePreview(공용 훅) 한 곳에서 처리한다
  const handleClickPreview = () => {
    if (!previewFileNo) return;
    openFilePreview(previewFileNo, fileName);
  };

  // 첨부 목록이 세로 flex인 화면에서도 아이콘이 파일명과 같은 줄에 오도록 가로로 묶는다
  return (
    <FileItemRow>
      <StyledFileItem onClick={handleClickItem} title={fileName}>
        <img src={clipIcon} alt='첨부파일' />
        <FileItemText ellipsis={1} $download={!!onClick}>
          {fileName}
        </FileItemText>
      </StyledFileItem>
      <FileActionIcons>
        {previewFileNo && isPreviewableFile(fileName) && (
          <FileIconButton
            type='button'
            title='미리보기'
            aria-label={`${fileName} 미리보기`}
            onClick={handleClickPreview}
          >
            <img src={previewIcon} alt='미리보기' />
          </FileIconButton>
        )}
        {onClick && (
          <FileIconButton
            type='button'
            title='다운로드'
            aria-label={`${fileName} 다운로드`}
            onClick={handleClickItem}
          >
            <img src={downloadIcon} alt='다운로드' />
          </FileIconButton>
        )}
      </FileActionIcons>
    </FileItemRow>
  );
};

interface FileUploadProps extends AuthOptionalProps {
  maxSize?: number;
  maxTotalSize?: number;
  maxCnt?: number;
  disabled?: boolean;
  accept?: string;
  placeholder?: string;
  error?: string;
  onChangeFileData?: (files: File[]) => void;
  defaultFiles?: File[];
  placeholderColor?: string;
}

const FileUpload = ({
  maxSize = 500 * 1024 * 1024,
  maxTotalSize,
  maxCnt = 5,
  disabled = false,
  accept = '.xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.hwp,.txt,.jpg,.jpeg,.png,.dwg',
  placeholder = `${accept.replace(/\./g, '').replace(/,/g, ', ')} 형식의 파일만 첨부 가능(파일 사이즈 최대 ${maxSize / (1024 * 1024) || 500}MB${maxCnt > 1 ? `, ${maxCnt}개 까지 첨부 가능` : ''})`,
  error,
  onChangeFileData,
  defaultFiles = [], // 파일선택 버튼 아래 보여질 파일 목록
  auth,
  fallback = null,
  placeholderColor = 'var(--color-placeholder)',
}: FileUploadProps) => {
  const { can } = useAuthority(auth);

  const inputRef = useRef<HTMLInputElement>(null);
  const defaultFilesInitialized = useRef(false);
  // 서버에서 받은 기존 파일은 name 대신 origFileName을 가질 수 있습니다.
  const [files, setFiles] = useState<(File & { origFileName?: string })[]>([]);

  //파일 업로드
  const handleClickFileButton = () => {
    inputRef.current?.click();
  };

  // 파일 형식 체크 핸들러
  const handleFileType = (selectedFiles: File[]) => {
    // accept 문자열을 배열로 변환
    const acceptedExtensions = accept
      .split(',')
      .map((ext) => ext.trim().toLowerCase());

    // 선택된 파일 중 허용되지 않은 확장자가 하나라도 있는 경우
    return selectedFiles.some((file) => {
      const fileName = file.name.toLowerCase();
      const fileExtension = `.${fileName.split('.').pop()}`;

      return !acceptedExtensions.includes(fileExtension);
    });
  };

  // 파일 선택 핸들러
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (!selectedFiles.length) return;

    // 등록할 파일이 accept 조건에 부합한지 확인 ( trus : 부합하지 않음, false : 부합함 )
    if (handleFileType(selectedFiles)) {
      return notify('error', '파일 양식을 다시 확인해 주세요.');
    }

    const overSizeFiles = selectedFiles.filter((file) => file.size > maxSize);
    if (overSizeFiles.length > 0) {
      notify(
        'error',
        `파일 사이즈를 확인해 주세요 (최대 ${formatFileSizeMb(maxSize)})`,
      );
    }

    setFiles((prev) => {
      const { files: nextFiles, totalSizeExceeded } = mergeSelectedFiles(
        prev,
        selectedFiles,
        { maxCnt, maxSize, maxTotalSize },
      );

      if (totalSizeExceeded) {
        notify(
          'error',
          `파일 전체 사이즈를 확인해 주세요 (최대 ${maxTotalSize / (1024 * 1024)}MB)`,
        );
      }

      return nextFiles;
    });

    // 같은 파일 다시 선택 가능하도록 초기화
    event.target.value = null;
  };

  // 파일 삭제 핸들러
  const handleDelete = (index: number) => {
    if (disabled) return;
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (!onChangeFileData) return;
    onChangeFileData(files);
  }, [files]);

  // 등록한 파일 존재시 files에 세팅됨 ( onChangeFileData 함수도 실행되니 주의 )
  useEffect(() => {
    if (
      defaultFiles &&
      defaultFiles.length > 0 &&
      !defaultFilesInitialized.current
    ) {
      defaultFilesInitialized.current = true;
      setFiles(defaultFiles);
    }
  }, [defaultFiles]);

  if (auth && !can) return fallback;

  return (
    <>
      <Button disabled={disabled} onClick={() => handleClickFileButton()}>
        파일 첨부
      </Button>
      <input
        ref={inputRef}
        type='file'
        accept={accept}
        multiple
        hidden
        onChange={handleFileChange}
      />

      {/* 안내 문구 */}

      {placeholder && (
        <Message>
          <Text type='small' color={placeholderColor}>
            {placeholder}
          </Text>
        </Message>
      )}
      {error && (
        <Message>
          <Text type='small' color='error'>
            {error}
          </Text>
        </Message>
      )}

      {/* 파일 목록 */}
      {files.length > 0 && (
        <FileItemList>
          {files.map((file, index) => (
            <FileItemWrap key={`${file.name || file?.origFileName}_${index}`}>
              <FileItem fileName={file.name || file?.origFileName} />
              <button
                disabled={disabled}
                onClick={() => handleDelete(index)}
                title='파일 삭제'
                aria-label={`${file.name || file?.origFileName || '파일'} 삭제`}
              >
                <img src={deleteIcon} alt='삭제' />
              </button>
            </FileItemWrap>
          ))}
        </FileItemList>
      )}
    </>
  );
};

export default FileUpload;
