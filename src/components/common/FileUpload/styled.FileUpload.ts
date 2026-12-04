import styled, { css } from 'styled-components';

import Flex from '@/components/layout/containers/Flex';
import Text from '@/components/common/Text';

const FileItemList = styled(Flex)`
  margin-top: 8px;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  width: 100%;
`;

const FileItemWrap = styled(Flex)`
  width: 100%;
  gap: 12px;
`;

const StyledFileItem = styled.button`
  display: inline-flex;
  gap: 4px;
  max-width: calc(100% - 30px);
  text-align: left;
`;
const Message = styled.div`
  margin-top: 4px;
`;

const FileItemRow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  min-width: 0;
`;

const FileActionIcons = styled.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

const FileIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  transition: background 0.15s;

  &:hover {
    background: var(--color-gray-100, #f1f3f7);
  }

  img {
    width: 18px;
    height: 18px;
    /* 텍스트 baseline 대비 아이콘이 떠 보이는 착시 보정 */
    transform: translateY(1px);
  }
`;

const FileItemText = styled(Text)`
  display: inline-block;
  max-width: calc(100% - 20px);
  margin-top: -2px;
  ${({ $download }) =>
    $download
      ? css`
          text-decoration: underline;
        `
      : css`
          pointer-events: none;
          cursor: default;
        `}
`;

export {
  StyledFileItem,
  Message,
  FileActionIcons,
  FileIconButton,
  FileItemList,
  FileItemRow,
  FileItemWrap,
  FileItemText,
};
