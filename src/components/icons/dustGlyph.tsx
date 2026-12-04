interface DustGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function DustGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: DustGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <circle cx='7' cy='8' r='1.6' fill={color} />
      <circle cx='12' cy='6' r='1.1' fill={color} />
      <circle cx='16' cy='9' r='1.3' fill={color} />
      <path
        d='M4 13c1-1 2-1 3 0s2 1 3 0 2-1 3 0 2 1 3 0 2-1 3 0'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
      />
      <path
        d='M4 17c1-1 2-1 3 0s2 1 3 0 2-1 3 0 2 1 3 0 2-1 3 0'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
      />
    </svg>
  );
}
