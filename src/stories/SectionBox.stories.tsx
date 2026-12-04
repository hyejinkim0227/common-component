import SectionBox from '@/components/common/SectionBox';

export default {
  id: 'common-sectionbox',
  title: 'layout/SectionBox',
  component: SectionBox,
  parameters: {
    docs: {
      description: {
        component: `
- 섹션 단위 콘텐츠를 감싸는 레이아웃 컴포넌트입니다.
- \`title\`로 섹션 제목을, \`result\`로 우측 보조 텍스트를 표시합니다.
- \`SectionBox.DescBox\`, \`SectionBox.DescList\`를 함께 사용할 수 있습니다.

\`\`\`
import SectionBox from '@/components/common/SectionBox';
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '섹션 상단에 표시될 제목입니다.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    result: {
      control: 'text',
      description: '제목 우측에 표시될 보조 텍스트입니다.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    children: {
      control: false,
      description: '섹션 내부 콘텐츠입니다.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
};

export const Default = () => (
  <SectionBox title='섹션 제목'>
    <p>섹션 내부 콘텐츠입니다.</p>
  </SectionBox>
);
Default.parameters = {
  docs: {
    description: {
      story: '제목과 내용을 가진 기본 섹션입니다.',
    },
  },
};

export const WithResult = () => (
  <SectionBox title='점검 결과' result='총 5건'>
    <p>점검 항목 내용입니다.</p>
  </SectionBox>
);
WithResult.parameters = {
  docs: {
    description: {
      story: 'result prop으로 제목 우측에 보조 텍스트를 표시합니다.',
    },
  },
};

export const NoTitle = () => (
  <SectionBox>
    <p>제목 없이 콘텐츠만 있는 섹션입니다.</p>
  </SectionBox>
);
NoTitle.parameters = {
  docs: {
    description: {
      story: 'title 없이 콘텐츠만 있는 경우입니다.',
    },
  },
};

export const WithDescBox = () => (
  <SectionBox title='안내 사항'>
    <SectionBox.DescBox>
      <SectionBox.DescList>
        <li>첫 번째 안내 항목입니다.</li>
        <li>두 번째 안내 항목입니다.</li>
        <li>세 번째 안내 항목입니다.</li>
      </SectionBox.DescList>
    </SectionBox.DescBox>
  </SectionBox>
);
WithDescBox.parameters = {
  docs: {
    description: {
      story: 'DescBox와 DescList를 사용한 안내 목록 예시입니다.',
    },
  },
};

export const WithDescListColumns = () => (
  <SectionBox title='2열 목록'>
    <SectionBox.DescBox>
      <SectionBox.DescList columns={2}>
        <li>항목 1</li>
        <li>항목 2</li>
        <li>항목 3</li>
        <li>항목 4</li>
      </SectionBox.DescList>
    </SectionBox.DescBox>
  </SectionBox>
);
WithDescListColumns.parameters = {
  docs: {
    description: {
      story: 'columns prop으로 목록을 다열로 표시합니다.',
    },
  },
};
