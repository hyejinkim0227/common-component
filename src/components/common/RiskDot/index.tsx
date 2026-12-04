import styled from 'styled-components';

/**
 * 위험도 표시용 색상 점 (근로자 위험도 요약 등에서 라벨 앞에 붙는 작은 원)
 */
const RiskDot = styled.span<{ $color: string }>`
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
  margin-bottom: 1px;
`;

export default RiskDot;
