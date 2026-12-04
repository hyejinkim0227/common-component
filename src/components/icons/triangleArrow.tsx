interface TriangleArrowProps {
  type?: 'up' | 'down';
  width?: string | number;
  height?: string | number;
}

export default function TriangleArrow({ type = 'up', width = 20, height = 20 }: TriangleArrowProps) {
  if (type === 'down') {
    return (
      <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 20 20' fill='none'>
        <path d='M14.5 7.5L10 12.5L5.5 7.5L14.5 7.5Z' fill='#1F82E6' />
      </svg>
    );
  }

  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 20 20' fill='none'>
      <path d='M5.5 12.5L10 7.5L14.5 12.5H5.5Z' fill='#FF574E' />
    </svg>
  );
}
