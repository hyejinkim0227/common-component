import styled from 'styled-components';

/**
 * 헤더 드롭다운(위치·알림·도움말·더보기) 공통 스타일.
 * Figma: 너비 386px, 위아래 8px 여백, 항목 좌우 24px, 항목 사이 1px 구분선.
 */
export const DropdownPanel = styled.div`
  width: min(386px, calc(100vw - 32px));
  padding: 8px 0;
  color: var(--text-base);
`;

export const DropdownTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-gray-300);

  h2 {
    flex: 1;
    margin: 0;
    color: var(--color-title);
    font-size: var(--font-size-subTitle);
    font-weight: 600;
    line-height: 1.5;
  }

  em {
    font-style: normal;
    color: var(--color-primary);
  }
`;

export const DropdownList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;

  > li {
    padding: 0 24px;
  }

  > li > * {
    border-bottom: 1px solid var(--color-gray-300);
  }

  > li:last-of-type > * {
    border-bottom: 0;
  }
`;

/** 목록 항목 안쪽 (위아래 20px, 구분선은 DropdownList가 적용) */
export const DropdownItem = styled.button<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 20px 0;
  text-align: left;
  font-size: var(--font-size);
  line-height: 1.3;
  color: ${({ $active }) => ($active ? 'var(--color-primary)' : 'inherit')};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  &:hover {
    color: var(--color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: -2px;
  }
`;

export const DropdownFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 24px 24px 16px;
  border-top: 1px solid var(--color-gray-300);

  button {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--color-primary);
    font-size: var(--font-size);
    font-weight: 600;
    line-height: 1.3;
  }
`;
