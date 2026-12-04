import { ReactNode } from 'react';
import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import styled from 'styled-components';

interface DeterminationResultProps {
  isTarget: boolean; // 중대재해처벌법 적용 대상 여부
  isInsufficientInfo: boolean; // 정보 불충분 여부 (판정 불가)
  insufficientInfoText: ReactNode; // 정보 불충분 시 표시할 텍스트
  targetText: ReactNode; // 대상일 때 표시할 텍스트
  notTargetText: ReactNode; // 대상 아닐 때 표시할 텍스트
  noteText?: string; // 하단 참고 문구
}

const DeterminationResult = ({
  isTarget,
  isInsufficientInfo,
  insufficientInfoText,
  targetText,
  notTargetText,
  noteText,
}: DeterminationResultProps) => {
  return (
    <ResultBox column gap='12px'>
      <Result>
        <Text
          type='subTitle'
          tag='p'
          weight='semibold'
          align='center'
          color='var(--color-main-500) !important'
        >
          {(() => {
            if (isInsufficientInfo) return insufficientInfoText;
            if (isTarget) return targetText;
            return notTargetText;
          })()}
        </Text>
      </Result>
      {noteText && <Text color='var(--color-gray-600)'>{noteText}</Text>}
    </ResultBox>
  );
};

export default DeterminationResult;

const ResultBox = styled(Flex)`
  width: 100%;
  border-radius: 4px;
  border: 1px solid var(--color-gray-400);
  padding: 24px;
`;

const Result = styled.div`
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  background-color: var(--color-main-100);
`;
