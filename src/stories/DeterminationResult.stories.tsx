import DeterminationResult from '@/components/common/DeterminationResult';

export default {
  id: 'common-determinationresult',
  title: 'common/상태·정보/DeterminationResult',
  component: DeterminationResult,
  parameters: {
    docs: {
      description: {
        component: `
- 중대재해처벌법 적용 대상 여부 판정 결과를 표시하는 컴포넌트입니다.
- \`isInsufficientInfo\`가 true이면 판정 불가 메시지를 표시합니다.
- \`isTarget\`으로 대상/비대상을 구분합니다.

\`\`\`
import DeterminationResult from '@/components/common/DeterminationResult';
\`\`\`
`,
      },
    },
  },
};

export const Target = () => (
  <DeterminationResult
    isTarget={true}
    isInsufficientInfo={false}
    insufficientInfoText='정보가 불충분하여 판정이 불가합니다.'
    targetText='중대재해처벌법 적용 대상입니다.'
    notTargetText='중대재해처벌법 적용 대상이 아닙니다.'
    noteText='※ 본 판정 결과는 입력된 정보를 기반으로 산출된 결과입니다.'
  />
);
Target.parameters = {
  docs: {
    description: {
      story: '적용 대상인 경우입니다.',
    },
  },
};

export const NotTarget = () => (
  <DeterminationResult
    isTarget={false}
    isInsufficientInfo={false}
    insufficientInfoText='정보가 불충분하여 판정이 불가합니다.'
    targetText='중대재해처벌법 적용 대상입니다.'
    notTargetText='중대재해처벌법 적용 대상이 아닙니다.'
    noteText='※ 본 판정 결과는 입력된 정보를 기반으로 산출된 결과입니다.'
  />
);
NotTarget.parameters = {
  docs: {
    description: {
      story: '적용 대상이 아닌 경우입니다.',
    },
  },
};

export const InsufficientInfo = () => (
  <DeterminationResult
    isTarget={false}
    isInsufficientInfo={true}
    insufficientInfoText='정보가 불충분하여 판정이 불가합니다.'
    targetText='중대재해처벌법 적용 대상입니다.'
    notTargetText='중대재해처벌법 적용 대상이 아닙니다.'
    noteText='※ 필수 항목을 모두 입력하면 판정 결과를 확인할 수 있습니다.'
  />
);
InsufficientInfo.parameters = {
  docs: {
    description: {
      story: '정보 불충분으로 판정이 불가한 경우입니다.',
    },
  },
};

export const NoNote = () => (
  <DeterminationResult
    isTarget={true}
    isInsufficientInfo={false}
    insufficientInfoText='정보가 불충분하여 판정이 불가합니다.'
    targetText='중대재해처벌법 적용 대상입니다.'
    notTargetText='중대재해처벌법 적용 대상이 아닙니다.'
  />
);
NoNote.parameters = {
  docs: {
    description: {
      story: 'noteText 없이 표시하는 경우입니다.',
    },
  },
};
