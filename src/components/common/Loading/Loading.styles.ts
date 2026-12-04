import styled, { keyframes } from 'styled-components';

// 회전 애니메이션
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;
// 스피너를 감싸는 컨테이너 (부모 요소 내에서 정렬)
export const LoadingLayer = styled.div`
  position: absolute; /* 부모 요소 기준 */
  display: block;
  width: 100%; /* 부모 크기에 맞춤 */
  height: 100%;
  background-color: var(--color-white);
  z-index: 10;
`;

// 스피너를 감싸는 컨테이너 (부모 요소 내에서 정렬)
export const SpinnerContainer = styled.div`
  position: relative; /* 부모 요소 기준 */
  width: 100%; /* 부모 크기에 맞춤 */
  height: 100%;
`;

// 공통 스피너 스타일
export const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid var(--color-primary);
  border-bottom-color: transparent;
  border-radius: 50%;
  animation: ${spin} 1.2s linear infinite;
`;

// 공통 스피너 스타일
export const SpinnerWrap = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
`;
