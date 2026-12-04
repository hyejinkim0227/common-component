import type { MouseEvent } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import styled, { css } from 'styled-components';

import IconArrow from '@/components/icons/arrows';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbProps {
  /** useBreadcrumb 훅이 반환하는 breadcrumb 배열. 마지막 항목이 현재 페이지입니다. */
  items: readonly BreadcrumbItem[];
  /** 스크린리더가 읽는 내비게이션 이름 */
  label?: string;
  /** 항목을 누를 때 호출됩니다. Router 밖에서 직접 이동을 처리할 때 사용합니다. */
  onNavigate?: (item: BreadcrumbItem, event: MouseEvent<HTMLAnchorElement>) => void;
  /** small: 페이지 제목 오른쪽에 쓰는 작은 크기 (12px, 현재 페이지는 primary 색상) */
  size?: 'medium' | 'small';
}

/**
 * 현재 페이지까지의 메뉴 경로를 표시합니다.
 * Router 안에서는 react-router의 Link로, 밖에서는 일반 링크로 이동합니다.
 */
export default function Breadcrumb({
  items,
  label = '현재 위치',
  onNavigate,
  size = 'medium',
}: BreadcrumbProps) {
  const inRouterContext = useInRouterContext();

  if (!items.length) return null;

  return (
    <nav aria-label={label}>
      <List $size={size}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <Entry key={`${item.path}-${index}`}>
              {index > 0 && (
                <IconArrow
                  type='next'
                  width={size === 'small' ? '16px' : '14px'}
                  height={size === 'small' ? '16px' : '14px'}
                  color={size === 'small' ? 'var(--color-gray-800)' : 'var(--color-gray-500)'}
                />
              )}
              {isCurrent ? (
                <Current aria-current='page'>{item.name}</Current>
              ) : inRouterContext ? (
                <RouterLink
                  to={item.path}
                  onClick={(event) => onNavigate?.(item, event)}
                >
                  {item.name}
                </RouterLink>
              ) : (
                <Anchor
                  href={item.path}
                  onClick={(event) => {
                    if (!onNavigate) return;
                    event.preventDefault();
                    onNavigate(item, event);
                  }}
                >
                  {item.name}
                </Anchor>
              )}
            </Entry>
          );
        })}
      </List>
    </nav>
  );
}

const List = styled.ol<{ $size: 'medium' | 'small' }>`
  --breadcrumb-gap: ${({ $size }) => ($size === 'small' ? '2px' : '4px')};
  --breadcrumb-link: ${({ $size }) =>
    $size === 'small' ? 'var(--color-gray-800)' : 'var(--color-gray-700)'};
  --breadcrumb-current: ${({ $size }) =>
    $size === 'small' ? 'var(--color-primary)' : 'var(--color-title)'};

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--breadcrumb-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: ${({ $size }) => ($size === 'small' ? 'var(--font-size-small)' : 'var(--font-size)')};
  line-height: ${({ $size }) => ($size === 'small' ? 1.3 : 1.5)};
`;

const Entry = styled.li`
  display: inline-flex;
  align-items: center;
  gap: var(--breadcrumb-gap);
  min-width: 0;

  svg {
    flex-shrink: 0;
  }
`;

const linkStyle = css`
  color: var(--breadcrumb-link);
  text-decoration: none;
  border-radius: 2px;

  &:hover {
    color: var(--color-primary);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;

const RouterLink = styled(Link)`
  ${linkStyle}
`;

const Anchor = styled.a`
  ${linkStyle}
`;

const Current = styled.span`
  color: var(--breadcrumb-current);
  font-weight: 600;
`;
