import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';

import Box from '@/components/layout/containers/Box';
import PageLayout from '@/components/layout/layouts/PageLayout';
import PageContents from '@/components/layout/navigation/PageContents';

const breadcrumb = [
  { name: 'Home', path: '/' },
  { name: '운영관리', path: '/operation' },
  { name: '메뉴관리', path: '/operation/menu' },
];

const guides = [
  '안내문구 영역입니다. 화면을 사용하는 방법이나 주의할 점을 짧게 적습니다.',
  '안내문구는 최대 2줄로 합니다.',
];

const meta = {
  id: 'layout-pagelayout',
  title: 'layout/PageLayout',
  component: PageLayout,
  parameters: {
    fullBleed: true,
    /** Docs에서 1440px 화면 전체가 보이도록 축소합니다. */
    designWidth: 1440,
    designHeight: 900,
    docs: {
      description: {
        component: `
- 페이지 콘텐츠 영역의 기본 틀입니다. 제목 영역(제목, 오른쪽 경로, 안내문구)과 콘텐츠를 배치합니다.
- 콘텐츠 배치는 기존 \`PageContents\`를 사용합니다. \`ratio\`로 2단 비율을, \`top\`으로 필터(조회) 영역을 만듭니다.
- 남은 높이를 모두 채우므로, 부모가 세로 flex이면 패널이 화면 아래까지 늘어납니다.

\`\`\`
import PageLayout from '@/components/layout/layouts/PageLayout';
import PageContents from '@/components/layout/navigation/PageContents';

<PageLayout title='메뉴관리' breadcrumb={breadcrumb} guides={['안내문구']}>
  <PageContents ratio={['386px', 1]}>
    <Box>왼쪽</Box>
    <Box>오른쪽</Box>
  </PageContents>
</PageLayout>
\`\`\`
        `,
      },
    },
  },
  decorators: [
    (Story) => (
      <Screen>
        <Story />
      </Screen>
    ),
  ],
  args: { title: '메뉴관리', breadcrumb, guides },
  argTypes: {
    title: { control: 'text', description: '페이지 제목' },
    titleTag: { control: 'inline-radio', options: ['h1', 'h2'], description: '제목 태그' },
    breadcrumb: { description: '제목 오른쪽 경로. 마지막 항목이 현재 페이지입니다.' },
    guides: { description: "안내문구. 항목마다 한 줄씩 '·'와 함께 표시됩니다." },
    children: { control: false, description: '콘텐츠 영역 (보통 PageContents)' },
  },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneColumn: Story = {
  name: '1단 페이지',
  render: (args) => (
    <PageLayout {...args}>
      <PageContents>
        <Box>콘텐츠 영역</Box>
      </PageContents>
    </PageLayout>
  ),
};

export const TwoColumn: Story = {
  name: '2단 페이지_기본형',
  parameters: {
    docs: { description: { story: '왼쪽은 386px로 고정되고 오른쪽이 남은 너비를 채웁니다.' } },
  },
  render: (args) => (
    <PageLayout {...args}>
      <PageContents ratio={['386px', 1]}>
        <Box>왼쪽 (386px)</Box>
        <Box>오른쪽</Box>
      </PageContents>
    </PageLayout>
  ),
};

export const Half: Story = {
  name: '2단 페이지_절반형',
  parameters: {
    docs: { description: { story: '두 영역이 같은 너비로 나뉩니다.' } },
  },
  render: (args) => (
    <PageLayout {...args}>
      <PageContents ratio={[1, 1]}>
        <Box>왼쪽</Box>
        <Box>오른쪽</Box>
      </PageContents>
    </PageLayout>
  ),
};

export const Filter: Story = {
  name: '2단 페이지_필터형',
  parameters: {
    docs: {
      description: {
        story: '위쪽 필터(조회) 영역은 내용 높이만큼, 아래 목록 영역이 남은 높이를 채웁니다.',
      },
    },
  },
  render: (args) => (
    <PageLayout {...args}>
      <PageContents top={<FilterArea>필터 영역</FilterArea>}>
        <Box>목록 영역</Box>
      </PageContents>
    </PageLayout>
  ),
};

export const WithoutGuides: Story = {
  name: '안내문구 없음',
  args: { guides: undefined },
  render: (args) => (
    <PageLayout {...args}>
      <PageContents ratio={['386px', 1]}>
        <Box>왼쪽</Box>
        <Box>오른쪽</Box>
      </PageContents>
    </PageLayout>
  ),
};

const Screen = styled.div`
  display: flex;
  flex-direction: column;
  min-height: var(--story-vh, 100vh);
`;

/** 필터 영역 샘플 (Figma 기준 높이 210px) */
const FilterArea = styled(Box)`
  min-height: 210px;
`;
