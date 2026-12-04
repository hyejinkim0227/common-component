// #4f5155

interface IconSideBarProps {
  width?: string;
  height?: string;
  color?: string;
  ariaLabel?: string;
}

export default function IconSideBar({
  width = '28px',
  height = '28px',
  color = 'currentColor',
  ariaLabel,
}: IconSideBarProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      xmlnsXlink='http://www.w3.org/1999/xlink'
      width={width}
      height={height}
      viewBox='0 0 28 28'
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel ? 'true' : undefined}
    >
      <defs>
        <clipPath id='clip'>
          <use xlinkHref='#fill' />
        </clipPath>
        <clipPath id='clip-2'>
          <use xlinkHref='#fill-2' />
        </clipPath>
        <clipPath id='clip-3'>
          <use xlinkHref='#fill-3' />
        </clipPath>
      </defs>
      <g id='icon_lnb_bk28' transform='translate(19724 12962)'>
        <rect
          id='사각형_3582'
          data-name='사각형 3582'
          width='28'
          height='28'
          transform='translate(-19724 -12962)'
          fill='none'
        />
        <g
          id='사각형_3576'
          data-name='사각형 3576'
          transform='translate(-19720 -12956)'
          fill='none'
          stroke={color}
          strokeWidth='1.2'
        >
          <rect width='20' height='16' rx='2' stroke='none' />
          <rect
            x='0.6'
            y='0.6'
            width='18.8'
            height='14.8'
            rx='1.4'
            fill='none'
          />
        </g>
        <rect
          id='사각형_3577'
          data-name='사각형 3577'
          width='1.2'
          height='16'
          transform='translate(-19714 -12956)'
          fill={color}
        />
        <g
          id='사각형_3578'
          data-name='사각형 3578'
          transform='translate(-19717.699 -12953)'
          fill='none'
          stroke={color}
          strokeWidth='1.2'
        >
          <rect id='fill' width='2.6' height='1' stroke='none' />
          <path
            d='M0,0.3999999761581421h2.5999999046325684M1.9999998807907104,0v1M2.5999999046325684,0.6000000238418579h-2.5999999046325684M0.6000000238418579,1v-1'
            fill='none'
            clipPath='url(#clip)'
          />
        </g>
        <g
          id='사각형_3579'
          data-name='사각형 3579'
          transform='translate(-19717.699 -12950.5)'
          fill='none'
          stroke={color}
          strokeWidth='1.2'
        >
          <rect id='fill-2' width='2.6' height='1' stroke='none' />
          <path
            d='M0,0.3999999761581421h2.5999999046325684M1.9999998807907104,0v1M2.5999999046325684,0.6000000238418579h-2.5999999046325684M0.6000000238418579,1v-1'
            fill='none'
            clipPath='url(#clip-2)'
          />
        </g>
        <g
          id='사각형_3580'
          data-name='사각형 3580'
          transform='translate(-19717.699 -12948)'
          fill='none'
          stroke={color}
          strokeWidth='1.2'
        >
          <rect id='fill-3' width='2.6' height='1' stroke='none' />
          <path
            d='M0,0.3999999761581421h2.5999999046325684M1.9999998807907104,0v1M2.5999999046325684,0.6000000238418579h-2.5999999046325684M0.6000000238418579,1v-1'
            fill='none'
            clipPath='url(#clip-3)'
          />
        </g>
      </g>
    </svg>
  );
}
