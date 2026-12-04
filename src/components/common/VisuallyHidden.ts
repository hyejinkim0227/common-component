import styled, { css } from 'styled-components';

/**
 * 화면에는 보이지 않지만 스크린리더에는 읽히는 요소.
 * <caption>처럼 시각 디자인을 해치지 않으면서 표 제목 등을 제공할 때 사용.
 */
const visuallyHiddenStyle = css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const VisuallyHidden = styled.span`
  ${visuallyHiddenStyle}
`;

export const VisuallyHiddenCaption = styled.caption`
  ${visuallyHiddenStyle}
`;
