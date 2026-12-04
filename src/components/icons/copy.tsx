export default function IconCopy({
  width = '32px',
  height = '32px',
  color = '#4F5155',
}) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 18 18'
      fill='none'
    >
      <rect
        x='3'
        y='6'
        width='9'
        height='9'
        rx='1.5'
        stroke={color}
        strokeWidth='1.1'
      />

      <rect
        x='6'
        y='3'
        width='9'
        height='9'
        rx='1.5'
        stroke={color}
        strokeWidth='1.1'
      />
    </svg>
  );
}
