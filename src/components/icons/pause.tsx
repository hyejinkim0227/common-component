type IconPauseProps = {
  width?: string;
  height?: string;
  color?: string;
};

export default function IconPause({
  width = '28px',
  height = '28px',
  color = 'currentColor',
}: IconPauseProps): JSX.Element {
  return (
    <svg
      aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 28 28'
    >
      <rect width='28' height='28' fill='none' />
      <rect x='8' y='6' width='4.5' height='16' rx='1.5' fill={color} />
      <rect x='15.5' y='6' width='4.5' height='16' rx='1.5' fill={color} />
    </svg>
  );
}
