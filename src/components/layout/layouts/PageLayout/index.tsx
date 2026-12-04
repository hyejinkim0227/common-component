import type { ReactNode } from 'react';
import styled from 'styled-components';

import PageTitle, { type PageTitleProps } from '@/components/layout/navigation/PageTitle';

export interface PageLayoutProps extends PageTitleProps {
  /** 콘텐츠 영역. 보통 PageContents로 1단·2단·필터형 배치를 만듭니다. */
  children?: ReactNode;
  className?: string;
}

/**
 * 페이지 콘텐츠 영역: 제목 영역 + 콘텐츠.
 * 남은 높이를 모두 채우므로, 안의 패널이 화면 아래까지 늘어납니다.
 */
export default function PageLayout({ children, className, ...titleProps }: PageLayoutProps) {
  return (
    <Wrap className={className}>
      <PageTitle {...titleProps} />
      <Body>{children}</Body>
    </Wrap>
  );
}

const Wrap = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
  padding: 32px;
  background-color: var(--color-gray-100);
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
`;
