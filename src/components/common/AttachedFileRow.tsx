import IconButton from '@/components/common/IconButton';
import { FileItem } from '@/components/common/FileUpload';
import IconClose from '@/components/icons/close';
import Flex from '@/components/layout/containers/Flex';

type AttachedFileRowProps = {
  fileName: string;
  onRemove: () => void;
  disabled?: boolean;
  onClick?: () => void;
  previewFileNo?: string;
};

const AttachedFileRow = ({
  fileName,
  onRemove,
  disabled = false,
  onClick,
  previewFileNo,
}: AttachedFileRowProps): JSX.Element => (
  <Flex gap='8px' align='center'>
    <FileItem fileName={fileName} onClick={onClick} previewFileNo={previewFileNo} />
    <IconButton
      onClick={onRemove}
      disabled={disabled}
      title='삭제'
      aria-label={`${fileName} 삭제`}
    >
      <IconClose width='22px' height='22px' color='var(--color-gray-500)' />
    </IconButton>
  </Flex>
);

export default AttachedFileRow;
