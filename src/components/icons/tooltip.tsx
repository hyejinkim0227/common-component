export default function IconToolTip({
  width = '18px',
  height = '18px',
  //color = 'currentColor',
}) {
  return (
    <svg aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 18 18'
      fill='none'
    >
      <path
        d='M9 17.125C13.4873 17.125 17.125 13.4873 17.125 9C17.125 4.51269 13.4873 0.875 9 0.875C4.51269 0.875 0.875 4.51269 0.875 9C0.875 13.4873 4.51269 17.125 9 17.125Z'
        fill='#ACAFB2'
      />
      <path
        d='M9 13.0625V8.6875'
        stroke='white'
        strokeWidth='2.125'
        strokeLinecap='round'
      />
      <circle
        cx='1.25'
        cy='1.25'
        r='1.25'
        transform='matrix(1 0 0 -1 7.75 6.5)'
        fill='white'
      />
    </svg>
  );
}
