import {
  buildSensorMonitoringSearch,
  type SensorAlarmRow,
  type SensorMonitoringSearch,
} from './sensorMonitoringSearch';

export type NotificationTargetInput = {
  detailPageUrl?: string | null;
  listPageUrl?: string | null;
  notifiType?: string | null;
  docId?: string | number | null;
};

export type NotificationNavigationInput = NotificationTargetInput &
  SensorAlarmRow & {
    type?: string | null;
    sensorType?: string | null;
    ntcnDt?: string | null;
  };

export type NotificationNavigationTarget = {
  pathname: string;
  state?: {
    sensorMonitoringSearch: SensorMonitoringSearch;
  };
};

const SENSOR_MONITORING_PATH: Record<string, string> = {
  GAS: '/IoTmanagement/sensor/gassensormonitoring',
  TILT: '/IoTmanagement/sensor/tilt',
  WIND: '/IoTmanagement/sensor/windsensormonitoring',
  APPARENT_TEMP: '/IoTmanagement/sensor/feelslike',
  NOISE: '/IoTmanagement/sensor/noisesensormonitoring',
  DUST: '/IoTmanagement/sensor/dustsensormonitoring',
};

const isSafeRelativePath = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');

const resolveDocumentId = (
  docId: NotificationTargetInput['docId'],
): number | null => {
  const value = Number(docId);
  return Number.isInteger(value) && value > 0 ? value : null;
};

export const resolveNotificationTarget = (
  input: NotificationTargetInput,
): string | null => {
  if (input.detailPageUrl !== undefined && input.detailPageUrl !== null) {
    return isSafeRelativePath(input.detailPageUrl) ? input.detailPageUrl : null;
  }

  const docId = resolveDocumentId(input.docId);
  if (docId === null) return null;

  if (input.notifiType === 'WRKS_STOP') {
    return `/saftyhealth/stopworkauthority/detail/${docId}`;
  }
  if (input.notifiType === 'SOS') {
    return `/saftyhealth/sosemergencycall/detail/${docId}`;
  }
  return null;
};

export const resolveNotificationNavigationTarget = (
  input: NotificationNavigationInput,
): NotificationNavigationTarget | null => {
  const notificationType = input.notifiType ?? input.type;

  if (notificationType === 'SENSOR_ALARM') {
    const pathname = input.sensorType
      ? SENSOR_MONITORING_PATH[input.sensorType]
      : null;
    if (!pathname) return null;

    return {
      pathname,
      state: {
        sensorMonitoringSearch: buildSensorMonitoringSearch({
          alarmStatus: input.alarmStatus,
          notifiDate: input.notifiDate ?? input.ntcnDt,
        }),
      },
    };
  }

  const pathname = resolveNotificationTarget({
    ...input,
    notifiType: notificationType,
  });
  return pathname ? { pathname } : null;
};

export const resolveNotificationListTarget = (
  input: NotificationTargetInput,
): string | null => {
  if (input.listPageUrl !== undefined && input.listPageUrl !== null) {
    return isSafeRelativePath(input.listPageUrl) ? input.listPageUrl : null;
  }

  if (input.notifiType === 'WRKS_STOP') {
    return '/saftyhealth/stopworkauthority';
  }
  if (input.notifiType === 'SOS') {
    return '/saftyhealth/sosemergencycall';
  }
  return null;
};
