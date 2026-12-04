type IconPlayProps = {
  width?: string;
  height?: string;
  color?: string;
};

export default function IconPlay({
  width = '28px',
  height = '28px',
  color = 'currentColor',
}: IconPlayProps): JSX.Element {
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
        d='M9.5 6.95c0-.87.94-1.41 1.69-.97l11.14 6.55c.74.44.74 1.51 0 1.95L11.19 21.03c-.75.44-1.69-.1-1.69-.97V6.95Z'
        fill={color}
      />
    </svg>
  );
}
