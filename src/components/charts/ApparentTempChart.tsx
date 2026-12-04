import { useEffect, useRef } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { prefersReducedMotion } from './dashChartTheme';

import type {
  ApparentTempTrend,
  ApparentTempThresholds,
} from './sensorChartData';

const SENSOR_STATUS_HEX = { WARN: '#ffc244', ALRT: '#ff8b43', RISK: '#ff574e' };

// 주의/경고/위험 임계선(노랑/주황/빨강)과 겹치지 않도록 파랑 계열 사용
const FEELS_COLOR = '#2a78d6'; // 체감온도(파랑)

/**
 * 체감온도 추이
 * - 체감온도(실선)
 * - 주의/경고/위험 임계선(점선) — hadong-sensor GET /apparent-temp/thresholds 실측치(계절별)
 */
const ApparentTempChart = ({
  trend,
  thresholds,
}: {
  trend: ApparentTempTrend;
  thresholds: ApparentTempThresholds;
}) => {
  const chartComponentRef = useRef<HighchartsReact.RefObject>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { warn: caution, alrt: warning, risk: danger } = thresholds;
  const timestampMs = (trend.timestamps ?? []).map((timestamp) =>
    Date.parse(timestamp),
  );
  const hasDatetimeAxis =
    timestampMs.length === trend.feelsLike.length &&
    timestampMs.every((timestamp) => Number.isFinite(timestamp));

  // 축 범위는 실측 데이터와 임계선(주의/위험) 중 더 바깥쪽 값 기준으로 잡는다.
  // - 위: 측정 최대값이 위험구간보다 크면 측정 최대값+3, 아니면 위험구간+3
  // - 아래: 측정 최소값이 주의구간보다 작으면 측정 최소값-3, 아니면 주의구간-3
  // (임계선 전체 범위를 그대로 다 보여주는 대신, 실측치가 튀지 않는 한 임계선 기준으로 좁힌다)
  // feelsLike에 null이 섞여 있으면(온습도 데이터 누락으로 계산 실패한 행) Math.min/max가
  // null을 0으로 취급해버려 축이 엉뚱하게 벌어지므로, 유효한 숫자만 걸러서 계산한다.
  const validFeelsLike = trend.feelsLike.filter(
    (v): v is number => v != null && !Number.isNaN(v),
  );
  const dataMin = validFeelsLike.length ? Math.min(...validFeelsLike) : caution;
  const dataMax = validFeelsLike.length ? Math.max(...validFeelsLike) : danger;
  const yMax = Math.max(dataMax, danger) + 3;
  const yMin = Math.min(dataMin, caution) - 3;

  // Highcharts는 기본적으로 window resize에만 반응하므로, 사이드바 접힘/펼침처럼
  // window resize 없이 컨테이너 크기만 바뀌는 경우 차트가 이전 크기로 남아 넘쳐 보인다.
  // ResizeObserver로 컨테이너 크기 변화를 감지해 명시적으로 reflow 한다.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      chartComponentRef.current?.chart?.reflow();
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);
  const len = trend.time.length;

  const flatLine = (
    value: number,
    color: string,
    name: string,
  ): Highcharts.SeriesLineOptions => ({
    type: 'line',
    name,
    data: hasDatetimeAxis
      ? timestampMs.map((x) => ({ x, y: value }))
      : new Array(len).fill(value),
    color,
    dashStyle: 'Dash',
    lineWidth: 1.5,
    marker: { enabled: false },
    enableMouseTracking: false,
    zIndex: 1,
  });

  const options: Highcharts.Options = {
    time: { useUTC: false },
    chart: { type: 'line', backgroundColor: 'transparent', spacingTop: 8 },
    title: { text: '' },
    credits: { enabled: false },
    legend: {
      enabled: true,
      align: 'left',
      verticalAlign: 'top',
      margin: 12,
      symbolWidth: 24,
    },
    xAxis: {
      type: hasDatetimeAxis ? 'datetime' : undefined,
      categories: hasDatetimeAxis ? undefined : trend.time,
      tickInterval: hasDatetimeAxis ? undefined : 3,
      tickPixelInterval: hasDatetimeAxis ? 72 : undefined,
      lineColor: '#e0e0e0',
      labels: {
        format: hasDatetimeAxis ? '{value:%H:%M}' : undefined,
        style: { fontSize: '11px', color: '#737579' },
      },
    },
    yAxis: {
      min: yMin,
      max: yMax,
      startOnTick: false,
      endOnTick: false,
      title: {
        text: '(℃)',
        align: 'high',
        rotation: 0,
        offset: 0,
        y: -8,
        style: { color: '#737579' },
      },
      gridLineColor: '#eeeeee',
      labels: { style: { fontSize: '11px', color: '#737579' } },
    },
    tooltip: {
      shared: true,
      headerFormat: hasDatetimeAxis
        ? '<span style="font-size: 10px">{point.key:%H:%M}</span><br/>'
        : undefined,
      valueSuffix: '℃',
      valueDecimals: 1,
    },
    plotOptions: {
      series: { animation: !prefersReducedMotion() },
      line: {
        marker: { enabled: false, symbol: 'circle', radius: 3 },
        states: { hover: { lineWidthPlus: 0 }, inactive: { opacity: 1 } },
      },
    },
    series: [
      {
        type: 'line',
        name: '체감온도',
        data: hasDatetimeAxis
          ? trend.feelsLike.map((y, i) => ({ x: timestampMs[i], y }))
          : trend.feelsLike,
        color: FEELS_COLOR,
        lineWidth: 2.5,
        zIndex: 4,
      },
      flatLine(caution, SENSOR_STATUS_HEX.WARN, `주의(${caution}℃)`),
      flatLine(warning, SENSOR_STATUS_HEX.ALRT, `경고(${warning}℃)`),
      flatLine(danger, SENSOR_STATUS_HEX.RISK, `위험(${danger}℃)`),
    ],
  };

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <HighchartsReact
        ref={chartComponentRef}
        highcharts={Highcharts}
        options={options}
        containerProps={{ style: { height: '100%', width: '100%' } }}
      />
    </div>
  );
};

export default ApparentTempChart;
