import type { MouseEvent, ReactNode } from 'react';
import styled from 'styled-components';

import Breadcrumb, { type BreadcrumbItem } from './Breadcrumb';

export interface PageTitleProps {
  /** 페이지 제목 */
  title: ReactNode;
  /** 제목 태그. 화면의 대표 제목이면 h1을 사용합니다. */
  titleTag?: 'h1' | 'h2';
  /** 제목 오른쪽에 표시할 경로. 마지막 항목이 현재 페이지입니다. */
  breadcrumb?: readonly BreadcrumbItem[];
  onNavigate?: (item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void;
  /** 제목 아래 안내문구. 항목마다 한 줄씩 '·'와 함께 표시되며, 최대 2줄을 권장합니다. */
  guides?: ReactNode[];
}

/** 페이지 제목 영역: 제목, 오른쪽 경로(Breadcrumb), 안내문구 */
export default function PageTitle({
  title,
  titleTag = 'h1',
  breadcrumb,
  onNavigate,
  guides,
}: PageTitleProps) {
  return (
    <TitleArea>
      <TitleRow>
        <Title as={titleTag}>{title}</Title>
        {breadcrumb?.length ? (
          <BreadcrumbSlot>
            <Breadcrumb items={breadcrumb} onNavigate={onNavigate} size='small' />
          </BreadcrumbSlot>
        ) : null}
      </TitleRow>
      {guides?.length ? (
        <Guides>
          {guides.map((guide, index) => (
            <li key={index}>{guide}</li>
          ))}
        </Guides>
      ) : null}
    </TitleArea>
  );
}

const TitleArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const Title = styled.h1`
  margin: 0;
  font-size: var(--font-size-title);
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-title);
`;

const BreadcrumbSlot = styled.div`
  display: flex;
  flex: 1 1 0;
  justify-content: flex-end;
  min-width: 0;

  ol {
    justify-content: flex-end;
  }
`;

const Guides = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--font-size);
  line-height: 1.3;
  color: var(--color-gray-900);

  li {
    padding-left: 0.75em;
    text-indent: -0.75em;
  }

  li::before {
    content: '·';
    display: inline-block;
    width: 0.75em;
    text-indent: 0;
  }
`;
