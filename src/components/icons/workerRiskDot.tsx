import styled, { keyframes } from 'styled-components';

type WorkerRiskLevel = '정상' | '주의' | '위험' | '기타';

interface Props {
  type: WorkerRiskLevel;
  width?: string;
  height?: string;
  /** 선택된 마커인지 여부 - true면 다단 동심원 글로우로 강조 표시 */
  selected?: boolean;
}

const TINT_BY_TYPE: Record<WorkerRiskLevel, { color: string; tint: [number, number, number]; haloTint?: [number, number, number]; haloColor?: string }> = {
  정상: { color: '#18FF66', tint: [0, 0.941176, 0.317647], haloTint: [0, 0.580392, 0.196078] },
  주의: { color: '#FC8D16', tint: [1, 0.34902, 0] },
  위험: { color: '#FF0015', tint: [1, 0, 0.082353] },
  기타: { color: '#242830', tint: [0.376471, 0.407843, 0.470588], haloColor: '#727A86' },
};

// ── 선택 상태 동심원 스타일: 타입별로 3번째(안쪽) 링 투명도와 중심 글로우 유무가 다르다 ──
const SELECTED_RING_OPACITY_BY_TYPE: Record<WorkerRiskLevel, [number, number, number]> = {
  정상: [0.2, 0.2, 0.3],
  주의: [0.2, 0.2, 0.2],
  위험: [0.2, 0.2, 0.2],
  기타: [0.2, 0.2, 0.2],
};

const KEY_BY_TYPE: Record<WorkerRiskLevel, string> = {
  정상: 'normal',
  주의: 'caution',
  위험: 'danger',
  기타: 'other',
};

const shadowMatrix = ([r, g, b]: [number, number, number]) =>
  `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 1 0`;

// ── 비선택 상태: 작은 글로우 ↔ 큰 글로우를 크로스페이드시켜 깜빡이는 것처럼 보이게 한다 ──
const blinkSmall = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;
const blinkLarge = keyframes`
  0%, 49% { opacity: 0; }
  50%, 100% { opacity: 1; }
`;

const BlinkWrap = styled.div<{ $width: string; $height: string }>`
  position: relative;
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    svg { animation: none !important; }
    svg:first-child { opacity: 1 !important; }
    svg:last-child { opacity: 0 !important; }
  }
`;

const SmallGlowLayer = styled.svg`
  animation: ${blinkSmall} 1.2s ease-in-out infinite;
`;

const LargeGlowLayer = styled.svg`
  animation: ${blinkLarge} 1.2s ease-in-out infinite;
`;

function SmallGlowDot({ type }: { type: WorkerRiskLevel }) {
  const { color, tint } = TINT_BY_TYPE[type];
  const filterId = `worker-risk-glow-sm-${KEY_BY_TYPE[type]}`;

  return (
    <SmallGlowLayer xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'>
      <g filter={`url(#${filterId})`}>
        <circle cx='12' cy='12' r='3' fill={color} shapeRendering='crispEdges' />
        <circle cx='12' cy='12' r='3.15' stroke='white' strokeOpacity='0.1' strokeWidth='0.3' shapeRendering='crispEdges' />
      </g>
      <defs>
        <filter id={filterId} x='5.69922' y='5.7002' width='12.6016' height='12.5996' filterUnits='userSpaceOnUse' colorInterpolationFilters='sRGB'>
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha' />
          <feOffset />
          <feGaussianBlur stdDeviation='1.5' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix type='matrix' values={shadowMatrix(tint)} />
          <feBlend mode='normal' in2='BackgroundImageFix' result={`effect1_${filterId}`} />
          <feBlend mode='normal' in='SourceGraphic' in2={`effect1_${filterId}`} result='shape' />
        </filter>
      </defs>
    </SmallGlowLayer>
  );
}

function LargeGlowDot({ type }: { type: WorkerRiskLevel }) {
  const { color, tint } = TINT_BY_TYPE[type];
  const key = KEY_BY_TYPE[type];
  const filterId = `worker-risk-glow-lg-${key}`;
  const clipId = `worker-risk-glow-lg-clip-${key}`;

  return (
    <LargeGlowLayer xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'>
      <g clipPath={`url(#${clipId})`}>
        <g filter={`url(#${filterId})`}>
          <circle cx='12' cy='12' r='3' fill={color} shapeRendering='crispEdges' />
          <circle cx='12' cy='12' r='3.15' stroke='white' strokeOpacity='0.1' strokeWidth='0.3' shapeRendering='crispEdges' />
        </g>
      </g>
      <defs>
        <filter id={filterId} x='-1.30078' y='-1.2998' width='26.6016' height='26.5996' filterUnits='userSpaceOnUse' colorInterpolationFilters='sRGB'>
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha' />
          <feOffset />
          <feGaussianBlur stdDeviation='5' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix type='matrix' values={shadowMatrix(tint)} />
          <feBlend mode='normal' in2='BackgroundImageFix' result={`effect1_${filterId}`} />
          <feBlend mode='normal' in='SourceGraphic' in2={`effect1_${filterId}`} result='shape' />
        </filter>
        <clipPath id={clipId}>
          <rect width='24' height='24' fill='white' />
        </clipPath>
      </defs>
    </LargeGlowLayer>
  );
}

// ── 선택 상태: 중심 점 주위로 단계별로 옅어지는 다단 동심원 글로우 ──
const HaloWrap = styled.svg`
  overflow: visible;
`;

// 중심에서 바깥으로 서서히 퍼지며 사라지는 리플(파동) 애니메이션
const ripple = keyframes`
  0% { r: 4.5; opacity: 0.55; }
  100% { r: 18; opacity: 0; }
`;

const RippleRing = styled.circle<{ $delay: number }>`
  transform-origin: 18px 18px;
  animation: ${ripple} 1.8s ease-out infinite;
  animation-delay: ${({ $delay }) => `${$delay}s`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0;
  }
`;

function SelectedHaloDot({ type, width = '36px', height = '36px' }: { type: WorkerRiskLevel; width?: string; height?: string }) {
  const { color, tint, haloTint, haloColor } = TINT_BY_TYPE[type];
  const ringColor = haloColor ?? color;
  const key = KEY_BY_TYPE[type];
  const filterId = `worker-risk-halo-core-${key}`;
  const clipId = `worker-risk-halo-clip-${key}`;
  const [ring1Opacity, ring2Opacity, ring3Opacity] = SELECTED_RING_OPACITY_BY_TYPE[type];

  const core = (
    <>
      <circle cx='18' cy='18' r='4.5' fill={color} />
      <circle cx='18' cy='18' r='4.275' stroke='white' strokeOpacity='0.2' strokeWidth='0.45' />
    </>
  );

  return (
    <HaloWrap xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 36 36' fill='none'>
      <g clipPath={`url(#${clipId})`}>
        <g opacity={ring1Opacity}>
          <circle cx='18' cy='18' r='18' fill={ringColor} />
          <circle cx='18' cy='18' r='17.775' stroke='white' strokeOpacity='0.3' strokeWidth='0.45' />
        </g>
        <g opacity={ring2Opacity}>
          <circle cx='18' cy='18' r='13' fill={ringColor} />
          <circle cx='18' cy='18' r='12.7563' stroke='white' strokeOpacity='0.3' strokeWidth='0.4875' />
        </g>
        <g opacity={ring3Opacity}>
          <circle cx='18' cy='18' r='8' fill={ringColor} />
          <circle cx='18' cy='18' r='7.76' stroke='white' strokeOpacity='0.3' strokeWidth='0.48' />
        </g>
        <RippleRing cx='18' cy='18' fill={ringColor} $delay={0} />
        <RippleRing cx='18' cy='18' fill={ringColor} $delay={0.9} />
        <g filter={`url(#${filterId})`}>{core}</g>
      </g>
      <defs>
        <filter id={filterId} x='-1.5' y='-1.5' width='39' height='39' filterUnits='userSpaceOnUse' colorInterpolationFilters='sRGB'>
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' result='hardAlpha' />
          <feOffset />
          <feGaussianBlur stdDeviation='7.5' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix type='matrix' values={shadowMatrix(haloTint ?? tint)} />
          <feBlend mode='normal' in2='BackgroundImageFix' result={`effect1_${filterId}`} />
          <feBlend mode='normal' in='SourceGraphic' in2={`effect1_${filterId}`} result='shape' />
        </filter>
        <clipPath id={clipId}>
          <rect width='36' height='36' fill='white' />
        </clipPath>
      </defs>
    </HaloWrap>
  );
}

export default function WorkerRiskDotIcon({ type, width = '24px', height = '24px', selected = false }: Props) {
  if (selected) {
    return (
      <SelectedHaloDot
        type={type}
        width={width === '24px' ? '36px' : width}
        height={height === '24px' ? '36px' : height}
      />
    );
  }

  return (
    <BlinkWrap $width={width} $height={height}>
      <SmallGlowDot type={type} />
      <LargeGlowDot type={type} />
    </BlinkWrap>
  );
}
