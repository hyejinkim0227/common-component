import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

import Box from '@/components/layout/containers/Box';
import Header from '@/components/layout/header/Header';
import { findMenuWithAncestors } from '@/components/layout/layouts/LeftMenuLayout/hooks/useBreadcrumb';
import PageLayout from '@/components/layout/layouts/PageLayout';
import PageContents from '@/components/layout/navigation/PageContents';
import LeftMenu, { type LeftMenuItem } from '@/components/layout/sidebar/LeftMenu';
import { findFirstLeafPath } from '@/utils/routeUtils';

import {
  sampleFavorites,
  sampleHelpItems,
  sampleMenu,
  sampleNotifications,
  sampleSites,
  sampleUser,
} from './sampleData';

const LEFT_BAR_WIDTH = 264;

/**
 * Header + 왼쪽 메뉴 + Breadcrumb 화면 예제 (샘플 데이터, MemoryRouter 안에서 사용)
 * 원본 scsms-frontend의 LeftMenuLayout 배치를 따릅니다.
 */
export default function LeftMenuLayoutExample() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isShowLeftBar, setIsShowLeftBar] = useState(true);
  const [siteId, setSiteId] = useState(sampleSites[0].id);
  const [darkMode, setDarkMode] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  );

  const trail = findMenuWithAncestors(sampleMenu, pathname) ?? [];
  const topMenu = sampleMenu.find((menu) => pathname.startsWith(`${menu.path}/`));
  const breadcrumb = [{ name: 'Home', path: '/' }, ...trail];
  const title = trail[trail.length - 1]?.name ?? 'Home';

  return (
    <Page>
      <SkipNav href='#main-content'>본문 바로가기</SkipNav>
      <Header
        menus={sampleMenu}
        activeMenuId={topMenu?.id}
        onSelectMenu={(menu) =>
          navigate(findFirstLeafPath(sampleMenu.find(({ id }) => id === menu.id)!))
        }
        isShowLeftBar={isShowLeftBar}
        onToggleLeftBar={() => setIsShowLeftBar((prev) => !prev)}
        sites={sampleSites}
        selectedSiteId={siteId}
        onSelectSite={(site) => setSiteId(site.id)}
        favorites={sampleFavorites}
        defaultFavoriteIds={sampleFavorites.map(({ id }) => id)}
        onOpenFavorite={(menu) => {
          const target = findPath(menu.id);
          if (target) navigate(target);
        }}
        notifications={sampleNotifications}
        helpItems={sampleHelpItems}
        user={sampleUser}
        darkMode={darkMode}
        onToggleDarkMode={() => {
          const next = !darkMode;
          document.documentElement.dataset.theme = next ? 'dark' : 'light';
          setDarkMode(next);
        }}
      />
      <MainWrap>
        <LeftBar $show={isShowLeftBar}>
          <LeftMenu
            items={topMenu?.children ?? []}
            label={`${topMenu?.name ?? ''} 하위 메뉴`}
            onNavigate={(item) => item.path && navigate(item.path)}
          />
        </LeftBar>
        <ContentsArea id='main-content' $show={isShowLeftBar}>
          <PageLayout
            title={title}
            breadcrumb={breadcrumb}
            onNavigate={(item) => navigate(item.path === '/' ? '/safety/risk/list' : item.path)}
            guides={['안내문구 영역입니다. 화면을 사용하는 방법이나 주의할 점을 짧게 적습니다.']}
          >
            <PageContents ratio={['386px', 1]}>
              <Box>왼쪽 영역</Box>
              <Box>오른쪽 영역</Box>
            </PageContents>
          </PageLayout>
        </ContentsArea>
      </MainWrap>
    </Page>
  );
}

/** 메뉴 id로 이동할 경로를 찾습니다. 하위 메뉴가 있으면 첫 하위 페이지로 이동합니다. */
function findPath(id: string, list: LeftMenuItem[] = sampleMenu): string | undefined {
  for (const item of list) {
    if (item.id === id) {
      return item.children?.length ? findFirstLeafPath(item) : item.path;
    }
    const found = item.children ? findPath(id, item.children) : undefined;
    if (found) return found;
  }
  return undefined;
}

const Page = styled.div`
  min-height: var(--story-vh, 100vh);
  background: var(--color-gray-100);
`;

const SkipNav = styled.a`
  position: absolute;
  top: -40px;
  left: 0;
  z-index: 100;
  padding: 8px 16px;
  background: var(--color-main-600);
  color: var(--color-white);
  font-size: 14px;
  text-decoration: none;

  &:focus {
    top: 0;
  }
`;

const MainWrap = styled.div`
  position: relative;
  display: flex;
  min-width: 1440px;
  min-height: calc(var(--story-vh, 100vh) - 60px);
`;

const LeftBar = styled.div<{ $show: boolean }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: ${({ $show }) => ($show ? '0px' : `-${LEFT_BAR_WIDTH}px`)};
  z-index: 1;
  width: ${LEFT_BAR_WIDTH}px;
  visibility: ${({ $show }) => ($show ? 'visible' : 'hidden')};
  background-color: var(--color-white);
  transition:
    left 0.3s,
    visibility 0.3s;
`;

const ContentsArea = styled.main<{ $show: boolean }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  margin-left: ${({ $show }) => ($show ? `${LEFT_BAR_WIDTH}px` : '0px')};
  transition: margin-left 0.3s;
`;
