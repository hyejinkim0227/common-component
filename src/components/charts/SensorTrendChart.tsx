import { useMemo, useRef } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import styled from 'styled-components';

import Text from '@/components/common/Text';

import {
  baseChartOptions,
  prefersReducedMotion,
  useCssVarColors,
  verticalGradient,
  withOpacity,
} from './dashChartTheme';
import { LEVEL_COLOR_VARS, LEVEL_STYLE, SensorLevel } from './sensorChartData';

/** 기준선 색 — grid 는 차트 그리드, 나머지는 상태색(50% 투명) */
export type TickTone = 'grid' | 'normal' | 'caution' | 'warning';

export interface ChartTick {
  value: number;
  label?: string;
  tone?: TickTone;
  /** 라벨도 상태색으로 칠할지 (가스 센서 기준값 표시) */
  colorLabel?: boolean;
}

export interface TrendSeries {
  data: (number | null)[];
  level: SensorLevel;
}

interface SensorTrendChartProps {
  width: number;
  height: number;
  /** 플롯 여백 [top, right, bottom, left] — 피그마 px */
  margin: [number, number, number, number];
  series: TrendSeries[];
  /** 아래→위 기준선. band 면 값과 무관하게 같은 간격으로 놓는다 */
  ticks: ChartTick[];
  /** 기준선을 같은 간격으로 놓고 값을 구간별로 보간 (가스·풍속 — 피그마처럼 기준값 간격이 균등) */
  band?: boolean;
  showYLabels?: boolean;
  /** x축 라벨 (처음~끝 균등 배치) */
  xLabels?: string[];
  /** x축 라벨을 플롯 아래 몇 px 에 둘지 */
  xLabelOffset?: number;
  /** 마지막 측정값에 점 표시 */
  endDot?: boolean;
  lineWidth?: number;
  /** 영역 그라데이션 상단 불투명도 */
  areaOpacity?: number;
  /** 영역 채움 없이 꺾은선만 그린다 (구조물 최대 변위 추이) */
  lineOnly?: boolean;
  /** y축 범위 (기본: 첫·마지막 기준선) */
  yRange?: [number, number];
  /** 플롯 영역 배경 (반투명 검정) */
  plotBackground?: boolean;
}

/** 처음 그릴 때 왼쪽 → 오른쪽으로 선이 그려지는 애니메이션 (이후 데이터 갱신 땐 다시 재생되지 않는다) */
const DRAW_ANIMATION: Highcharts.AnimationOptionsObject = {
  duration: 1200,
  easing: 'easeOutCubic',
};

/** 마지막 측정값 끝점 반지름 */
const END_DOT_RADIUS = 4;
/** 끝점(반지름 4) + 여유 — 마지막 측정값을 플롯 오른쪽 끝에서 이만큼 안쪽에 둔다 */
const END_DOT_INSET = 6;

interface EndDotState {
  group: Highcharts.SVGElement;
  dots: Highcharts.SVGElement[];
  /** 첫 그리기 애니메이션 중 선이 드러난 폭(px). null 이면 애니메이션이 끝난 상태 */
  revealWidth: number | null;
}

const endDotStates = new WeakMap<Highcharts.Chart, EndDotState>();

/** 꺾은선 위 x(px) 에서의 y(px) — 점 사이를 직선 보간 */
const lineYAt = (points: Highcharts.Point[], x: number) => {
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const next = points[i];
    if (x <= (next.plotX as number)) {
      const span = (next.plotX as number) - (prev.plotX as number) || 1;
      const ratio = (x - (prev.plotX as number)) / span;
      return (
        (prev.plotY as number) +
        ((next.plotY as number) - (prev.plotY as number)) * ratio
      );
    }
  }
  return points[points.length - 1].plotY as number;
};

/**
 * 마지막 측정값 끝점을 그린다. Highcharts 마커는 선 그리기 애니메이션이 끝난 뒤에야 나타나므로
 * 직접 원을 그려, 처음 그릴 땐 선이 드러나는 끝을 따라 왼쪽부터 함께 이동시킨다
 */
const drawEndDots = (chart: Highcharts.Chart, animate: boolean) => {
  const state = endDotStates.get(chart);
  if (!state) return;
  state.group.translate(chart.plotLeft, chart.plotTop);
  const dotSeries = chart.series.filter(
    (series) => typeof series.options.custom?.endDotIndex === 'number',
  );
  dotSeries.forEach((series, index) => {
    const { endDotIndex, endDotColor } = series.options.custom as {
      endDotIndex: number;
      endDotColor: string;
    };
    const points = series.points.filter(
      (point) =>
        point.y !== null &&
        point.x <= endDotIndex &&
        typeof point.plotX === 'number' &&
        typeof point.plotY === 'number',
    );
    const isNew = !state.dots[index];
    if (isNew) {
      state.dots[index] = chart.renderer
        .circle(0, 0, END_DOT_RADIUS)
        .add(state.group);
    }
    const dot = state.dots[index];
    dot.attr({ fill: endDotColor });
    const last = points[points.length - 1];
    const reveal = state.revealWidth;
    if (!last || (reveal !== null && reveal < (points[0].plotX as number))) {
      dot.hide();
      return;
    }
    const cx =
      reveal === null
        ? (last.plotX as number)
        : Math.min(reveal, last.plotX as number);
    const position = { cx, cy: lineYAt(points, cx) };
    dot.show();
    // 데이터 갱신 땐 선이 옮겨가는 것과 함께 움직인다
    if (animate && !isNew && reveal === null) dot.animate(position);
    else dot.attr(position);
  });
  state.dots.splice(dotSeries.length).forEach((dot) => dot.destroy());
};
/** 영역 그라데이션을 끝점 중심보다 이만큼 더 오른쪽까지 칠한다 (끝점 아래가 비어 보이지 않게) */
const AREA_TAIL = 2;

const COLOR_VARS = [
  ...LEVEL_COLOR_VARS,
  '--dash-chart-grid',
  '--dash-bg-dim',
] as const;

type ColorVar = (typeof COLOR_VARS)[number];

const TONE_VAR: Record<
  Exclude<TickTone, 'grid'>,
  (typeof COLOR_VARS)[number]
> = {
  normal: '--dash-success',
  caution: '--dash-warning',
  warning: '--dash-error',
};

/** 기준값 배열을 0..n 구간 인덱스로 보간 (band 축) */
const toBand = (value: number, ticks: number[]) => {
  if (value <= ticks[0]) return 0;
  for (let i = 1; i < ticks.length; i += 1) {
    if (value <= ticks[i]) {
      const span = ticks[i] - ticks[i - 1] || 1;
      return i - 1 + (value - ticks[i - 1]) / span;
    }
  }
  return ticks.length - 1;
};

/** 센서 추이 차트 (영역 그라데이션 꺾은선) — 센서 대시보드 공통 */
const SensorTrendChart = ({
  width,
  height,
  margin,
  series,
  ticks,
  band = false,
  showYLabels = true,
  xLabels,
  xLabelOffset = 4,
  endDot = false,
  lineWidth = 1.5,
  areaOpacity = 0.37,
  lineOnly = false,
  yRange,
  plotBackground = false,
}: SensorTrendChartProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const colors = useCssVarColors(boxRef, COLOR_VARS);
  const chartRef = useRef<Highcharts.Chart | null>(null);

  const options = useMemo<Highcharts.Options | null>(() => {
    if (!colors) return null;
    const tickValues = ticks.map((tick) => tick.value);
    const project = (value: number) =>
      band ? toBand(value, tickValues) : value;
    const positions = band ? ticks.map((_, index) => index) : tickValues;
    const pointCount = Math.max(...series.map((item) => item.data.length), 1);
    // 끝점 표시 시 x축 끝을 늘려 마지막 점을 오른쪽 끝에서 END_DOT_INSET px 안쪽에 둔다.
    // 배경·기준선은 플롯 끝까지 채우고, 끝점은 캔버스 안에 온전히 들어온다
    const plotWidth = width - margin[1] - margin[3];
    const lastX = Math.max(pointCount - 1, 1);
    const xMax =
      endDot && plotWidth > END_DOT_INSET
        ? (lastX * plotWidth) / (plotWidth - END_DOT_INSET)
        : pointCount - 1;
    // 영역 꼬리 길이 (px → x축 단위). 꼬리의 선은 끝점(반지름 4)에 가려 보이지 않는다
    const areaTail =
      endDot && !lineOnly && plotWidth > 0 ? (AREA_TAIL * xMax) / plotWidth : 0;
    const base = baseChartOptions(width, height);

    const toneColor = (tone: TickTone = 'grid') =>
      tone === 'grid'
        ? colors['--dash-chart-grid']
        : withOpacity(colors[TONE_VAR[tone]], 0.5);

    const animation: Highcharts.AnimationOptionsObject | false =
      prefersReducedMotion()
        ? false
        : {
            ...DRAW_ANIMATION,
            defer: 0,
            // 선이 드러나는 클립 폭이 바뀔 때마다 끝점을 선 끝으로 옮긴다
            // (Highcharts 타입 정의엔 step 인자가 빠져 있어 실제 호출 형태 (now, fx) 로 캐스팅)
            step: ((now: number, fx: { prop: string; end: number }) => {
              if (fx.prop !== 'width') return;
              const chart = chartRef.current;
              const state = chart && endDotStates.get(chart);
              if (!chart || !state || state.revealWidth === null) return;
              state.revealWidth = now >= fx.end ? null : now;
              drawEndDots(chart, false);
            }) as unknown as Highcharts.AnimationStepCallbackFunction,
          };

    return {
      ...base,
      chart: {
        ...base.chart,
        margin,
        events: endDot
          ? {
              render(this: Highcharts.Chart) {
                chartRef.current = this;
                if (!endDotStates.has(this)) {
                  endDotStates.set(this, {
                    group: this.renderer
                      .g('end-dots')
                      .attr({ zIndex: 4 })
                      .add(),
                    dots: [],
                    revealWidth: animation ? 0 : null,
                  });
                }
                drawEndDots(this, true);
              },
            }
          : undefined,
        plotBackgroundColor: plotBackground
          ? colors['--dash-bg-dim']
          : undefined,
      },
      xAxis: {
        min: 0,
        max: xMax,
        lineWidth: 0,
        tickLength: 0,
        gridLineWidth: 0,
        labels: { enabled: false },
      },
      yAxis: {
        min: yRange ? yRange[0] : positions[0],
        max: yRange ? yRange[1] : positions[positions.length - 1],
        startOnTick: false,
        endOnTick: false,
        tickPositions: positions,
        gridLineWidth: 0,
        title: { text: undefined },
        plotLines: positions.map((position, index) => ({
          value: position,
          width: 1,
          color: toneColor(ticks[index].tone),
          zIndex: 1,
        })),
        // y축 숫자는 Text 컴포넌트로 차트 위에 얹는다 (아래 YLabels)
        labels: { enabled: false },
      },
      tooltip: { enabled: false },
      plotOptions: {
        series: {
          animation,
          enableMouseTracking: false,
          states: { inactive: { enabled: false } },
        },
      },
      series: series.map((item, index) => {
        const lineColor = colors[LEVEL_STYLE[item.level].line as ColorVar];
        const areaColor = colors[LEVEL_STYLE[item.level].area as ColorVar];
        const lastIndex = item.data.reduce<number>(
          (last, value, i) => (value === null ? last : i),
          -1,
        );
        const points: Highcharts.PointOptionsObject[] = item.data.map(
          (value, i) => ({
            x: i,
            y: value === null ? null : project(value),
          }),
        );
        const lastY = lastIndex >= 0 ? item.data[lastIndex] : null;
        if (areaTail > 0 && lastY !== null) {
          points.splice(lastIndex + 1, 0, {
            x: lastIndex + areaTail,
            y: project(lastY),
          });
        }
        return {
          type: lineOnly ? ('line' as const) : ('area' as const),
          name: LEVEL_STYLE[item.level].label,
          data: points,
          color: lineColor,
          lineWidth,
          // 끝점이 플롯 위·아래 끝에 걸려 반쯤 잘리지 않도록
          clip: !endDot,
          threshold: yRange ? yRange[0] : positions[0],
          fillColor: lineOnly
            ? undefined
            : verticalGradient(
                withOpacity(areaColor, areaOpacity),
                withOpacity(areaColor, 0),
              ),
          marker: { enabled: false, symbol: 'circle' },
          // 끝점은 drawEndDots 가 직접 그린다
          custom:
            endDot && lastIndex >= 0
              ? { endDotIndex: lastIndex, endDotColor: lineColor }
              : undefined,
          zIndex: 2 + index,
        };
      }),
    };
  }, [
    colors,
    width,
    height,
    margin,
    series,
    ticks,
    band,
    endDot,
    lineWidth,
    areaOpacity,
    lineOnly,
    yRange,
    plotBackground,
  ]);

  // y축 숫자 위치 — 플롯 영역 안에서 기준선과 같은 높이
  const yLabelItems = useMemo(() => {
    const tickValues = ticks.map((tick) => tick.value);
    const positions = band ? ticks.map((_, index) => index) : tickValues;
    const min = yRange ? yRange[0] : positions[0];
    const max = yRange ? yRange[1] : positions[positions.length - 1];
    const plotHeight = height - margin[0] - margin[2];
    return ticks.map((tick, index) => ({
      top:
        margin[0] +
        (1 - (positions[index] - min) / (max - min || 1)) * plotHeight,
      label: tick.label ?? String(tick.value),
      color:
        tick.colorLabel && tick.tone && tick.tone !== 'grid'
          ? `var(${TONE_VAR[tick.tone]})`
          : 'var(--dash-text-caption)',
    }));
  }, [ticks, band, yRange, height, margin]);

  return (
    <ChartBox ref={boxRef} $width={width} $height={height}>
      {options && <HighchartsReact highcharts={Highcharts} options={options} />}
      {showYLabels && (
        <YLabels $right={width - margin[3] + 4} aria-hidden='true'>
          {yLabelItems.map(({ top, label, color }) => (
            <YLabel key={`${label}-${top}`} $top={top}>
              <Text type='xSmall' color={color}>
                {label}
              </Text>
            </YLabel>
          ))}
        </YLabels>
      )}
      {xLabels && (
        <XLabels
          $top={height - margin[2] + xLabelOffset}
          $left={margin[3]}
          $right={margin[1]}
          aria-hidden='true'
        >
          {xLabels.map((label, index) => (
            <Text
              key={`${label}-${index}`}
              type='xSmall'
              color='var(--dash-text-caption)'
            >
              {label}
            </Text>
          ))}
        </XLabels>
      )}
    </ChartBox>
  );
};

export default SensorTrendChart;

const ChartBox = styled.div<{ $width: number; $height: number }>`
  position: relative;
  flex-shrink: 0;
  width: ${({ $width }) => `${$width}px`};
  height: ${({ $height }) => `${$height}px`};
`;

/* x축 시간 라벨 — 첫 라벨은 플롯 왼쪽, 마지막 라벨은 플롯 오른쪽에 맞춘다 (피그마) */
const XLabels = styled.div<{ $top: number; $left: number; $right: number }>`
  position: absolute;
  top: ${({ $top }) => `${$top}px`};
  left: ${({ $left }) => `${$left}px`};
  right: ${({ $right }) => `${$right}px`};
  display: flex;
  justify-content: space-between;
  white-space: nowrap;
  pointer-events: none;
`;

const YLabels = styled.div<{ $right: number }>`
  position: absolute;
  inset: 0 ${({ $right }) => `${$right}px`} 0 0;
  pointer-events: none;
`;

/* 오른쪽 정렬, 기준선 높이에 세로 가운데 */
const YLabel = styled.div<{ $top: number }>`
  position: absolute;
  top: ${({ $top }) => `${$top}px`};
  right: 0;
  transform: translateY(-50%);
  white-space: nowrap;
`;
