// #4f5155

export default function IconEtc({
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
      <g id='icon_etc_bk28' transform='translate(4 4)'>
        <rect
          id='사각형_19'
          data-name='사각형 19'
          width='28'
          height='28'
          transform='translate(-4 -4)'
          fill='none'
        />
        <circle
          id='타원_2'
          data-name='타원 2'
          cx='1.5'
          cy='1.5'
          r='1.5'
          transform='translate(8.5 2)'
          fill={color}
        />
        <circle
          id='타원_3'
          data-name='타원 3'
          cx='1.5'
          cy='1.5'
          r='1.5'
          transform='translate(8.5 8.5)'
          fill={color}
        />
        <circle
          id='타원_4'
          data-name='타원 4'
          cx='1.5'
          cy='1.5'
          r='1.5'
          transform='translate(8.5 15)'
          fill={color}
        />
      </g>
    </svg>
  );
}
