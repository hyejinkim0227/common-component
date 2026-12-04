import React from 'react';
import styled, { keyframes } from 'styled-components';

const RADIUS = 80;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface RoundChartProps {
  children?: React.ReactNode;
  percent: number;
  color?: string;
  size?: number;
  strokeWidth?: number;
}

export default function RoundChart({
  children,
  percent,
  color = 'var(--color-primary)',
  size = 150,
  strokeWidth = 15,
}: RoundChartProps) {
  const progress = Number.isFinite(percent)
    ? Math.min(100, Math.max(0, percent))
    : 0;
  const offset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <Wrap
      role='progressbar'
      aria-label='진행률'
      aria-valuenow={progress}
      style={{ width: size, height: size }}
    >
      <svg
        className='roundBar'
        width={size}
        height={size}
        viewBox='0 0 200 200'
        aria-hidden='true'
      >
        <g>
          <circle
            cx='100'
            cy='100'
            r={RADIUS}
            fill='none'
            stroke='#e9e9e9'
            strokeWidth={strokeWidth}
          />
          <ProgressStroke
            cx='100'
            cy='100'
            r={RADIUS}
            fill='none'
            style={{ stroke: color }}
            strokeWidth={strokeWidth}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            opacity={progress > 0 ? 1 : 0}
            strokeLinecap='round'
          />
        </g>
      </svg>
      <Inner>{children}</Inner>
    </Wrap>
  );
}

const fillProgress = keyframes`
  from { stroke-dashoffset: ${CIRCUMFERENCE}; }
`;

const ProgressStroke = styled.circle`
  animation: ${fillProgress} 720ms ease-out backwards;
  transition: stroke-dashoffset 380ms ease-out, opacity 0ms;

  &[opacity='0'] {
    transition-delay: 0ms, 380ms;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const Wrap = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  svg.roundBar {
    transform: rotate(90deg) scaleX(-1);
    z-index: 2;
  }
`;

const Inner = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
