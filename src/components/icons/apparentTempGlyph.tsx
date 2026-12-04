interface ApparentTempGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function ApparentTempGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: ApparentTempGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path
        d='M9 5a3 3 0 0 1 6 0v7.35a5 5 0 1 1-6 0V5Zm3-1a1 1 0 0 0-1 1v8.5l-.67.25a3 3 0 1 0 3.34 0L13 13.5V5a1 1 0 0 0-1-1Z'
        fill={color}
      />
      <path
        d='M12 8a1 1 0 0 1 1 1v6.17a2 2 0 1 1-2 0V9a1 1 0 0 1 1-1Z'
        fill={color}
      />
    </svg>
  );
}
