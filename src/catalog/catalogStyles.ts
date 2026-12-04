import styled from 'styled-components';

export const CatalogPage = styled.main`
  max-width: 1140px;
  margin-inline: auto;
  padding: clamp(0px, 2vw, 20px);
  color: var(--color-font);
  font-family: var(--font-family);
`;

export const CatalogHeader = styled.header`
  display: flex;
  align-items: start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-bottom: 20px;

  h1 {
    margin: 0 0 6px;
    font-size: var(--font-size-xxlarge);
  }

  p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.5;
  }

  a {
    display: inline-block;
    color: var(--color-font);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  a:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 3px;
  }
`;

export const CatalogTools = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border-table);

  > :first-child {
    width: min(100%, 320px);
  }
`;
