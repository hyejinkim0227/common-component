import { MARKER_ICON_SIZE } from '@/components/module/markerIconSize';

/** 비콘 핀 기본 치수 — 라벨 오프셋 계산과 같은 정본을 쓴다 (markerIconSize) */
const [BEACON_W, BEACON_H] = MARKER_ICON_SIZE.beacon;

interface Props {
  width?: string;
  height?: string;
  style?: React.CSSProperties;
}

/**
 * 비콘 수신기 마커 아이콘.
 *
 * 물방울 외곽선(흰 테두리 + 드롭섀도)은 CCTV(`cctv.tsx`)·중장비(`equipment.tsx`)와
 * 같은 도형이다. 같은 지도 위에 서는 마커라 실루엣이 어긋나면 한 세트로 안 보인다.
 * 색과 안쪽 글리프만 비콘 것으로 바꿨다.
 *
 * 글리프는 가운데 점에서 좌우로 퍼지는 동심호 — BLE 송출을 뜻한다.
 * 와이파이 아이콘이 한쪽으로만 퍼지는 부채꼴인 것과 구분된다.
 * (같은 수신기 관리 화면에 비콘·와이파이가 함께 뜬다.)
 *
 * viewBox 는 44x47 로 두고 실제 크기는 props 로 받는다.
 * `preserveAspectRatio` 기본값(xMidYMid meet)이라 비율이 다른 크기를 줘도 찌그러지지 않는다.
 */
export default function IconPinBeacon({
  width = `${BEACON_W}px`,
  height = `${BEACON_H}px`,
  style,
}: Props) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 44 47'
      fill='none'
      style={style}
    >
      <g filter='url(#filter_beacon_pin_shadow)'>
        {/* 물방울 본체 — 색만 비콘 것으로 바꾼 것 외에는 중장비 아이콘과 같은 패스 */}
        <path
          d='M22.3171 40.4284L18.9412 33.3673L18.4653 33.262C14.9788 32.4907 11.8134 30.5551 9.55202 27.8119C8.42495 26.4446 7.54692 24.9166 6.94232 23.2701C6.31704 21.5674 6 19.7773 6 17.9496C6 13.7604 7.66217 9.8211 10.6803 6.8572C13.7034 3.88841 17.7243 2.25342 22.0023 2.25342C26.28 2.25342 30.3008 3.88841 33.324 6.85721C36.3423 9.8212 38.0046 13.7605 38.0046 17.9496C38.0046 21.4629 36.8482 24.7842 34.6603 27.5543C32.5367 30.243 29.5356 32.212 26.2098 33.0985L25.7641 33.2173L22.3171 40.4284Z'
          fill='#3E90FF'
        />
        {/* 흰 테두리 */}
        <path
          d='M22.317 38.1098L25.0608 32.3699L25.9522 32.1322C29.0709 31.3009 31.8848 29.455 33.8755 26.9345C35.9226 24.3427 37.0046 21.2357 37.0046 17.9496C37.0046 14.0311 35.4486 10.3451 32.6234 7.57071C29.7882 4.78666 26.0163 3.25342 22.0023 3.25342C17.988 3.25342 14.216 4.78666 11.381 7.57069C8.55586 10.345 7 14.031 7 17.9496C7 19.6593 7.29642 21.3334 7.88103 22.9254C8.44666 24.4657 9.26848 25.8958 10.3236 27.1758C12.4437 29.7476 15.4118 31.5623 18.6813 32.2856L19.6332 32.4962L22.317 38.1098ZM22.3172 42.7469L18.2493 34.2384C10.6646 32.5604 5 25.9048 5 17.9496C5 8.72881 12.6116 1.25342 22.0023 1.25342C31.3922 1.25342 39.0046 8.72881 39.0046 17.9496C39.0046 25.6537 33.6915 32.139 26.4674 34.0648L22.3172 42.7469Z'
          fill='white'
        />

        {/* 글리프: 가운데 송출점 */}
        <circle cx='22' cy='18' r='2.6' fill='white' />
        {/* 안쪽 호 (좌·우) */}
        <path
          d='M26.24 13.76A6 6 0 0 1 26.24 22.24'
          stroke='white'
          strokeWidth='1.8'
          strokeLinecap='round'
        />
        <path
          d='M17.76 22.24A6 6 0 0 1 17.76 13.76'
          stroke='white'
          strokeWidth='1.8'
          strokeLinecap='round'
        />
        {/* 바깥 호 (좌·우) */}
        <path
          d='M29.07 10.93A10 10 0 0 1 29.07 25.07'
          stroke='white'
          strokeWidth='1.8'
          strokeLinecap='round'
        />
        <path
          d='M14.93 25.07A10 10 0 0 1 14.93 10.93'
          stroke='white'
          strokeWidth='1.8'
          strokeLinecap='round'
        />
      </g>
      <defs>
        {/* 그림자 값(dx1 dy2 blur1 opacity .5)은 CCTV·중장비·센서 핀과 동일하다 */}
        <filter
          id='filter_beacon_pin_shadow'
          x='-1'
          y='0'
          width='48'
          height='48'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <feOffset dx='1' dy='2' />
          <feGaussianBlur stdDeviation='1' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0' />
          <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_beacon' />
          <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_beacon' result='shape' />
        </filter>
      </defs>
    </svg>
  );
}
