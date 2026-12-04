interface EquipmentGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function EquipmentGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: EquipmentGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path
        d='M4 6h8l2 5h4a3 3 0 0 1 3 3v2H3V8a2 2 0 0 1 1-2Zm2 2v3h5L9.8 8H6Z'
        fill={color}
      />
      <path
        d='M7 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'
        fill={color}
      />
    </svg>
  );
}
