export default function IconDashArrow({
  width = '16px',
  height = '16px',
  color = '#1F82E6',
}) {
  //--color-gray-800
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 16 18'
      fill='none'
    >
      <path d='M16 9L0 18L8.07577e-07 0L16 9Z' fill={color} />
    </svg>
  );
}
