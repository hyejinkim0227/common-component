export type SensorLevel = 'normal' | 'caution' | 'warning' | 'lost';

/** 상태별 색상 토큰 (dashboard.css) */
export const LEVEL_STYLE: Record<
  SensorLevel,
  { line: string; area: string; label: string }
> = {
  normal: {
    line: '--dash-success',
    area: '--dash-chart-area-green',
    label: '정상',
  },
  caution: {
    line: '--dash-warning',
    area: '--dash-chart-area-yellow',
    label: '주의',
  },
  warning: {
    line: '--dash-error',
    area: '--dash-chart-area-red',
    label: '경고',
  },
  lost: {
    line: '--dash-text-caption',
    area: '--dash-text-caption',
    label: '연결이상',
  },
};

/** 차트가 상태 색을 실제 색으로 풀 때 쓰는 토큰 목록 */
export const LEVEL_COLOR_VARS = [
  '--dash-success',
  '--dash-warning',
  '--dash-error',
  '--dash-text-caption',
  '--dash-chart-area-green',
  '--dash-chart-area-yellow',
  '--dash-chart-area-red',
] as const;

export interface ApparentTempTrend {
  /** 시각 라벨 (HH:mm) */
  time: string[];
  /** 실제 측정 시각 */
  timestamps?: string[];
  /** 체감온도(℃) (apparent_temp.feels_like) */
  feelsLike: Array<number | null>;
  /** 기온(℃) (apparent_temp.temperature) */
  temperature: Array<number | null>;
}

export interface ApparentTempThresholds {
  warn: number;
  alrt: number;
  risk: number;
  /** SUMMER | WINTER — 계절에 따라 임계값이 다름 */
  season: string;
}
