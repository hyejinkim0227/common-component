import { useEffect, useState } from 'react';
import { useInRouterContext, useLocation } from 'react-router-dom';
import styled from 'styled-components';

import Text from '@/components/common/Text';
import IconArrow from '@/components/icons/arrows';
import ScrollBox from '@/components/layout/containers/ScrollBox';

export interface LeftMenuItem {
  id: string;
  name: string;
  path?: string;
  isShow?: boolean;
  children?: LeftMenuItem[] | null;
}

interface LeftMenuProps {
  /** 현재 1depth 메뉴의 하위 메뉴 (useBreadcrumb의 lnbList) */
  items: LeftMenuItem[];
  /** 현재 경로. 없으면 Router의 현재 경로를 사용합니다. */
  currentPath?: string;
  /** 하위 메뉴가 없는 항목을 누르면 호출됩니다. */
  onNavigate?: (item: LeftMenuItem) => void;
  /** 내비게이션 이름 */
  label?: string;
}

const normalize = (path: string) => (path.endsWith('/') ? path : `${path}/`);

// 현재 경로가 해당 경로와 같거나 그 하위인지 확인
const isPathActive = (itemPath?: string, currentPath?: string) => {
  if (!itemPath || !currentPath) return false;
  return (
    currentPath === itemPath ||
    normalize(currentPath).startsWith(normalize(itemPath))
  );
};

// 현재 경로가 해당 메뉴(또는 하위 메뉴)에 포함되는지 재귀 확인
const hasActiveChild = (item: LeftMenuItem, currentPath?: string): boolean =>
  isPathActive(item.path, currentPath) ||
  Boolean(item.children?.some((child) => hasActiveChild(child, currentPath)));

/**
 * 왼쪽 메뉴(LNB). 현재 경로에 해당하는 메뉴를 펼치고 강조합니다.
 * 원본 scsms-frontend의 LeftMenu + Lnb 구조를 따릅니다.
 */
export default function LeftMenu({
  items,
  currentPath,
  onNavigate,
  label = '하위 메뉴',
}: LeftMenuProps) {
  const inRouter = useInRouterContext();
  return inRouter && currentPath === undefined ? (
    <RouterLeftMenu items={items} onNavigate={onNavigate} label={label} />
  ) : (
    <LeftMenuView
      items={items}
      currentPath={currentPath}
      onNavigate={onNavigate}
      label={label}
    />
  );
}

function RouterLeftMenu(props: Omit<LeftMenuProps, 'currentPath'>) {
  const { pathname } = useLocation();
  return <LeftMenuView {...props} currentPath={pathname} />;
}

function LeftMenuView({ items, currentPath, onNavigate, label }: LeftMenuProps) {
  return (
    <LeftMenuWrap aria-label={label}>
      <ScrollBox padding='24px'>
        <MenuTree
          menuList={items}
          currentPath={currentPath}
          onNavigate={onNavigate}
        />
      </ScrollBox>
    </LeftMenuWrap>
  );
}

interface MenuTreeProps {
  menuList: LeftMenuItem[];
  level?: number;
  currentPath?: string;
  onNavigate?: (item: LeftMenuItem) => void;
}

function MenuTree({ menuList, level = 1, currentPath, onNavigate }: MenuTreeProps) {
  const [openedId, setOpenedId] = useState<string | null>(null);

  // 경로가 바뀌면 현재 경로를 포함한 메뉴를 펼침
  useEffect(() => {
    const found = menuList.find((item) => hasActiveChild(item, currentPath));
    if (found) setOpenedId(found.id);
  }, [currentPath, menuList]);

  return (
    <ul>
      {menuList.map((item) => {
        if (item.isShow === false) return null;
        const hasChildren = Boolean(item.children?.length);
        const expanded = openedId === item.id;
        // 하위 메뉴가 현재 경로와 맞으면 부모는 강조하지 않음
        const active =
          isPathActive(item.path, currentPath) &&
          !item.children?.some((child) => hasActiveChild(child, currentPath));
        const toggle = () => setOpenedId(expanded ? null : item.id);

        return (
          <li key={item.id}>
            <MenuItem $level={level} className={active ? 'active' : undefined}>
              <MenuItemText
                tag='button'
                type='button'
                weight={level === 1 ? 'semibold' : undefined}
                ellipsis={2}
                aria-current={active ? 'page' : undefined}
                aria-expanded={hasChildren ? expanded : undefined}
                onClick={() => (hasChildren ? toggle() : onNavigate?.(item))}
              >
                {item.name}
              </MenuItemText>
              {hasChildren && (
                <ArrowButton
                  type='button'
                  tabIndex={-1}
                  aria-hidden='true'
                  onClick={toggle}
                >
                  <IconArrow type='down' className={expanded ? 'arrow up' : 'arrow'} />
                </ArrowButton>
              )}
            </MenuItem>
            {hasChildren && (
              <SubMenu $isOpen={expanded}>
                <div className='inner-menu'>
                  <MenuTree
                    menuList={item.children ?? []}
                    level={level + 1}
                    currentPath={currentPath}
                    onNavigate={onNavigate}
                  />
                </div>
              </SubMenu>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const LeftMenuWrap = styled.nav`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background-color: var(--color-white);

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;

const SubMenu = styled.div<{ $isOpen: boolean }>`
  display: grid;
  grid-template-rows: ${({ $isOpen }) => ($isOpen ? '1fr' : '0fr')};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition:
    grid-template-rows 0.3s ease-out,
    visibility 0.3s;

  & > .inner-menu {
    overflow: hidden;
  }
`;

const MenuItem = styled.div<{ $level: number }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 38px;
  padding-left: ${({ $level }) => ($level - 1) * 16 + 8}px;
  padding-right: 8px;
  text-align: left;

  &:hover,
  &.active {
    background-color: var(--color-primary-light);
    color: var(--color-primary);
    font-weight: 600;
  }
`;

const MenuItemText = styled(Text)`
  display: block;
  width: 100%;
  text-align: left;
  font-weight: inherit;

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;

const ArrowButton = styled.button`
  display: flex;

  & > .arrow {
    transition: transform 0.2s;
  }
  & > .arrow.up {
    transform: rotate(-180deg);
  }
`;
