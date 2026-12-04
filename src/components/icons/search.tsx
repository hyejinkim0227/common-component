export default function SearchIcon({ width = '16px', height = '16px', color }) {
  const iconColor = color || 'currentColor';
  //--color-gray-500
  return (
    <svg aria-hidden='true'
      id='icon_search_gr16'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 16 16'
    >
      <rect
        id='사각형_3671'
        data-name='사각형 3671'
        width='16'
        height='16'
        fill='none'
      />
      <path
        id='ed1d9a96e08c7d171bdc1dc48375c011'
        d='M24.753,24.071a4.67,4.67,0,1,0-3.58,1.675,4.637,4.637,0,0,0,3-1.093L27.8,28.286a.426.426,0,0,0,.6,0,.437.437,0,0,0,0-.6Zm-3.6.829a3.827,3.827,0,1,1,3.827-3.827A3.823,3.823,0,0,1,21.156,24.9Z'
        transform='translate(-14.506 -14.405)'
        fill={iconColor}
        stroke={iconColor}
        strokeWidth='0.2'
      />
    </svg>
  );
}
