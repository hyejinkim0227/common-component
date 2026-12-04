import { useLayoutEffect, useState, type RefObject } from 'react';
import Highcharts from 'highcharts';

/**
 * 대시보드 Highcharts 공통 설정.
 *
 * Highcharts 는 색상을 SVG 속성·그라데이션 stop 으로 직접 쓰기 때문에 CSS 변수(var(--dash-*))를
 * 그대로 넘기면 적용되지 않는다. 차트 컨테이너(대시보드 테마 스코프 안)에서 변수를 실제 색으로
 * 풀어서 넘긴다 — 색상의 단일 출처는 계속 dashboard.css 토큰이다.
 */
export const useCssVarColors = <K extends string>(
  ref: RefObject<HTMLElement | null>,
  names: readonly K[],
): Record<K, string> | null => {
  const [colors, setColors] = useState<Record<K, string> | null>(null);
  const key = names.join('|');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const style = getComputedStyle(el);
    const next = {} as Record<K, string>;
    names.forEach((name) => {
      next[name] = style.getPropertyValue(name).trim();
    });
    setColors(next);
    // names 는 호출부 상수 배열 — 내용(key)이 같으면 다시 읽지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, key]);

  return colors;
};

/** 채워지는 애니메이션 — 0 에서 목표값까지 감속하며 채운다 (도넛·막대 공통) */
export const FILL_ANIMATION: Highcharts.AnimationOptionsObject = {
  duration: 1200,
  easing: 'easeOutCubic',
};

// Highcharts 기본 easing 에 easeOutCubic 이 없어 등록해 둔다
(Math as unknown as Record<string, (t: number) => number>).easeOutCubic = (
  t: number,
) => 1 - (1 - t) ** 3;

/** 메인 스레드가 계속 바쁠 때 채우기 시작을 기다리는 최대 시간(ms) */
const START_TIMEOUT = 1500;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * 브라우저가 한가해진 뒤(최대 START_TIMEOUT 대기) 실행하고, 취소 함수를 돌려준다.
 * 새로고침 직후엔 3D 지도(같은 메인 스레드) 모델 생성·API 처리로 바빠 애니메이션이 끊기기 때문.
 */
export const runWhenIdle = (callback: () => void) => {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(callback, {
      timeout: START_TIMEOUT,
    });
    return () => window.cancelIdleCallback(id);
  }
  const timer = window.setTimeout(callback, 300);
  return () => window.clearTimeout(timer);
};

/** 색상에 투명도 적용 (그라데이션 영역 채움용) */
export const withOpacity = (color: string, opacity: number) =>
  Highcharts.color(color).setOpacity(opacity).get('rgba') as string;

/** 위→아래 세로 그라데이션 */
export const verticalGradient = (
  start: string,
  end: string,
  y2 = 1,
): Highcharts.GradientColorObject => ({
  linearGradient: { x1: 0, y1: 0, x2: 0, y2 },
  stops: [
    [0, start],
    [1, end],
  ],
});

/** 축 라벨 — Text type='small'(12px) + caption 색과 동일 */
export const axisLabelStyle = (captionColor: string): Highcharts.CSSObject => ({
  color: captionColor,
  // Text type='small' 과 같은 공통 폰트 변수 (12px)
  fontSize: 'var(--font-size-small)',
  fontWeight: '400',
});

/** 대시보드 차트 공통 옵션 (배경 투명·제목/범례/크레딧 제거·글꼴 상속) */
export const baseChartOptions = (
  width: number,
  height: number,
): Highcharts.Options => ({
  chart: {
    width,
    height,
    backgroundColor: 'transparent',
    spacing: [0, 0, 0, 0],
    style: { fontFamily: 'inherit' },
  },
  title: { text: undefined },
  credits: { enabled: false },
  legend: { enabled: false },
  accessibility: { enabled: true },
  exporting: { enabled: false },
});

/** 다크 대시보드 툴팁 */
export const darkTooltip = (colors: {
  background: string;
  border: string;
  text: string;
}): Highcharts.TooltipOptions => ({
  backgroundColor: colors.background,
  borderColor: colors.border,
  borderRadius: 4,
  borderWidth: 1,
  shadow: false,
  padding: 8,
  style: { color: colors.text, fontSize: 'var(--font-size-small)' },
});
