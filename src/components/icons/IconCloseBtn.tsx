export default function IconCloseBtn({
  width = '16px',
  height = '16px',
  color = 'currentColor',
}) {
  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 16 16'
    >
      <rect
        id='사각형_3776'
        data-name='사각형 3776'
        width='16'
        height='16'
        fill='none'
      />
      <circle
        id='타원_71'
        data-name='타원 71'
        cx='6.5'
        cy='6.5'
        r='6.5'
        transform='translate(1.5 1.5)'
        fill='#4f5155'
      />
      <line
        id='선_8'
        data-name='선 8'
        y1='4.285'
        x2='4.285'
        transform='translate(5.857 5.857)'
        fill='none'
        stroke='#fff'
        strokeLinecap='round'
        strokeWidth='1.2'
      />
      <line
        id='선_9'
        data-name='선 9'
        x1='4.285'
        y1='4.285'
        transform='translate(5.857 5.857)'
        fill='none'
        stroke='#fff'
        strokeLinecap='round'
        strokeWidth='1.2'
      />
    </svg>
  );
}
