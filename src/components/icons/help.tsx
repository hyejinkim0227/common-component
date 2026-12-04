// #4f5155

export default function IconHelp({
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
      <g id='icon_help_28' transform='translate(4 4)'>
        <rect
          id='사각형_19'
          data-name='사각형 19'
          width='28'
          height='28'
          transform='translate(-4 -4)'
          fill='none'
        />
        <g
          id='타원_1'
          data-name='타원 1'
          fill='none'
          stroke={color}
          strokeWidth='1.2'
        >
          <circle cx='10' cy='10' r='10' stroke='none' />
          <circle cx='10' cy='10' r='9.4' fill='none' />
        </g>
        <text
          id='_'
          data-name='?'
          transform='translate(6.5 15.5)'
          fill={color}
          fontSize='15'
          fontFamily='Pretendard-Regular, Pretendard'
        >
          <tspan x='0' y='0'>
            ?
          </tspan>
        </text>
      </g>
    </svg>
  );
}
