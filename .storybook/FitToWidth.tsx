import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface FitToWidthProps {
  /** 화면 기준 너비 (예: 1440). 이 너비로 그린 뒤 공간에 맞게 축소합니다. */
  width: number;
  /** 화면 높이. 없으면 내용 높이를 따릅니다. 100vh를 쓰는 화면은 --story-vh로 이 값을 받습니다. */
  height?: number;
  children: ReactNode;
}

/**
 * Docs 페이지에서 넓은 화면(헤더·화면 레이아웃)을 잘리지 않게 보여줍니다.
 * 공간이 기준 너비보다 좁으면 비율을 유지한 채 축소합니다.
 */
export default function FitToWidth({ width, height, children }: FitToWidthProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [innerHeight, setInnerHeight] = useState(height ?? 0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const update = () => {
      setScale(Math.min(1, outer.clientWidth / width));
      setInnerHeight(inner.offsetHeight);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={outerRef}
      data-fit-story=''
      style={{ width: '100%', height: innerHeight * scale, overflow: 'hidden' }}
    >
      <div
        ref={innerRef}
        style={
          {
            '--story-vh': height ? `${height}px` : undefined,
            width,
            height,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: 'top left',
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
