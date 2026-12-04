export default function MarkerIcon({ color }) {
  const iconColor = color || 'currentColor';
  //#acafb2
  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
    >
      <g id='icon' transform='translate(4.397 4.397)'>
        <rect
          id='사각형_15'
          data-name='사각형 15'
          width='24'
          height='24'
          transform='translate(-4.397 -4.397)'
          fill='none'
        />
        <g
          id='_7911e15e45bc4e814d791f7e7c63bde4'
          data-name='7911e15e45bc4e814d791f7e7c63bde4'
          transform='translate(-0.282 -1.677)'
        >
          <path
            id='패스_3636'
            data-name='패스 3636'
            d='M.739,8.514a7.8,7.8,0,1,1,15.6.053v.088a11.52,11.52,0,0,1-3.534,7.412,20.506,20.506,0,0,1-3.649,3,.945.945,0,0,1-1.237,0,20.134,20.134,0,0,1-5.133-4.806A9.983,9.983,0,0,1,.739,8.54Z'
            transform='translate(-0.739 -0.739)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.6'
            fillRule='evenodd'
          />
          <circle
            id='타원_64'
            data-name='타원 64'
            cx='2.5'
            cy='2.5'
            r='2.5'
            transform='translate(5.3 5.424)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.6'
          />
        </g>
      </g>
    </svg>
  );
}
