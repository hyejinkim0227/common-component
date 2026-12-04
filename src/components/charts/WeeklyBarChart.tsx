import { useEffect, useMemo, useRef, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import styled from 'styled-components';

import {
  axisLabelStyle,
  baseChartOptions,
  darkTooltip,
  FILL_ANIMATION,
  prefersReducedMotion,
  runWhenIdle,
  useCssVarColors,
  verticalGradient,
} from './dashChartTheme';

interface WeeklyBarChartProps {
  /** 최근 7일 값 (오래된 날 → 오늘) */
  values: number[];
  yMax: number;
  yTicks: number[];
  /** 막대 hover 툴팁용 날짜 라벨 */
  labels?: string[];
}

const COLOR_VARS = [
  '--dash-chart-red-start',
  '--dash-chart-red-end',
  '--dash-bg-dim',
  '--dash-bg-border-area',
  '--dash-chart-grid',
  '--dash-bg-area',
  '--dash-text-caption',
  '--dash-text-base',
] as const;

/* 피그마 프레임 기준 px — 높이 77 은 최소값, 화면이 1020 보다 길면 카드 높이만큼 늘어난다 */
const WIDTH = 386;
const HEIGHT = 77;
/**
 * 0 기준선(아래에서 3px)에 세로 중앙 정렬된 '0' 라벨이 차트 높이 밖으로 나가 잘린다.
 * 레이아웃 높이는 그대로 두고, 차트 캔버스만 아래로 여유를 더 줘서 라벨이 패널 패딩 영역에 그려지게 한다.
 */
const LABEL_OVERFLOW = 8;
/** yMax 가 찍히는 y / 0 기준선의 바닥 여백 */
const VALUE_TOP = 8;
const PLOT_BOTTOM_GAP = HEIGHT - 74;
/** 막대 트랙(배경) 상단 y — 플롯 상단으로 쓴다 */
const TRACK_TOP = 4;
const BAR_LEFT = 34;
const BAR_WIDTH = 40;
const BAR_PITCH = 52;
/** 가로 보조선 시작 x = 첫 막대 왼쪽 - 1px */
const PLOT_LEFT = BAR_LEFT - 1;
/** 첫 막대 중심이 놓이는 x 값 (x축 1단위 = BAR_PITCH px) */
const X_MIN = -(BAR_LEFT + BAR_WIDTH / 2 - PLOT_LEFT) / BAR_PITCH;
const X_MAX = X_MIN + (WIDTH - PLOT_LEFT) / BAR_PITCH;

/** 7일 단위 막대 차트 (금일 위험성평가 / 금일 TBM) */
const WeeklyBarChart = ({
  values,
  yMax,
  yTicks,
  labels,
}: WeeklyBarChartProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const colors = useCssVarColors(boxRef, COLOR_VARS);
  // 카드 높이에 맞춰 늘어나는 차트 높이 (최소 77)
  const [height, setHeight] = useState(HEIGHT);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(Math.max(HEIGHT, Math.round(entry.contentRect.height)));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  // 처음엔 높이 0 막대로 그린 뒤 실제 값으로 갱신해 아래에서 위로 채워지는 효과를 낸다
  const [revealed, setRevealed] = useState(prefersReducedMotion);
  useEffect(() => {
    if (!colors || revealed) return undefined;
    return runWhenIdle(() => setRevealed(true));
  }, [colors, revealed]);

  const options = useMemo<Highcharts.Options | null>(() => {
    if (!colors) return null;
    const canvasHeight = height + LABEL_OVERFLOW;
    const plotBottom = height - PLOT_BOTTOM_GAP;
    // 플롯 상단은 트랙 상단(TRACK_TOP). yMax 는 VALUE_TOP 에 찍히도록 축 최대값을 늘린다.
    const axisMax =
      (yMax * (plotBottom - TRACK_TOP)) / (plotBottom - VALUE_TOP);
    const base = baseChartOptions(WIDTH, canvasHeight);
    const commonColumn = {
      pointWidth: BAR_WIDTH,
      borderWidth: 0,
      borderRadius: 2,
      grouping: false,
      // 컬럼 기본 pointRange 는 축 양끝에 여백을 더해 막대 간격(52px)을 좁힌다 — 고정 px 좌표를 위해 끈다
      pointRange: 0,
    };

    return {
      ...base,
      chart: {
        ...base.chart,
        margin: [TRACK_TOP, 0, canvasHeight - plotBottom, PLOT_LEFT],
        // 값 갱신(0 → 실제 값) 시 막대가 자라는 애니메이션
        animation: prefersReducedMotion() ? false : FILL_ANIMATION,
      },
      xAxis: {
        min: X_MIN,
        max: X_MAX,
        lineWidth: 0,
        tickLength: 0,
        gridLineWidth: 0,
        labels: { enabled: false },
      },
      yAxis: {
        min: 0,
        max: axisMax,
        startOnTick: false,
        endOnTick: false,
        tickPositions: yTicks,
        gridLineWidth: 0,
        title: { text: undefined },
        // 0 은 실선 기준선, 나머지는 점선 — 막대 위에 겹쳐 보이도록 zIndex 를 높인다
        plotLines: yTicks.map((tick) => ({
          value: tick,
          width: 1,
          // 점선 보조선은 차트 그리드 색(#313334), 0 기준선은 보더 색
          color:
            tick === 0
              ? colors['--dash-bg-border-area']
              : colors['--dash-chart-grid'],
          dashStyle: tick === 0 ? 'Solid' : 'Dash',
          zIndex: 5,
        })),
        labels: {
          // 라벨 오른쪽 끝 = 첫 막대 왼쪽 - 5px
          align: 'right',
          x: BAR_LEFT - 5 - PLOT_LEFT,
          y: 4,
          style: axisLabelStyle(colors['--dash-text-caption']),
        },
      },
      tooltip: {
        ...darkTooltip({
          background: colors['--dash-bg-area'],
          border: colors['--dash-bg-border-area'],
          text: colors['--dash-text-base'],
        }),
        formatter() {
          const label = labels?.[this.x as number];
          return label ? `${label} ${this.y}건` : `${this.y}건`;
        },
      },
      plotOptions: {
        series: {
          animation: false,
          states: { inactive: { enabled: false } },
        },
      },
      series: [
        {
          // 막대 트랙(배경)
          accessibility: { enabled: false },
          type: 'column',
          data: values.map(() => axisMax),
          color: colors['--dash-bg-dim'],
          enableMouseTracking: false,
          zIndex: 1,
          ...commonColumn,
        },
        {
          type: 'column',
          name: '건수',
          data: values.map((value) => {
            if (!revealed) return 0;
            return value > 0 ? Math.min(value, yMax) : null;
          }),
          color: verticalGradient(
            colors['--dash-chart-red-start'],
            colors['--dash-chart-red-end'],
            1.185,
          ),
          states: { hover: { brightness: 0.1 } },
          zIndex: 2,
          ...commonColumn,
        },
      ],
    };
  }, [colors, values, yMax, yTicks, labels, revealed, height]);

  return (
    <ChartBox ref={boxRef}>
      {options && <HighchartsReact highcharts={Highcharts} options={options} />}
    </ChartBox>
  );
};

export default WeeklyBarChart;

const ChartBox = styled.div`
  position: relative;
  /* 남는 세로 공간을 채운다 — basis 0 이라 안쪽 캔버스(라벨 여유 +8px) 높이가 다시 커지는 순환이 없다 */
  flex: 1 1 0;
  width: ${WIDTH}px;
  min-height: ${HEIGHT}px;

  /* 축 라벨 여유 높이가 부모의 ResizeObserver 높이에 다시 합산되지 않게 한다. */
  > div {
    position: absolute;
    inset: 0 auto auto 0;
  }
`;
