export default function PasswordIcon({
  state,
  width = '20px',
  height = '20px',
  color,
}) {
  const iconColor = color || 'currentColor';

  switch (state) {
    case 'show':
      return (
        <svg aria-hidden='true'
          id='icon_show_gr20'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 20 20'
        >
          <rect
            id='
            사각형_3456'
            data-name='사각형 3456'
            width='20'
            height='20'
            fill='none'
          />
          <path
            id='패스_3628'
            data-name='패스 3628'
            d='M24.383,55.992c-5.988,0-8.383,5.39-8.383,5.39s2.4,5.389,8.383,5.389,8.383-5.389,8.383-5.389S30.372,55.992,24.383,55.992Z'
            transform='translate(-14.384 -51.383)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.2'
          />
          <ellipse
            id='타원_26'
            data-name='타원 26'
            cx='2.531'
            cy='2.531'
            rx='2.531'
            ry='2.531'
            transform='translate(7.47 7.469)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.2'
          />
        </svg>
      );

    default:
      return (
        <svg aria-hidden='true'
          id='icon_hide_gr20'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 20 20'
        >
          <rect
            id='사각형_3456'
            data-name='사각형 3456'
            width='20'
            height='20'
            fill='none'
          />
          <path
            id='패스_3628'
            data-name='패스 3628'
            d='M24.383,55.992c-5.988,0-8.383,5.39-8.383,5.39s2.4,5.389,8.383,5.389,8.383-5.389,8.383-5.389S30.372,55.992,24.383,55.992Z'
            transform='translate(-14.384 -51.383)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.2'
          />
          <ellipse
            id='타원_26'
            data-name='타원 26'
            cx='2.531'
            cy='2.531'
            rx='2.531'
            ry='2.531'
            transform='translate(7.47 7.469)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='1.2'
          />
          <line
            id='선_5'
            data-name='선 5'
            x1='13'
            y2='13'
            transform='translate(3.5 3.5)'
            fill='none'
            stroke={iconColor}
            strokeLinecap='round'
            strokeWidth='1.2'
          />
        </svg>
      );
  }
}
