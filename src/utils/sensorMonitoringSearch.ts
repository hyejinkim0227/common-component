import dayjs from 'dayjs';

/**
 * 알림센터 → 센서 모니터링 화면 이동 시 넘길 검색조건을 만든다.
 *
 * 모니터링 화면은 기본값(오늘 하루 / 상태 RISK)으로 뜨기 때문에,
 * 알람을 클릭해도 어제 알람이나 WARN 알람은 목록에서 걸러져 보이지 않는다.
 * 알람 행이 이미 들고 있는 값(상태·발생일시)을 그대로 실어 보낸다.
 *
 * 센서를 특정하는 값(센서명·설치위치)은 싣지 않는다. 모니터링 화면 검색조건에
 * 대응하는 입력칸이 없어 화면에 드러나지 않는 필터가 되고, 검색 초기화로도
 * 풀 수 없기 때문이다. 어느 센서의 알람인지는 목록의 설치위치·장비 ID 로 확인한다.
 */

export type SensorAlarmRow = {
  alarmStatus?: string | null;
  notifiDate?: string | null;
};

export type SensorMonitoringSearch = {
  status?: string;
  searchStartDt?: string;
  searchEndDt?: string;
};

/** 모니터링 화면 검색조건이 쓰는 날짜 포맷 */
const DATE_TIME_FORMAT = 'YYYY-MM-DDTHH:mm:ss';

const trimmed = (value: string | null | undefined): string | undefined => {
  const text = typeof value === 'string' ? value.trim() : '';
  return text === '' ? undefined : text;
};

/**
 * 알람 발생일 하루(00:00:00~23:59:59)를 조회 기간으로 잡는다.
 * 발생 시각만 콕 집으면 전후 측정값을 못 보므로 하루 단위로 넓힌다.
 */
const resolveDateRange = (
  notifiDate: string | null | undefined,
): Pick<SensorMonitoringSearch, 'searchStartDt' | 'searchEndDt'> => {
  if (!notifiDate) return {};

  const alarmDate = dayjs(notifiDate);
  if (!alarmDate.isValid()) return {};

  return {
    searchStartDt: alarmDate.startOf('day').format(DATE_TIME_FORMAT),
    searchEndDt: alarmDate.endOf('day').format(DATE_TIME_FORMAT),
  };
};

export const buildSensorMonitoringSearch = (
  row: SensorAlarmRow | null | undefined,
): SensorMonitoringSearch => {
  if (!row) return {};

  return {
    ...(trimmed(row.alarmStatus) && { status: trimmed(row.alarmStatus) }),
    ...resolveDateRange(row.notifiDate),
  };
};
