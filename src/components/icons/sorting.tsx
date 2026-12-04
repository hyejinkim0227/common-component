export default function IconSorting({
  type,
  width = '16px',
  height = '16px',
  color = 'currentColor',
}) {
  // on 일때 #4f5155/ off 일때 #acafb2
  switch (type) {
    case 'up':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 8 8'
        >
          <g id='sorting_up_on' transform='translate(-778 -219)'>
            <rect
              id='사각형_3731'
              data-name='사각형 3731'
              width='8'
              height='8'
              transform='translate(778 219)'
              fill='none'
            />
            <path
              id='다각형_3'
              data-name='다각형 3'
              d='M4,0,8,5H0Z'
              transform='translate(778 220.5)'
              fill={color}
            />
          </g>
        </svg>
      );
    case 'down':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 8 8'
        >
          <g id='sorting_down_off' transform='translate(-778 -227)'>
            <rect
              id='사각형_3732'
              data-name='사각형 3732'
              width='8'
              height='8'
              transform='translate(778 227)'
              fill='none'
            />
            <path
              id='다각형_2'
              data-name='다각형 2'
              d='M4,0,8,5H0Z'
              transform='translate(786 233.5) rotate(180)'
              fill={color}
            />
          </g>
        </svg>
      );
  }
}
