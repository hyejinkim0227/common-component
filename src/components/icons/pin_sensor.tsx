import { MARKER_ICON_SIZE } from '@/components/module/markerIconSize';

/** 센서 핀 기본 치수 — 라벨 오프셋 계산과 같은 정본을 쓴다 (markerIconSize) */
const [SENSOR_W, SENSOR_H] = MARKER_ICON_SIZE.sensor;

type SensorPinType = 'apparentTemp' | 'tilt';

interface Props {
  type: SensorPinType;
  width?: string;
  height?: string;
  style?: React.CSSProperties;
}

function ApparentTempPin({
  width = `${SENSOR_W}px`,
  height = `${SENSOR_H}px`,
  style,
}: Omit<Props, 'type'>) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 36 36' fill='none' style={style}>
      <g filter='url(#filter0_d_4289_61668)'>
        <path
          d='M5 1H29C30.6569 1 32 2.34315 32 4V28C32 29.6569 30.6569 31 29 31H5C3.34315 31 2 29.6569 2 28V4C2 2.34315 3.34315 1 5 1Z'
          fill='#45B8A1'
          stroke='white'
          strokeWidth='2'
        />
        <path
          d='M15 18V9C15 8.46957 15.2107 7.96086 15.5858 7.58579C15.9609 7.21071 16.4696 7 17 7C17.5304 7 18.0391 7.21071 18.4142 7.58579C18.7893 7.96086 19 8.46957 19 9V18'
          stroke='white'
          strokeWidth='1.5'
          strokeLinecap='round'
        />
        <path
          d='M17 17.75C18.7949 17.75 20.25 19.2051 20.25 21C20.25 22.7949 18.7949 24.25 17 24.25C15.2051 24.25 13.75 22.7949 13.75 21C13.75 19.2051 15.2051 17.75 17 17.75Z'
          stroke='white'
          strokeWidth='1.5'
        />
        <path
          d='M17 22C17.5523 22 18 21.5523 18 21C18 20.4477 17.5523 20 17 20C16.4477 20 16 20.4477 16 21C16 21.5523 16.4477 22 17 22Z'
          fill='white'
        />
        <path d='M19.0002 10H20.5002M19 11.7998H20.5M19 13.5H20.5' stroke='white' strokeLinecap='round' />
        <rect x='16.25' y='12' width='1.5' height='6' rx='0.75' fill='white' />
      </g>
      <defs>
        <filter
          id='filter0_d_4289_61668'
          x='0'
          y='0'
          width='36'
          height='36'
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
          <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_4289_61668' />
          <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_4289_61668' result='shape' />
        </filter>
      </defs>
    </svg>
  );
}

function TiltPin({
  width = `${SENSOR_W}px`,
  height = `${SENSOR_H}px`,
  style,
}: Omit<Props, 'type'>) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 36 36' fill='none' style={style}>
      <g filter='url(#filter0_d_4288_61544)'>
        <path
          d='M5 1H29C30.6569 1 32 2.34315 32 4V28C32 29.6569 30.6569 31 29 31H5C3.34315 31 2 29.6569 2 28V4C2 2.34315 3.34315 1 5 1Z'
          fill='#EA317E'
          stroke='white'
          strokeWidth='2'
        />
        <path d='M17.0039 24.8991V15.6431' stroke='white' strokeDasharray='2 2' />
        <path d='M9.22402 12.2268L17.2422 16.855' stroke='white' strokeDasharray='2 2' />
        <path d='M24.7794 12.227L16.7612 16.8551' stroke='white' strokeDasharray='2 2' />
        <path
          d='M16.1221 17.7921V11.7161H14.3711L16.9981 7.10107L19.6231 11.7161H17.8711V17.7931L16.1221 17.7921Z'
          fill='white'
        />
        <path
          d='M16.8064 16.4746L22.0692 19.5131L22.9447 17.9967L25.6279 22.5792L20.3187 22.5451L21.1947 21.0278L15.9319 17.9893L16.8064 16.4746Z'
          fill='white'
        />
        <path
          d='M17.1919 16.4744L11.9291 19.5129L11.0536 17.9965L8.37036 22.5791L13.6801 22.5457L12.8036 21.0276L18.0664 17.9891L17.1919 16.4744Z'
          fill='white'
        />
      </g>
      <defs>
        <filter
          id='filter0_d_4288_61544'
          x='0'
          y='0'
          width='36'
          height='36'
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
          <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_4288_61544' />
          <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_4288_61544' result='shape' />
        </filter>
      </defs>
    </svg>
  );
}

export default function PinSensorIcon({ type, width, height, style }: Props) {
  if (type === 'apparentTemp') {
    return <ApparentTempPin width={width} height={height} style={style} />;
  }
  return <TiltPin width={width} height={height} style={style} />;
}
