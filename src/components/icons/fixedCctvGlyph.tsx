interface FixedCctvGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function FixedCctvGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: FixedCctvGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path
        d='m5 6 12.5 4.5-2 5.5L3 11.5 5 6Zm12.4 6.3 3.1 1.1-.8 2.2-3.1-1.1.8-2.2Z'
        fill={color}
      />
      <path
        d='M9.5 14.5h2v3H18V20H8.5a1.5 1.5 0 0 1-1.5-1.5V17h2.5v-2.5Z'
        fill={color}
      />
    </svg>
  );
}
