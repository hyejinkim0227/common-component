export default function RecommendPatrolIcon({ color }: { color?: string }) {
  const iconColor = color || 'currentColor';
  // 권장 순찰경로 의미 SVG: 굽은 경로(통로) + 진행 방향 화살표 모티프
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
    >
      {/* 굽은 순찰 동선(통로 위 경로) */}
      <path
        d='M5 19c0-3 2-4 4-4s4-1 4-4 2-4 5-4'
        stroke={iconColor}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* 진행 방향 화살촉 */}
      <path
        d='M15 4l3 3-3 3'
        stroke={iconColor}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* 시작 지점 표식 */}
      <circle cx='5' cy='19' r='1.6' fill={iconColor} />
    </svg>
  );
}
