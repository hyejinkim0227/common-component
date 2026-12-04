interface EyeSlashGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function EyeSlashGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: EyeSlashGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path
        d='M3.28 2.22 2.22 3.28l3.1 3.1C3.47 7.9 2.07 9.64 1 12c1.64 3.64 5 6.5 9 6.5 1.6 0 3.11-.37 4.46-1.03l3.26 3.26 1.06-1.06L3.28 2.22ZM12 16c-.3 0-.59-.03-.87-.08l-1.6-1.6A2.5 2.5 0 0 1 12 9.5c.3 0 .59.03.87.08l1.6 1.6c.03.27.03.55 0 .82A2.5 2.5 0 0 1 12 16Z'
        fill={color}
      />
      <path
        d='M12 7.5c1.5 0 2.5 1.2 2.5 2.7l2.82 2.82A8.6 8.6 0 0 0 19 12c-1.64-3.64-5-6.5-9-6.5-.72 0-1.42.09-2.09.26l1.8 1.8c.4-.04.84-.06 1.29-.06Z'
        fill={color}
      />
    </svg>
  );
}
