import { useEffect, useMemo, useRef, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import styled, { css, keyframes } from 'styled-components';

import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import {
  axisLabelStyle,
  baseChartOptions,
  darkTooltip,
  FILL_ANIMATION,
  prefersReducedMotion,
  runWhenIdle,
  useCssVarColors,
  verticalGradient,
  withOpacity,
} from './dashChartTheme';

export type ChartTone = 'blue' | 'red' | 'green';

/** 막대(금일)·선(전일) 색상 토큰 */
const TONE = {
  blue: {
    start: '--dash-chart-blue-start',
    end: '--dash-chart-blue-end',
    text: 'var(--dash-primary-blue)',
  },
  red: {
    start: '--dash-chart-red-start',
    end: '--dash-chart-red-end',
    text: 'var(--dash-error)',
  },
  green: {
    start: '--dash-chart-green-start',
    end: '--dash-chart-green-end',
    text: 'var(--dash-success)',
  },
} as const;

/** Highcharts 에 실제 색으로 풀어 넘길 토큰 */
const COLOR_VARS = [
  '--dash-chart-blue-start',
  '--dash-chart-blue-end',
  '--dash-chart-red-start',
  '--dash-chart-red-end',
  '--dash-chart-green-start',
  '--dash-chart-green-end',
  '--dash-chart-grid',
  '--dash-bg-border-area',
  '--dash-bg-area',
  '--dash-text-caption',
  '--dash-text-base',
] as const;

/** 차트 내부 좌표 — 피그마 프레임 기준 px */
export interface HourlyChartLayout {
  height: number;
  /** yMax 값이 찍히는 y */
  plotTop: number;
  /** 0 이 찍히는 y (기준선) */
  plotBottom: number;
  /** 세로 보조선 시작 y */
  vLineTop: number;
  /** x축 라벨 top */
  xLabelTop: number;
  /** 범례 위치 */
  legendTop: number;
  /** 보조 가로선을 점선으로 그릴지 */
  dashedGrid?: boolean;
}

interface HourlyBarLineChartProps {
  /** 04~24시 금일 값. 아직 오지 않은 시간은 null */
  today: (number | null)[];
  /** 04~24시 전일 값 */
  yesterday: (number | null)[];
  yMax: number;
  /** y축 눈금 라벨 */
  yTicks: number[];
  /** 가로 보조선 값 (기준선 0 제외) */
  gridValues: number[];
  barTone: ChartTone;
  lineTone: ChartTone;
  layout: HourlyChartLayout;
  /** 좌상단 단위 표기 — 예: (단위:백명) */
  unitLabel?: string;
  /** 금일/전일 범례 노출 (위험도 차트는 시안에 범례가 없다) */
  showLegend?: boolean;
}

const HOUR_LABELS = Array.from({ length: 21 }, (_, index) =>
  String(index + 4).padStart(2, '0'),
);

const WIDTH = 386;
/** 시간 슬롯(막대) 영역 — 첫 슬롯 왼쪽 ~ 마지막 슬롯 오른쪽 */
const SLOT_LEFT = 32;
const SLOT_RIGHT = 382;
const SLOT = (SLOT_RIGHT - SLOT_LEFT) / HOUR_LABELS.length;
/** 가로 보조선이 슬롯 영역보다 좌우로 더 나가는 길이 (피그마) */
/** 피그마는 9px 이지만 y축 라벨(100/50/0)과 겹쳐서 라벨 오른쪽 끝 뒤에서 시작하도록 줄였다 */
const GRID_OVERHANG_LEFT = 1;
/** y축 라벨 오른쪽 끝과 가로 보조선 시작점 사이 간격 */
const Y_LABEL_GAP = 4;
const GRID_OVERHANG_RIGHT = 1;
/** 플롯 영역 = 가로 보조선 범위 */
const PLOT_LEFT = SLOT_LEFT - GRID_OVERHANG_LEFT;
const PLOT_RIGHT = SLOT_RIGHT + GRID_OVERHANG_RIGHT;
const BAR_WIDTH = 9;

/** 시간 구분 세로선 — 슬롯 경계(0.5, 1.5 … 19.5) */
const SLOT_BOUNDARIES = HOUR_LABELS.slice(1).map((_, index) => index + 0.5);
const SLOT_CENTERS = HOUR_LABELS.map((_, index) => index);

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/** 꺾은선(전일) 시리즈 그룹·마커 그룹에 붙는 클래스 — 왼쪽 → 오른쪽으로 드러내는 clip 애니메이션 대상 */
const LINE_CLASS = 'dash-hourly-line';

/** 시간대별 막대(금일) + 꺾은선(전일) 차트 */
const HourlyBarLineChart = ({
  today,
  yesterday,
  yMax,
  yTicks,
  gridValues,
  barTone,
  lineTone,
  layout,
  unitLabel,
  showLegend = true,
}: HourlyBarLineChartProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const colors = useCssVarColors(boxRef, COLOR_VARS);
  const {
    height,
    plotTop,
    plotBottom,
    vLineTop,
    xLabelTop,
    legendTop,
    dashedGrid,
  } = layout;

  const bar = TONE[barTone];
  const line = TONE[lineTone];

  // 처음엔 높이 0 막대로 그린 뒤 실제 값으로 갱신해 아래에서 위로 채워지는 효과를 낸다 (금일 위험성평가와 동일)
  const [revealed, setRevealed] = useState(prefersReducedMotion);
  useEffect(() => {
    if (!colors || revealed) return undefined;
    return runWhenIdle(() => setRevealed(true));
  }, [colors, revealed]);

  const options = useMemo<Highcharts.Options | null>(() => {
    if (!colors) return null;
    const lineColor = colors[line.start];
    // 플롯 상단은 세로 보조선 시작점(vLineTop). yMax 는 그보다 아래(plotTop)에 찍히도록 축 최대값을 늘린다.
    const axisMax = (yMax * (plotBottom - vLineTop)) / (plotBottom - plotTop);
    const base = baseChartOptions(WIDTH, height);

    return {
      ...base,
      chart: {
        ...base.chart,
        margin: [vLineTop, WIDTH - PLOT_RIGHT, height - plotBottom, PLOT_LEFT],
        // 값 갱신(0 → 실제 값) 시 막대가 자라는 애니메이션
        animation: prefersReducedMotion() ? false : FILL_ANIMATION,
      },
      xAxis: [
        {
          // 시간 구분 세로선
          min: -0.5 - GRID_OVERHANG_LEFT / SLOT,
          max: HOUR_LABELS.length - 0.5 + GRID_OVERHANG_RIGHT / SLOT,
          tickPositions: SLOT_BOUNDARIES,
          gridLineWidth: 1,
          gridLineColor: colors['--dash-chart-grid'],
          lineWidth: 1,
          lineColor: colors['--dash-bg-border-area'],
          tickLength: 0,
          labels: { enabled: false },
          crosshair: false,
        },
        {
          // 시간 라벨 (슬롯 중앙)
          linkedTo: 0,
          tickPositions: SLOT_CENTERS,
          gridLineWidth: 0,
          lineWidth: 0,
          tickLength: 0,
          labels: {
            // Text small(12px/16px) 라벨의 top 이 xLabelTop 에 오도록 기준선 위치를 맞춘다
            y: xLabelTop + 14 - plotBottom,
            rotation: 0,
            autoRotation: undefined,
            step: 1,
            padding: 0,
            overflow: 'allow',
            style: axisLabelStyle(colors['--dash-text-caption']),
            formatter() {
              return HOUR_LABELS[this.value as number] ?? '';
            },
          },
        },
      ],
      yAxis: {
        min: 0,
        max: axisMax,
        startOnTick: false,
        endOnTick: false,
        tickPositions: yTicks,
        gridLineWidth: 0,
        title: { text: undefined },
        // 가로 보조선 (기준선 0 은 x축 선이 대신한다)
        plotLines: gridValues.map((value) => ({
          value,
          width: 1,
          color: colors['--dash-chart-grid'],
          dashStyle: dashedGrid ? 'Dash' : 'Solid',
          zIndex: 1,
        })),
        labels: {
          // 라벨 오른쪽 끝 = 가로 보조선 시작점 - Y_LABEL_GAP (선과 겹치지 않게)
          align: 'right',
          x: -Y_LABEL_GAP,
          y: 5.5,
          style: axisLabelStyle(colors['--dash-text-caption']),
        },
      },
      tooltip: {
        ...darkTooltip({
          background: colors['--dash-bg-area'],
          border: colors['--dash-bg-border-area'],
          text: colors['--dash-text-base'],
        }),
        shared: true,
        formatter() {
          const label = HOUR_LABELS[this.x as number];
          const rows = (this.points ?? [])
            .map((point) => `${point.series.name} ${point.y ?? '-'}`)
            .join('<br/>');
          return `<b>${label}시</b><br/>${rows}`;
        },
      },
      plotOptions: {
        series: {
          animation: false,
          states: {
            hover: { lineWidthPlus: 0, halo: { size: 0 } },
            inactive: { enabled: false },
          },
        },
      },
      series: [
        {
          type: 'column',
          name: '금일',
          data: today.map((value) => {
            if (value === null || value <= 0) return null;
            return revealed ? clamp(value, yMax) : 0;
          }),
          color: verticalGradient(colors[bar.start], colors[bar.end]),
          pointWidth: BAR_WIDTH,
          borderWidth: 0,
          borderRadius: 1,
          grouping: false,
          // 컬럼 기본 pointRange 는 축 양끝에 여백을 더해 슬롯 간격을 좁힌다 — 고정 px 좌표를 위해 끈다
          pointRange: 0,
          zIndex: 2,
        },
        {
          type: 'area',
          name: '전일',
          data: yesterday.map((value) =>
            value === null ? null : clamp(value, yMax),
          ),
          connectNulls: true,
          className: LINE_CLASS,
          color: lineColor,
          lineWidth: 2,
          threshold: 0,
          fillColor: verticalGradient(
            withOpacity(lineColor, 0.58),
            withOpacity(lineColor, 0),
          ),
          marker: {
            enabled: true,
            symbol: 'circle',
            radius: 2,
            lineWidth: 0,
            fillColor: lineColor,
            states: { hover: { radiusPlus: 1, lineWidthPlus: 0 } },
          },
          zIndex: 3,
        },
      ],
    };
  }, [
    colors,
    today,
    yesterday,
    yMax,
    yTicks,
    gridValues,
    bar,
    line,
    height,
    plotTop,
    plotBottom,
    vLineTop,
    xLabelTop,
    dashedGrid,
    revealed,
  ]);

  return (
    <ChartBox
      ref={boxRef}
      $height={height}
      $revealed={revealed}
      $animate={!prefersReducedMotion()}
    >
      {options && (
        <ChartLayer>
          <HighchartsReact highcharts={Highcharts} options={options} />
        </ChartLayer>
      )}

      {unitLabel && (
        <UnitLabel>
          <Text type='small' color='var(--dash-text-caption)'>
            {unitLabel}
          </Text>
        </UnitLabel>
      )}

      {showLegend && (
        <Legend $top={legendTop}>
          <Flex gap='4px'>
            <LegendBar $start={`var(${bar.start})`} $end={`var(${bar.end})`} />
            <Text weight='semibold' color={bar.text}>
              금일
            </Text>
          </Flex>
          <Flex gap='4px'>
            <svg width='12' height='12' viewBox='0 0 12 12' aria-hidden='true'>
              <path
                d='M1 6H11'
                stroke={`var(${line.start})`}
                strokeWidth='2'
                strokeLinecap='round'
              />
              <circle cx='6' cy='6' r='2' fill={`var(${line.start})`} />
            </svg>
            <Text weight='semibold' color={line.text}>
              전일
            </Text>
          </Flex>
        </Legend>
      )}
    </ChartBox>
  );
};

export default HourlyBarLineChart;

/** 왼쪽 끝에서 오른쪽으로 선이 그려지도록 오른쪽 clip 을 100% → 0 으로 줄인다 */
const revealFromLeft = keyframes`
  from {
    clip-path: inset(-10px 100% -10px -10px);
  }
  to {
    clip-path: inset(-10px -10px -10px -10px);
  }
`;

const ChartBox = styled.div<{
  $height: number;
  $revealed: boolean;
  $animate: boolean;
}>`
  position: relative;
  flex-shrink: 0;
  width: ${WIDTH}px;
  height: ${({ $height }) => `${$height}px`};
  background: var(--dash-bg-dim);
  border: 1px solid var(--dash-bg-border-area);
  border-radius: 8px;
  overflow: hidden;

  /* 꺾은선은 막대가 자라기 시작할 때 함께 왼쪽 → 오른쪽으로 그린다 (easeOutCubic, 막대와 같은 시간) */
  ${({ $animate, $revealed }) =>
    $animate &&
    css`
      .${LINE_CLASS} {
        clip-path: inset(-10px 100% -10px -10px);
        ${$revealed &&
        css`
          animation: ${revealFromLeft} ${FILL_ANIMATION.duration}ms
            cubic-bezier(0.33, 1, 0.68, 1) forwards;
        `}
      }
    `}
`;

/* 차트 좌표계(피그마 px)가 보더 바깥 모서리 기준이라 보더 두께만큼 당겨 놓는다 */
const ChartLayer = styled.div`
  position: absolute;
  top: -1px;
  left: -1px;
`;

const UnitLabel = styled.div`
  position: absolute;
  top: 13px;
  left: 14px;
  pointer-events: none;
`;

const Legend = styled.div<{ $top: number }>`
  position: absolute;
  top: ${({ $top }) => `${$top}px`};
  right: 15px;
  display: flex;
  align-items: center;
  gap: 16px;
  pointer-events: none;
`;

const LegendBar = styled.span<{ $start: string; $end: string }>`
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: linear-gradient(
    180deg,
    ${({ $start }) => $start},
    ${({ $end }) => $end}
  );
`;
