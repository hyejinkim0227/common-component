export default function RadioIcon({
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
          <g id='radio_Selected' transform='translate(-2 -2)'>
            <g
              id='타원_28'
              data-name='타원 28'
              transform='translate(2 2)'
              fill='none'
              stroke='var(--color-main-600)'
              strokeWidth='1'
            >
              <circle cx='8' cy='8' r='8' stroke='none' />
              <circle cx='8' cy='8' r='7.5' fill='none' />
            </g>
            <circle
              id='타원_29'
              data-name='타원 29'
              cx='5'
              cy='5'
              r='5'
              transform='translate(5 5)'
              fill={iconColor} /* fill="var(--color-main-600)" */
            />
          </g>
        </svg>
      );

    case 'disabled':
      return (
        <svg aria-hidden='true'
          id='radio_Disabled'
          xmlns='http://www.w3.org/2000/svg'
          width='16'
          height='16'
          viewBox='0 0 16 16'
        >
          <g
            id='타원_28'
            data-name='타원 28'
            fill='var(--color-gray-100)'
            stroke='var(--color-gray-300)'
            strokeWidth='1'
          >
            <circle cx='8' cy='8' r='8' stroke='none' />
            <circle cx='8' cy='8' r='7.5' fill='none' />
          </g>
        </svg>
      );

    case 'selected-disabled':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width='16'
          height='16'
          viewBox='0 0 16 16'
        >
          <g id='radio_Dis-Selected_16' transform='translate(-2 -2)'>
            <g
              id='타원_28'
              data-name='타원 28'
              transform='translate(2 2)'
              fill='none'
              stroke='var(--color-gray-700)'
              strokeWidth='1'
            >
              <circle cx='8' cy='8' r='8' stroke='none' />
              <circle cx='8' cy='8' r='7.5' fill='none' />
            </g>
            <circle
              id='타원_29'
              data-name='타원 29'
              cx='5'
              cy='5'
              r='5'
              transform='translate(5 5)'
              fill='var(--color-gray-700)'
            />
          </g>
        </svg>
      );

    default:
      return (
        <svg aria-hidden='true'
          id='radio_Default'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g
            id='타원_28'
            data-name='타원 28'
            fill='none'
            stroke='var(--color-gray-400)'
            strokeWidth='1'
          >
            <circle cx='8' cy='8' r='8' stroke='none' />
            <circle cx='8' cy='8' r='7.5' fill='none' />
          </g>
        </svg>
      );
  }
}
