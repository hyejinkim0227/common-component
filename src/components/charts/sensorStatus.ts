export const SENSOR_ALARM_EVENT_TYPE = {
  THRESHOLD: 'THRESHOLD',
  COMM_FAILURE: 'COMM_FAILURE',
  COMM_RECOVERY: 'COMM_RECOVERY',
  HEARTBEAT: 'HEARTBEAT',
} as const;

export type SensorAlarmEventType =
  (typeof SENSOR_ALARM_EVENT_TYPE)[keyof typeof SENSOR_ALARM_EVENT_TYPE];

/**
 * 센서 상태 코드 (hadong-sensor 백엔드 실제 코드값, SensorConstant.java 기준)
 * - tilt.x_status / y_status / z_status / vibrate_status
 * - apparent_temp.feels_like_status
 * NML=정상, WARN=주의, ALRT=경고, RISK=위험. LOST(연결이상)는 상태 뱃지가 아니라
 * 카드 하단의 `connected` 여부로 별도 표시한다.
 */
export const SENSOR_STATUS = {
  NORMAL: 'NML',
  CAUTION: 'WARN',
  WARNING: 'ALRT',
  DANGER: 'RISK',
} as const;

export type SensorStatus = (typeof SENSOR_STATUS)[keyof typeof SENSOR_STATUS];

/** 연결 이상(LOST) — 뱃지 4단계와 별개로 취급하는 연결 상태 코드 */
export const LOST_STATUS = 'LOST' as const;

/** 백엔드가 실제로 내려줄 수 있는 상태값 전체 (뱃지 4단계 + 연결이상) */
export type RawSensorStatus = SensorStatus | typeof LOST_STATUS;

/** 상태 코드 → 한글 라벨 */
export const SENSOR_STATUS_LABEL: Record<SensorStatus, string> = {
  NML: '정상',
  WARN: '주의',
  ALRT: '경고',
  RISK: '위험',
};

/** 상태 코드 → 색상 토큰 (styled-components 용) */
export const SENSOR_STATUS_COLOR: Record<SensorStatus, string> = {
  NML: 'var(--color-success)',
  WARN: 'var(--color-warning)',
  ALRT: 'var(--color-dash-warning)',
  RISK: 'var(--color-error)',
};

/** 상태 코드 → raw hex (Highcharts 차트 전용) */
export const SENSOR_STATUS_HEX: Record<SensorStatus, string> = {
  NML: '#3abf59',
  WARN: '#ffc244',
  ALRT: '#ff8b43',
  RISK: '#ff574e',
};
