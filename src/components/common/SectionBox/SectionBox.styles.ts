import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  border-radius: 4px;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-400);
`;

export const TitleArea = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-radius: 4px 4px 0 0;
  border-bottom: 1px solid var(--color-gray-400);
  background-color: var(--color-gray-100);
`;

export const ContentArea = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
`;

export const DescBox = styled.div`
  width: 100%;
  padding: 20px;
  background-color: var(--color-gray-100);
  border-radius: 8px;
`;

export const DescList = styled.ul<{ $columns?: number }>`
  margin: 0;
  padding: 0;
  list-style: none;
  ${({ $columns }) =>
    $columns && $columns > 1
      ? `
    display: flex;
    flex-wrap: wrap;
    column-gap: 24px;
  `
      : ''}

  li {
    color: var(--color-gray-800);
    text-indent: -18px;
    padding-left: 18px;
    line-height: 1.3;
    ${({ $columns }) =>
      $columns && $columns > 1
        ? `
      width: calc((100% - ${24 * ($columns - 1)}px) / ${$columns});
    `
        : ''}
  }
`;
