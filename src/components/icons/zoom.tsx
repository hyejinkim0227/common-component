export function IconZoomIn({ width = '28px', height = '28px', color = 'currentColor' }) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 28 28'>
      <g transform='translate(0.271 0.271)'>
        <rect width='28' height='28' transform='translate(-0.271 -0.271)' fill='none' />
        <path d='M168,48h3.645v3.645' transform='translate(-149.917 -42.272)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <line y1='6' x2='6' transform='translate(15.729 5.729)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <path d='M51.645,171.645H48V168' transform='translate(-42.272 -149.917)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <line x1='6' y2='6' transform='translate(5.729 15.729)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <path d='M171.645,168v3.645H168' transform='translate(-149.917 -149.917)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <line x2='6' y2='6' transform='translate(15.729 15.729)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <path d='M48,51.645V48h3.645' transform='translate(-42.272 -42.272)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
        <line x1='6' y1='6' transform='translate(5.729 5.729)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' />
      </g>
    </svg>
  );
}

export function IconZoomOut({ width = '28px', height = '28px', color = 'currentColor' }) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 28 28'>
      <g transform='translate(4 4)'>
        <rect width='28' height='28' transform='translate(-4 -4)' fill='none' />
        <path d='M174.011,86l6.934,6.936-6.934,6.936' transform='translate(-161.697 -82.936)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.8' />
        <line x2='18.491' transform='translate(0.752 10)' fill='none' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.8' />
      </g>
    </svg>
  );
}
