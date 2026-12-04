import type { ComponentType } from 'react';

type IconProps = Record<string, string | number | boolean>;
type IconVariant = { name: string; props: IconProps };

const modules = import.meta.glob<Record<string, ComponentType<IconProps>>>(
  '../components/icons/*.tsx',
  { eager: true },
);
const typeVariants = (values: string[]) =>
  values.map((type) => ({ name: type, props: { type } }));
const stateVariants = (values: string[]) =>
  values.map((state) => ({ name: state, props: { state } }));
const standard = { name: '기본', props: {} };

const variants: Record<string, IconVariant[]> = {
  alertBell: [{ name: '기본', props: { color: 'currentColor' } }],
  bigArrow: typeVariants(['up', 'down']),
  triangleArrow: typeVariants(['up', 'down']),
  pin_sensor: typeVariants(['apparentTemp', 'tilt']),
  siteInfo: typeVariants(['off', 'on']),
  workerRiskDot: [
    ...typeVariants(['정상', '주의', '위험', '기타']),
    ...['정상', '주의', '위험', '기타'].map((type) => ({
      name: `${type} · 선택됨`,
      props: { type, selected: true },
    })),
  ],
  feamemanIcon: [{ name: '기본', props: { width: 40, height: 40 } }],
  manIcon: [{ name: '기본', props: { width: 40, height: 44, value: 60 } }],
  manbgIcon: [{ name: '기본', props: { width: 66, height: 40 } }],
  arrows: typeVariants(['next', 'prev', 'up', 'down', 'first', 'last']),
  cctv: typeVariants(['off', 'on']),
  cctv_fixed: typeVariants(['off', 'on']),
  checkbox_Default: [
    standard,
    ...stateVariants(['selected', 'disabled', 'selected-disabled']),
  ],
  dash_status: typeVariants(['success', 'error']),
  equipments: typeVariants([
    'equipment',
    'crane',
    'conduction',
    'gas',
    'cctv',
    'fixcctv',
    'iotcctv',
  ]),
  favorite: typeVariants(['large', 'small-off', 'small-on']),
  password: [standard, ...stateVariants(['show'])],
  pin: typeVariants(['blue', 'red']),
  radio_Default: [
    standard,
    ...stateVariants(['selected', 'disabled', 'selected-disabled']),
  ],
  selectbox_arrow: [standard, ...stateVariants(['show'])],
  sorting: typeVariants(['up', 'down']),
  toast: typeVariants(['success', 'warning', 'error']),
  Tree: typeVariants(['add', 'minus']),
  vehicleEntry: typeVariants(['entvhcl', 'lvvhcl', 'rmnd']),
  weather: typeVariants([
    ...['1', '3', '4'].flatMap((sky) =>
      [0, 1, 2, 3, 4].map((rain) => `${sky}_${rain}`),
    ),
    'clouds_fill_rain_snow',
    'clouds_fill_shower',
    'clouds_fill_snow',
  ]),
  zoneSection: [1, 2].flatMap((zone) =>
    Array.from({ length: zone === 1 ? 8 : 5 }, (_, index) => ({
      name: `구역 ${zone} / 섹션 ${index + 1}`,
      props: { zone, section: index + 1 },
    })),
  ),
};

const aliases: Record<string, string> = {
  alertBell: '경보 알림 벨',
  apparentTempGlyph: '센서 체감 온도',
  dustGlyph: '센서 미세먼지',
  equipment: '장비 마커',
  equipmentGlyph: '장비',
  eyeSlashGlyph: '숨김',
  fixedCctvGlyph: '고정 CCTV 카메라',
  movingCctvGlyph: '이동 CCTV 카메라',
  patrol: '순찰',
  pin_beacon: '비콘 마커',
  pin_sensor: '센서 마커',
  pin_vehicle_tracker: '차량 트래커 마커',
  recommendPatrol: '추천 순찰',
  sensorAlertBtn: '센서 알림',
  sensorWarning: '센서 위험 경고',
  siteInfo: '현장 정보',
  tiltGlyph: '센서 기울기',
  pin_twowayradio: '무전기',
  warningLight: '경광등',
  windDirection: '풍향',
  windSpeed: '풍속',
  workerRiskDot: '근로자 위험도',
  workers: '근로자',
  zoom_in: '확대',
  zoom_out: '축소',
  addBtn: '추가',
  arrows: '화살표 방향 이전 다음',
  calendar: '달력 날짜',
  cctv: '카메라',
  cctv_fixed: '고정 카메라',
  checkbox_Default: '체크박스',
  clock: '시계 시간',
  close: '닫기',
  copy: '복사',
  copy_check: '복사 완료',
  deleteBtn: '삭제',
  edit: '수정 편집',
  error: '오류',
  favorite: '즐겨찾기',
  File: '파일 첨부',
  help: '도움말',
  IconCloseBtn: '닫기',
  location: '위치',
  marker: '위치 마커',
  menu: '메뉴',
  notify: '알림',
  password: '비밀번호',
  pause: '일시정지',
  play: '재생',
  radio_Default: '라디오 선택',
  refresh: '새로고침',
  search: '검색 돋보기',
  setting: '설정',
  weather: '날씨',
  zoneSection: '구역 섹션',
};

const namedExports: Record<string, Record<string, string>> = {
  manIcon: { manIcon: 'DashBoardManIcon' },
  manbgIcon: { manbgIcon: 'DashBoardBgIcon' },
  feamemanIcon: { feamemanIcon: 'DashBoardBgIcon' },
  zoom: { zoom_in: 'IconZoomIn', zoom_out: 'IconZoomOut' },
};

export const icons = Object.entries(modules)
  .flatMap(([path, exports]) => {
    const file = path.slice(path.lastIndexOf('/') + 1, -4);
    if (file === 'ghLogo' || file === 'logo') return [];
    return Object.entries(namedExports[file] ?? { [file]: 'default' }).map(
      ([name, exported]) => ({
        name,
        file,
        exported,
        Icon: exports[exported],
        aliases: aliases[name] ?? '',
        variants: variants[name] ?? [standard],
      }),
    );
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'en'));

export type CatalogIcon = (typeof icons)[number];

export function getIconCode(icon: CatalogIcon, variant: IconVariant) {
  const name =
    icon.exported === 'default'
      ? `Icon${icon.name.replace(/^Icon/, '').replace(/(^|_)([a-z])/gi, (_, _prefix, letter: string) => letter.toUpperCase())}`
      : icon.exported;
  const props = Object.entries(variant.props).map(([key, value]) =>
    typeof value !== 'string'
      ? `${key}={${value}}`
      : `${key}=${JSON.stringify(value)}`,
  );
  const importName = icon.exported === 'default' ? name : `{ ${name} }`;
  return `import ${importName} from '@/components/icons/${icon.file}';\n\n<${name}${props.length ? ' ' + props.join(' ') : ''} />`;
}
