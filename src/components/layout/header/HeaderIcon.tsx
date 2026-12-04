import styled from 'styled-components';

import chevronDown from '@/assets/icons/header/chevron-down.svg';
import chevronRight from '@/assets/icons/header/chevron-right.svg';
import chevronUp from '@/assets/icons/header/chevron-up.svg';
import favorite from '@/assets/icons/header/favorite.svg';
import help from '@/assets/icons/header/help.svg';
import lnb from '@/assets/icons/header/lnb.svg';
import marker from '@/assets/icons/header/marker.svg';
import menu from '@/assets/icons/header/menu.svg';
import more from '@/assets/icons/header/more.svg';
import noti from '@/assets/icons/header/noti.svg';
import search from '@/assets/icons/header/search.svg';
import setting from '@/assets/icons/header/setting.svg';
import time from '@/assets/icons/header/time.svg';

const icons = {
  chevronDown,
  chevronRight,
  chevronUp,
  favorite,
  help,
  lnb,
  marker,
  menu,
  more,
  noti,
  search,
  setting,
  time,
};

export type HeaderIconName = keyof typeof icons;

interface HeaderIconProps {
  name: HeaderIconName;
  /** 아이콘 크기 (Figma 기준 16 또는 28) */
  size?: 16 | 28;
  /** 기본값은 글자색(currentColor)을 따릅니다. */
  color?: string;
}

/**
 * 헤더용 Figma 아이콘.
 * SVG 원본을 마스크로 사용해 색상 토큰(라이트·다크 테마, 활성 색)을 그대로 적용합니다.
 */
export default function HeaderIcon({ name, size = 28, color }: HeaderIconProps) {
  return <Mask aria-hidden='true' $src={icons[name]} $size={size} $color={color} />;
}

const Mask = styled.span<{ $src: string; $size: number; $color?: string }>`
  display: inline-block;
  flex: none;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background-color: ${({ $color }) => $color ?? 'currentColor'};
  -webkit-mask: url("${({ $src }) => $src}") center / contain no-repeat;
  mask: url("${({ $src }) => $src}") center / contain no-repeat;
`;

/** 헤더 오른쪽 28px 아이콘 버튼. 드롭다운이 열려 있으면 주 색상으로 표시합니다. */
export const HeaderIconButton = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  color: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-gray-800)'};

  &:hover {
    color: var(--color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;
