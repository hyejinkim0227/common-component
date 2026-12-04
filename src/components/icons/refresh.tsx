type IconRefreshProps = {
  width?: string;
  height?: string;
  color?: string;
};

export default function IconRefresh({
  width = '28px',
  height = '28px',
  color = 'currentColor',
}: IconRefreshProps): JSX.Element {
  return (
    <svg
      aria-hidden='true'
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 28 28'
    >
      <rect width='28' height='28' fill='none' />
      <path
        d='M21.25 8.25A8.37 8.37 0 0 0 14 4.1a8.4 8.4 0 1 0 7.59 12'
        fill='none'
        stroke={color}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
      />
      <path
        d='M21.4 4.75v4.65h-4.65'
        fill='none'
        stroke={color}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
      />
    </svg>
  );
}
