interface TiltGlyphIconProps {
  width?: string;
  height?: string;
  color?: string;
}

export default function TiltGlyphIcon({
  width = '24px',
  height = '24px',
  color = 'currentColor',
}: TiltGlyphIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden='true'
    >
      <path d='m12 3 3.5 5H13v4h-2V8H8.5L12 3Z' fill={color} />
      <path
        d='m4 17 5-3v2.5l3-1.75 3 1.75V14l5 3-5 3v-2.5l-3-1.75L9 17.5V20l-5-3Z'
        fill={color}
      />
    </svg>
  );
}
