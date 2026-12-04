// "#313334"

export default function IconClose({
  width = '28px',
  height = '28px',
  color = 'currentColor',
}) {
  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 28 28'
    >
      <rect
        id='사각형_18'
        data-name='사각형 18'
        width='28'
        height='28'
        fill='none'
      />
      <line
        id='선_3'
        data-name='선 3'
        y1='15.574'
        x2='15.574'
        transform='translate(5.36 6.213)'
        fill='none'
        stroke={color}
        strokeLinecap='round'
        strokeWidth='1.5'
      />
      <line
        id='선_4'
        data-name='선 4'
        x1='15.574'
        y1='15.574'
        transform='translate(5.36 6.213)'
        fill='none'
        stroke={color}
        strokeLinecap='round'
        strokeWidth='1.5'
      />
    </svg>
  );
}
