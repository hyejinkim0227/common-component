import { useId, useState, useRef, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';

import IconToolTip from '@/components/icons/tooltip';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthOptionalProps } from '@/types/components';
import {
  TooltipWrapper,
  TooltipTrigger,
  TooltipContent,
  TooltipArrow,
  TooltipBox,
  TooltipText,
} from './Tooltip.styles';

/**
 * Tooltip 컴포넌트
 *
 * @param {string} content - 툴팁에 표시할 텍스트 내용 (최대 150자)
 * @param {string} position - 툴팁 위치 ('top', 'bottom', 'left', 'right'). 공간이 부족하면 반대쪽으로 표시합니다.
 * @param {string} maxWidth - 툴팁 최대 너비
 * @param {number} maxLength - 툴팁 텍스트 최대 글자 수 (기본값: 150자)
 * @param {React.ReactNode} children - 커스텀 트리거 요소 (없으면 기본 아이콘 사용)
 */
type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

/** 트리거와 툴팁 사이 간격 (화살표 12px + 여백 6px) */
const GAP = 18;
/** 화면 가장자리 여백 */
const EDGE = 8;
/** 화살표 한 변의 절반 길이 */
const ARROW = 12;
/** 화살표가 툴팁 모서리에서 떨어지는 최소 거리 (둥근 모서리 피하기) */
const ARROW_INSET = 20;

const opposite: Record<TooltipPosition, TooltipPosition> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

const Tooltip = ({
  content,
  position = 'bottom',
  maxWidth = '380px',
  maxLength = 150,
  children,
  auth,
  fallback = null,
  ...props
}: AuthOptionalProps & {
  content?: string;
  position?: TooltipPosition;
  maxWidth?: string;
  maxLength?: number;
  children?: React.ReactNode;
}) => {
  const { can } = useAuthority(auth);

  const tooltipId = useId();
  const [isVisible, setIsVisible] = useState(false);
  const [placement, setPlacement] = useState<{
    top: number;
    left: number;
    side: TooltipPosition;
    arrow: number;
  } | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  // 텍스트 길이 제한 처리
  const truncateText = (text) => {
    if (!text || typeof text !== 'string') return text;
    if (text.length <= maxLength) return text;

    return text.substring(0, maxLength).trim() + '...';
  };

  const displayContent = truncateText(content);

  // 툴팁 위치 계산: 화면 기준 좌표로 계산하고 body에 그리므로
  // 상위 요소의 transform·overflow 영향을 받지 않습니다.
  const calculatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const trigger = triggerRef.current.getBoundingClientRect();
    const { width, height } = tooltipRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const room: Record<TooltipPosition, number> = {
      top: trigger.top - EDGE,
      bottom: vh - trigger.bottom - EDGE,
      left: trigger.left - EDGE,
      right: vw - trigger.right - EDGE,
    };
    const need = (side: TooltipPosition) =>
      (side === 'top' || side === 'bottom' ? height : width) + GAP;

    // 지정한 방향에 공간이 없으면 반대쪽, 그래도 없으면 공간이 더 넓은 쪽
    let side = position;
    if (room[side] < need(side)) {
      const other = opposite[side];
      side = room[other] >= need(other) || room[other] > room[side] ? other : side;
    }

    const centerX = trigger.left + trigger.width / 2;
    const centerY = trigger.top + trigger.height / 2;
    let top: number;
    let left: number;
    let arrow: number;

    if (side === 'top' || side === 'bottom') {
      top = side === 'top' ? trigger.top - height - GAP : trigger.bottom + GAP;
      // 기본은 화살표가 왼쪽에서 20px 떨어진 위치에서 트리거 중앙을 가리킴
      left = clamp(centerX - ARROW_INSET - ARROW, EDGE, vw - width - EDGE);
      top = clamp(top, EDGE, vh - height - EDGE);
      arrow = clamp(centerX - left - ARROW, ARROW_INSET, width - ARROW_INSET - ARROW * 2);
    } else {
      left = side === 'left' ? trigger.left - width - GAP : trigger.right + GAP;
      top = clamp(centerY - height / 2, EDGE, vh - height - EDGE);
      left = clamp(left, EDGE, vw - width - EDGE);
      arrow = clamp(centerY - top - ARROW, ARROW_INSET / 2, height - ARROW_INSET / 2 - ARROW * 2);
    }

    setPlacement({ top, left, side, arrow });
  };

  useLayoutEffect(() => {
    if (!isVisible) {
      setPlacement(null);
      return;
    }
    calculatePosition();
    window.addEventListener('resize', calculatePosition);
    window.addEventListener('scroll', calculatePosition, true);

    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition, true);
    };
  }, [isVisible, position, displayContent, maxWidth]);

  if (auth && !can) return fallback;

  const handleMouseEnter = () => {
    if (displayContent) {
      setIsVisible(true);
    }
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  const handleFocus = () => {
    if (displayContent) {
      setIsVisible(true);
    }
  };

  const handleBlur = () => {
    setIsVisible(false);
  };

  if (!displayContent) {
    return null;
  }

  return (
    <TooltipWrapper {...props}>
      <TooltipTrigger
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        aria-label='도움말 보기'
        aria-describedby={isVisible ? tooltipId : undefined}
        role='button'
      >
        {children || <IconToolTip />}
      </TooltipTrigger>

      {isVisible &&
        createPortal(
          <TooltipContent
            ref={tooltipRef}
            id={tooltipId}
            role='tooltip'
            $position={placement?.side ?? position}
            $maxWidth={maxWidth}
            style={{
              position: 'fixed',
              top: placement?.top ?? 0,
              left: placement?.left ?? 0,
              // 위치 계산 전 첫 화면에서 (0, 0)에 깜빡이지 않도록 숨김
              visibility: placement ? 'visible' : 'hidden',
              zIndex: 9999,
            }}
          >
            <TooltipArrow
              $position={placement?.side ?? position}
              style={
                placement?.side === 'left' || placement?.side === 'right'
                  ? { top: placement.arrow }
                  : { left: placement?.arrow ?? ARROW_INSET }
              }
            />
            <TooltipBox>
              <TooltipText>{displayContent}</TooltipText>
            </TooltipBox>
          </TooltipContent>,
          document.body,
        )}
    </TooltipWrapper>
  );
};

export default Tooltip;
