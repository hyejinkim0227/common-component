import { useId } from 'react';
import styled from 'styled-components';

import Switch from '@/components/common/Switch';
import Popover from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';

import HeaderIcon, { HeaderIconButton } from './HeaderIcon';
import { DropdownPanel } from './HeaderDropdown';
import type { HeaderUser } from './types';

interface UserMenuProps {
  user: HeaderUser;
  /** 화면모드(다크 모드) 켜짐 여부 */
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  onEditProfile?: () => void;
  onLogout?: () => void;
}

/** 헤더 더보기: 사용자 정보, 화면모드, 내 정보 수정, 로그아웃 */
export default function UserMenu({
  user,
  darkMode = false,
  onToggleDarkMode,
  onEditProfile,
  onLogout,
}: UserMenuProps) {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const open = Boolean(anchorEl);
  const labelId = useId();

  return (
    <>
      <HeaderIconButton
        type='button'
        $active={open}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-label='더보기'
        onClick={openPopover}
      >
        <HeaderIcon name='more' />
      </HeaderIconButton>
      <Popover target={anchorEl} handleClose={closePopover}>
        <DropdownPanel role='dialog' aria-label='사용자 메뉴'>
          <Profile>
            {user.avatar ? (
              <img src={user.avatar} alt='' width={68} height={68} />
            ) : (
              <Initial aria-hidden='true'>{user.name.slice(0, 1)}</Initial>
            )}
            <div>
              <strong>{user.name}</strong>
              <span>{user.company}</span>
            </div>
          </Profile>
          <Items>
            <li>
              <Row as='div'>
                <span id={labelId}>화면모드</span>
                <Switch
                  selected={darkMode}
                  onChange={onToggleDarkMode}
                  aria-labelledby={labelId}
                />
              </Row>
            </li>
            <li>
              <Row
                type='button'
                onClick={() => {
                  onEditProfile?.();
                  closePopover();
                }}
              >
                내 정보 수정
              </Row>
            </li>
            <li>
              <Row
                type='button'
                onClick={() => {
                  onLogout?.();
                  closePopover();
                }}
              >
                로그아웃
              </Row>
            </li>
          </Items>
        </DropdownPanel>
      </Popover>
    </>
  );
}

const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 24px;
  border-bottom: 1px solid var(--color-gray-300);

  img {
    flex: none;
    border-radius: 50%;
    object-fit: cover;
  }

  > div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    color: var(--color-title);
  }

  strong {
    font-size: var(--font-size-subTitle);
    font-weight: 600;
    line-height: 1.5;
  }

  span {
    font-size: var(--font-size-semiSmall);
    line-height: 1.3;
  }
`;

const Initial = styled.span`
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: var(--font-size-subTitle);
  font-weight: 600;
`;

const Items = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;

  > li {
    padding: 0 24px;
  }

  > li:not(:last-of-type) > * {
    border-bottom: 1px solid var(--color-gray-300);
  }
`;

const Row = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 56px;
  padding: 16px 0;
  text-align: left;
  font-size: var(--font-size);
  line-height: 1.3;
  color: var(--text-base);

  > span {
    flex: 1;
  }

  &:is(button):hover {
    color: var(--color-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: -2px;
  }
`;
