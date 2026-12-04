import styled from 'styled-components';

/**
 * PageTab 스타일 컴포넌트
 * 순수 styled-components로 구현 (className 사용 안함)
 */

export const PageTabContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  height: 100%;
`;

export const ItemListWrap = styled.div`
  flex: none;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

export const ItemListOuter = styled.div`
  flex: 1;
  position: relative;
  height: 36px;
`;

export const ItemList = styled.ul`
  position: absolute;
  inset: 0;
  padding-right: 30px;
  display: flex;
  align-items: center;
`;

export const TabItem = styled.li<{
  $isActive: boolean;
  $nextIsActive?: boolean;
}>`
  position: relative;
  min-width: 90px;
  max-width: 206px;
  flex: 1 1 0;
  height: 36px;
  background-color: ${(props) =>
    props.$isActive ? 'var(--color-gray-100)' : 'var(--color-gray-200)'};
  border-radius: ${(props) => (props.$isActive ? '8px 8px 0 0' : '0')};
  border: ${(props) =>
    props.$isActive ? '1px solid var(--color-gray-300)' : '0'};
  border-bottom: 0;
  justify-content: center;
  line-height: 1;

  &:before {
    content: '';
    width: 1px;
    height: 14px;
    background: var(--color-gray-400);
    display: ${(props) =>
      props.$isActive || props.$nextIsActive ? 'none' : 'block'};
    position: absolute;
    right: 0;
    top: 30%;
  }

  &:after {
    content: '';
    width: 100%;
    height: 2px;
    background: var(--color-gray-100);
    display: ${(props) => (props.$isActive ? 'block' : 'none')};
    position: absolute;
    left: 0;
    bottom: -1px;
    z-index: 2;
  }
  &:last-of-type {
    &:before {
      display: none;
    }
  }

  button {
    height: 100%;
  }
`;

export const TabButton = styled.button<{ $isActive: boolean }>`
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  //  padding: 0 clamp(15px, 1vw, 20px) 0 clamp(8px, 1vw, 8px);
  padding: ${(props) => (props.$isActive ? '0 32px' : '0 32px 0 20px')};

  > span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    margin-right: 8px;
  }

  &:after {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--color-main-600);
    display: ${(props) => (props.$isActive ? 'block' : 'none')};
    position: absolute;
    left: 20px;
    top: 15px;
    z-index: 2;
    border-radius: 50%;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  width: 32px;
  height: 22px;
  color: #99b2c6;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const CloseAllButton = styled.button`
  width: 89px;
  height: 26px;
  margin-right: 10px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--color-white);
  background: var(--color-gray-600);
  border-radius: 4px;
`;

export const ContentWrap = styled.div`
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  position: relative;
  background-color: var(--color-white);
  border-radius: 0 15px 15px 0;
`;

export const Content = styled.div<{ $isActive: boolean }>`
  min-height: 100%;
  height: auto;
  padding: 24px;
  border-top: 1px solid var(--color-gray-300);
  background-color: var(--color-gray-100);
  position: absolute;
  inset: 0;
  z-index: ${(props) => (props.$isActive ? '1' : '0')};
  visibility: ${(props) => (props.$isActive ? 'visible' : 'hidden')};
  overflow-y: auto;
  overflow-x: hidden;

  /* 스크롤바 스타일 */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: var(--color-white);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--color-gray-400);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-gray-500);
  }

  /* Firefox 스크롤바 스타일 */
  scrollbar-width: thin;
  scrollbar-color: var(--color-gray-400) var(--color-white);
`;
