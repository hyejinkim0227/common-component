export default function CheckBoxIcon({
  state,
  width = '16px',
  height = '16px',
  color,
}) {
  const iconColor = color || 'currentColor';
  switch (state) {
    case 'selected':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g id='check_Selected_16' transform='translate(-780 -548)'>
            <g id='check_off_16' transform='translate(780 548)'>
              <rect
                id='사각형_3460'
                data-name='사각형 3460'
                width='16'
                height='16'
                rx='3'
                fill={iconColor}
              />
            </g>
            <path
              id='패스_3633'
              data-name='패스 3633'
              d='M-12224.678,6131.236l2.68,2.876,5.432-5.431'
              transform='translate(13008.622 -5575.396)'
              fill='none'
              stroke='#fff'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
            />
          </g>
        </svg>
      );

    case 'disabled':
      return (
        <svg aria-hidden='true'
          id='check_Disabled'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g
            id='사각형_3460'
            data-name='사각형 3460'
            fill='var(--color-gray-100)'
            stroke='var(--color-gray-300)'
            strokeWidth='1'
          >
            <rect width='16' height='16' rx='3' stroke='none' />
            <rect x='0.5' y='0.5' width='15' height='15' rx='2.5' fill='none' />
          </g>
        </svg>
      );

    case 'selected-disabled':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g id='check_Dis-Selected_16' transform='translate(-780 -548)'>
            <g id='check_off_16' transform='translate(780 548)'>
              <rect
                id='사각형_3460'
                data-name='사각형 3460'
                width='16'
                height='16'
                rx='3'
                fill='var(--color-gray-400)'
              />
            </g>
            <path
              id='패스_3633'
              data-name='패스 3633'
              d='M-12224.678,6131.236l2.68,2.876,5.432-5.431'
              transform='translate(13008.622 -5575.396)'
              fill='none'
              stroke='#f8f8f8'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
            />
          </g>
        </svg>
      );

    default:
      return (
        <svg aria-hidden='true'
          id='check_Default'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g
            id='사각형_3460'
            data-name='사각형 3460'
            fill='none'
            stroke='var(--color-gray-400)'
            strokeWidth='1'
          >
            <rect width='16' height='16' rx='3' stroke='none' />
            <rect x='0.5' y='0.5' width='15' height='15' rx='2.5' fill='none' />
          </g>
        </svg>
      );
  }
}
