interface MovingCctvGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function MovingCctvGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: MovingCctvGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path d='M4 6.5h16v3H4z' fill={color} />
      <path
        d='M6 10.5h12v3.25a6 6 0 0 1-12 0V10.5Zm3 3.25a3 3 0 0 0 6 0V13H9v.75Z'
        fill={color}
      />
      <path d='m3 17 3.5-2v4L3 17Zm18 0-3.5 2v-4L21 17Z' fill={color} />
    </svg>
  );
}
