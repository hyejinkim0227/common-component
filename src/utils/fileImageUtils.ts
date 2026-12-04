import type { FileResponse } from '@/types/api';

export type ImageFileLike = Pick<
  FileResponse,
  'fileName' | 'origFileName' | 'fileType' | 'thumbFileType' | 'imageYn'
> & {
  name?: string;
  file?: File | ImageFileLike;
};

export const IMAGE_EXTENSIONS = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'webp',
  'svg',
  'heic',
  'heif',
];

export const getFileExtension = (fileName?: string): string =>
  fileName?.split('.').pop()?.toLowerCase() ?? '';

export const isImageFile = (file?: ImageFileLike | null): boolean => {
  if (!file) return false;
  if (file.imageYn === 'Y') return true;
  if (file.fileType?.startsWith('image/')) return true;
  if (file.thumbFileType?.startsWith('image/')) return true;
  if (file.file instanceof File && file.file.type.startsWith('image/')) {
    return true;
  }

  const fileName =
    file.origFileName || file.fileName || file.name || file.file?.name;
  const extension = getFileExtension(fileName);
  return IMAGE_EXTENSIONS.includes(extension);
};
