export default function IconPin({
  type,
  width = '32px',
  height = '32px',
}) {
  const getFillColor = () => {
    switch (type) {
      case 'red':
        return '#ef3a49';
      case 'blue':
        return '#3e90ff';
      default:
        return null;
    }
  };

  const fillColor = getFillColor();

  if (!fillColor) return null;

  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      xmlnsXlink='http://www.w3.org/1999/xlink'
      width={width}
      height={height}
      viewBox='0 0 34.164 36.304'
    >
      <defs>
        <filter
          id='패스_3645'
          x='3.703'
          y='1.394'
          width='30.461'
          height='34.91'
          filterUnits='userSpaceOnUse'
        >
          <feOffset dx='3' dy='3' in='SourceAlpha' />
          <feGaussianBlur stdDeviation='1.5' result='blur' />
          <feFlood floodOpacity='0.325' />
          <feComposite operator='in' in2='blur' />
          <feComposite in='SourceGraphic' />
        </filter>
      </defs>
      <g id='pin' transform='translate(-1103.118 -505.118)'>
        <rect
          id='사각형_3814'
          data-name='사각형 3814'
          width='32'
          height='32'
          transform='translate(1103.118 505.118)'
          fill='none'
        />
        <g id='pin-2' data-name='pin' transform='translate(1107.605 507.303)'>
          <g
            transform='matrix(1, 0, 0, 1, -4.49, -2.18)'
            filter='url(#패스_3645)'
          >
            <path
              id='패스_3645-2'
              data-name='패스 3645'
              d='M27.319,9.032A10.732,10.732,0,0,0,12.142,24.209v0L19.731,31.8l7.589-7.589,0,0a10.731,10.731,0,0,0,0-15.176ZM22.891,19.783a4.471,4.471,0,1,1,0-6.323,4.47,4.47,0,0,1,0,6.323Z'
              transform='translate(-3.8 -3)'
              fill={fillColor}
              //fill='#ef3a49'
            />
          </g>
          <path
            id='합치기_4'
            data-name='합치기 4'
            d='M3.232,19.412A11.447,11.447,0,0,1,19.541,3.347a11.443,11.443,0,0,1,.432,15.729l.011.014-.442.451-8.1,8.09ZM4.364,4.36a10.012,10.012,0,0,0,0,14.162l.12.123,6.964,6.961,7.081-7.084A10.014,10.014,0,0,0,4.364,4.36Zm2.544,7.153a4.6,4.6,0,1,1,4.606,4.606A4.607,4.607,0,0,1,6.908,11.514Z'
            fill='#fff'
          />
        </g>
      </g>
    </svg>
  );
}
