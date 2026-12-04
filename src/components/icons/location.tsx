interface IconLocationProps {
  width?: string;
  height?: string;
  color?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

export default function IconLocation({
  width = '28px',
  height = '28px',
  color = 'currentColor',
  style,
  ...props
}: IconLocationProps) {
  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 16 16'
      style={style}
      {...props}
    >
      <g id='icon_location_R16' transform='translate(4.203 4.203)'>
        <rect
          id='사각형_15'
          data-name='사각형 15'
          width='16'
          height='16'
          transform='translate(-4.203 -4.203)'
          fill='none'
        />
        <g
          id='_7911e15e45bc4e814d791f7e7c63bde4'
          data-name='7911e15e45bc4e814d791f7e7c63bde4'
          transform='translate(-1.857 -2.722)'
        >
          <path
            id='패스_3636'
            data-name='패스 3636'
            d='M.739,5.581a4.858,4.858,0,1,1,9.717.033v.055a7.174,7.174,0,0,1-2.2,4.616,12.77,12.77,0,0,1-2.272,1.871.589.589,0,0,1-.77,0,12.539,12.539,0,0,1-3.2-2.993A6.217,6.217,0,0,1,.739,5.6Z'
            transform='translate(0 0)'
            fill='none'
            stroke={color}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1'
            fillRule='evenodd'
          />
          <circle
            id='타원_64'
            data-name='타원 64'
            cx='1.557'
            cy='1.557'
            r='1.557'
            transform='translate(4.04 4.117)'
            fill='none'
            stroke={color}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1'
          />
        </g>
      </g>
    </svg>
  );
}
