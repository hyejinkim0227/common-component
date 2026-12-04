import type { ComponentProps, ReactNode } from 'react';
import styled from 'styled-components';

import FavoriteMenu from '@/components/common/FavoriteMenu';

import HeaderClock from '../HeaderClock';
import HeaderIcon, { HeaderIconButton } from '../HeaderIcon';
import HelpMenu from '../HelpMenu';
import NotificationMenu from '../NotificationMenu';
import SiteSelect from '../SiteSelect';
import UserMenu from '../UserMenu';
import type {
  GnbMenu,
  HeaderNotification,
  HeaderSite,
  HeaderUser,
  HelpItem,
} from '../types';

type FavoriteProps = ComponentProps<typeof FavoriteMenu>;

export interface HeaderProps {
  /** 로고 영역. 기본값은 텍스트 로고입니다. */
  logo?: ReactNode;
  /** 1depth 메뉴 (GNB) */
  menus: GnbMenu[];
  activeMenuId?: string;
  onSelectMenu?: (menu: GnbMenu) => void;
  /** 왼쪽 메뉴 펼침 여부. onToggleLeftBar가 있으면 토글 버튼을 표시합니다. */
  isShowLeftBar?: boolean;
  onToggleLeftBar?: () => void;
  /** 현장 목록. 없으면 위치 선택을 표시하지 않습니다. */
  sites?: HeaderSite[];
  selectedSiteId?: string;
  onSelectSite?: (site: HeaderSite) => void;
  /** 고정 시각. 없으면 현재 시각을 표시합니다. */
  now?: Date | string;
  favorites?: FavoriteProps['menus'];
  defaultFavoriteIds?: FavoriteProps['defaultFavoriteIds'];
  onOpenFavorite?: FavoriteProps['onOpenMenu'];
  notifications?: HeaderNotification[];
  onOpenNotification?: (notification: HeaderNotification) => void;
  onViewAllNotifications?: () => void;
  helpItems?: HelpItem[];
  onOpenSitemap?: () => void;
  user: HeaderUser;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onEditProfile?: () => void;
  onLogout?: () => void;
}

/**
 * 상단 헤더: 로고, 왼쪽 메뉴 토글, GNB, 현장 선택, 시각, 즐겨찾기·알림·도움말, 전체 메뉴, 더보기
 */
export default function Header({
  logo,
  menus,
  activeMenuId,
  onSelectMenu,
  isShowLeftBar = true,
  onToggleLeftBar,
  sites,
  selectedSiteId,
  onSelectSite,
  now,
  favorites = [],
  defaultFavoriteIds,
  onOpenFavorite,
  notifications = [],
  onOpenNotification,
  onViewAllNotifications,
  helpItems = [],
  onOpenSitemap,
  user,
  darkMode,
  onToggleDarkMode,
  onEditProfile,
  onLogout,
}: HeaderProps) {
  return (
    <HeaderWrap>
      <LogoArea>
        {logo ?? <LogoText>LOGO</LogoText>}
        {onToggleLeftBar && (
          <HeaderIconButton
            type='button'
            aria-label={isShowLeftBar ? '왼쪽 메뉴 닫기' : '왼쪽 메뉴 열기'}
            aria-expanded={isShowLeftBar}
            onClick={onToggleLeftBar}
          >
            <HeaderIcon name='lnb' />
          </HeaderIconButton>
        )}
      </LogoArea>

      <Gnb aria-label='주 메뉴'>
        <ul>
          {menus.map((menu) => {
            const active = menu.id === activeMenuId;
            return (
              <li key={menu.id}>
                <GnbButton
                  type='button'
                  $active={active}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelectMenu?.(menu)}
                >
                  {menu.name}
                </GnbButton>
              </li>
            );
          })}
        </ul>
      </Gnb>

      <Info>
        {sites?.length ? (
          <SiteSelect sites={sites} selectedId={selectedSiteId} onSelect={onSelectSite} />
        ) : null}
        <HeaderClock value={now} />
        <Icons>
          <IconGroup>
            <FavoriteSlot>
              <FavoriteMenu
                menus={favorites}
                defaultFavoriteIds={defaultFavoriteIds}
                onOpenMenu={onOpenFavorite}
                isHeader
              />
            </FavoriteSlot>
            <NotificationMenu
              notifications={notifications}
              onOpenNotification={onOpenNotification}
              onViewAll={onViewAllNotifications}
            />
            <HelpMenu items={helpItems} />
          </IconGroup>
          <Divider aria-hidden='true' />
          <IconGroup>
            <HeaderIconButton
              type='button'
              aria-label='전체 메뉴'
              onClick={onOpenSitemap}
            >
              <HeaderIcon name='menu' />
            </HeaderIconButton>
            <UserMenu
              user={user}
              darkMode={darkMode}
              onToggleDarkMode={onToggleDarkMode}
              onEditProfile={onEditProfile}
              onLogout={onLogout}
            />
          </IconGroup>
        </Icons>
      </Info>
    </HeaderWrap>
  );
}

const HeaderWrap = styled.header`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  min-width: 1440px;
  height: 60px;
  padding-right: 32px;
  background-color: var(--color-white);
  box-shadow: var(--shadow-bg);
`;

const LogoArea = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  width: 264px;
  padding-left: 24px;
`;

const LogoText = styled.span`
  display: flex;
  align-items: center;
  width: 120px;
  height: 30px;
  color: var(--color-primary);
  font-size: var(--font-size-subTitle);
  font-weight: 700;
  letter-spacing: 0.04em;
`;

const Gnb = styled.nav`
  /* 메뉴는 줄어들지 않고, 공간이 부족하면 현장명이 먼저 줄어듭니다. */
  flex: 1 0 auto;
  margin-left: 40px;

  ul {
    display: flex;
    align-items: center;
    gap: 32px;
    height: 60px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;

const GnbButton = styled.button<{ $active: boolean }>`
  font-size: var(--font-size);
  line-height: 1.3;
  white-space: nowrap;
  color: ${({ $active }) => ($active ? 'var(--color-primary)' : 'var(--text-base)')};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  &:hover {
    color: var(--color-primary);
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 4px;
  }
`;

const Info = styled.div`
  /* 공간이 부족하면 현장명이 최소 너비(2글자 + ...)까지 먼저 줄어듭니다.
     시각·아이콘은 줄어들지 않으며, 그래도 부족하면 겹치지 않고 오른쪽으로 넘칩니다. */
  display: flex;
  flex: 0 1 auto;
  min-width: 0;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  margin-left: 44px;
`;

const Icons = styled.div`
  display: flex;
  flex: none;
  align-items: center;
  gap: 20px;
  margin-left: 12px;
`;

const IconGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Divider = styled.span`
  width: 1px;
  height: 16px;
  background: var(--color-gray-300);
`;

/** 기존 FavoriteMenu 트리거를 헤더 아이콘 크기(28px)·색상에 맞춤 */
const FavoriteSlot = styled.div`
  display: contents;
`;
