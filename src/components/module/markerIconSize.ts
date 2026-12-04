/**
 * 지도 마커 아이콘 치수 정본 — `[너비, 높이]` px.
 *
 * 두 곳이 이 값을 읽는다.
 * - `DrawAreaCanvas` 의 `iconMeta` — leaflet divIcon 의 `iconSize`
 * - `markerLabelLayout` — 라벨을 아이콘 위로 띄우는 오프셋 계산
 *
 * **값이 갈라지면 라벨이 아이콘에 가려진다.** 2026-08-20 CCTV 명칭 가림 사고가 정확히
 * 그 경우였다(오프셋은 아이콘 높이를 모르는 리터럴이었다). 아이콘을 교체할 땐 여기만 고친다.
 *
 * leaflet·styled-components 를 끌고 오지 않는 순수 상수 모듈이라 node 환경 테스트에서 쓸 수 있다.
 * (`iconMeta` 는 leaflet 을 끌고 와서 테스트에서 import 할 수 없다 — 그래서 치수만 분리했다.)
 */
/**
 * 치수를 가진 아이콘 이름.
 *
 * `Record<string, ...>` 로 두면 존재하지 않는 키(`MARKER_ICON_SIZE.cctvv`)도 컴파일된다.
 * 소비자들이 **모듈 로드 시점**에 `[1]` 을 평가하므로 오타 하나가 import 단계에서
 * `undefined[1]` 로 터져 앱 전체를 죽인다. 그래서 키를 유니온으로 못 박는다.
 */
export type MarkerIconName =
  | 'cctv'
  | 'worker'
  | 'zone'
  | 'vehicle'
  | 'vehicleTracker'
  | 'pin'
  | 'beacon'
  | 'twoWayRadio'
  | 'dot'
  | 'sensor'
  | 'none';

export const MARKER_ICON_SIZE: Record<MarkerIconName, [number, number]> = {
  /** CCTV 고정형·이동형 (icon_cctv_off.svg / icon_cctv_fixed_off.svg) */
  cctv: [40, 47],
  /** 근로자 핀 */
  worker: [36, 42],
  /** 작업구역명 배지 */
  zone: [85, 15],
  /** 출입게이트 차량 핀 */
  vehicle: [36, 42],
  /** 차량 트래커 핀 (출입게이트 차량과 아이콘이 다르다) */
  vehicleTracker: [40, 43],
  /** 와이파이 등 범용 원형 핀 */
  pin: [32, 32],
  /**
   * 비콘 수신기 핀 (pin_beacon.tsx, viewBox 44x47).
   *
   * CCTV(40x47)·중장비와 같은 물방울 계열이라 폭을 맞췄다.
   * 높이는 viewBox 비율(44:47)에 맞춘 43 이다 — 40x47 로 두면 세로로 늘어난다.
   */
  beacon: [40, 43],
  /** 무전기 핀 */
  twoWayRadio: [32, 38],
  /** 근로자 점(정상·고위험) */
  dot: [16, 16],
  /** 전도·체감온도 센서 핀 (pin_sensor.tsx 기본 36x36) */
  sensor: [36, 36],
  /** 렌더하지 않는 마커 */
  none: [0, 0],
};
