import { useState } from 'react';
import styled from 'styled-components';

import Button from '@/components/common/Button';
import IconButton from '@/components/common/IconButton';
import Text from '@/components/common/Text';
import IconArrow from '@/components/icons/arrows';
import IconFavorite from '@/components/icons/favorite';
import IconSetting from '@/components/icons/setting';
import ScrollBox from '@/components/layout/containers/ScrollBox';
import ModalBox from '@/components/layout/overlays/Modal';
import Popover, { PopoverHead } from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';

interface FavoriteMenuItem {
  id: string;
  title: string;
  path: string[];
}

interface FavoriteMenuProps {
  menus: FavoriteMenuItem[];
  defaultFavoriteIds?: string[];
  onOpenMenu?: (menu: FavoriteMenuItem) => void;
  /** 헤더 안에서 쓸 때: 다른 헤더 드롭다운과 같은 위치(헤더 아래 16px, 오른쪽 32px)에 표시 */
  isHeader?: boolean;
}

export default function FavoriteMenu({
  menus,
  defaultFavoriteIds = [],
  onOpenMenu,
  isHeader = false,
}: FavoriteMenuProps) {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const [favorites, setFavorites] = useState(defaultFavoriteIds);
  const [draft, setDraft] = useState<string[] | null>(null);
  const selectedMenus = menus.filter(({ id }) => favorites.includes(id));

  function toggle(id: string) {
    setDraft((current) =>
      !current
        ? current
        : current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id],
    );
  }

  function save() {
    if (draft) setFavorites(draft);
    setDraft(null);
  }

  return (
    <>
      <IconButton
        onClick={openPopover}
        className={anchorEl ? 'active' : undefined}
        aria-label='즐겨찾기'
        aria-expanded={Boolean(anchorEl)}
      >
        <IconFavorite type='large' />
      </IconButton>
      <Popover
        target={anchorEl}
        handleClose={closePopover}
        originEl={!isHeader}
        isHeader={isHeader}
        style={{ width: 'min(386px, calc(100vw - 32px))' }}
      >
        <PopoverHead justify='space-between' align='center'>
          <Text type='subTitle' tag='h2'>
            즐겨찾기
          </Text>
          <IconButton
            aria-label='즐겨찾기 설정'
            onClick={() => setDraft([...favorites])}
          >
            <IconSetting />
          </IconButton>
        </PopoverHead>
        <ScrollBox height='432px' padding='8px 24px'>
          <FavoriteMenus>
            {selectedMenus.map((menu) => (
              <li key={menu.id}>
                <MenuButton
                  type='button'
                  onClick={() => {
                    onOpenMenu?.(menu);
                    closePopover();
                  }}
                >
                  <Text weight='600'>{menu.title}</Text>
                  <MenuPath>
                    {menu.path.map((step, index) => (
                      <span key={`${step}-${index}`}>
                        {index > 0 && <IconArrow type='next' />}
                        {step}
                      </span>
                    ))}
                  </MenuPath>
                </MenuButton>
              </li>
            ))}
            {!selectedMenus.length && (
              <li className='empty'>즐겨찾기 설정한 메뉴가 없습니다.</li>
            )}
          </FavoriteMenus>
        </ScrollBox>
      </Popover>
      <ModalBox
        isOpen={draft !== null}
        handleClose={() => setDraft(null)}
        onClose={() => setDraft(null)}
        title='즐겨찾기 설정'
        size='medium'
        fixedBtn
        buttons={
          <>
            <Button onClick={() => setDraft([])}>초기화</Button>
            <Button type='primary' onClick={save}>
              저장
            </Button>
          </>
        }
      >
        <SettingsList>
          {menus.map(({ id, title }) => {
            const checked = draft?.includes(id) ?? false;
            return (
              <li key={id}>
                <Text>{title}</Text>
                <IconButton
                  aria-pressed={checked}
                  aria-label={`${title} 즐겨찾기`}
                  onClick={() => toggle(id)}
                >
                  <IconFavorite
                    type={checked ? 'small-on' : 'small-off'}
                    width='16px'
                    height='16px'
                    color={checked ? 'var(--color-main-600)' : undefined}
                  />
                </IconButton>
              </li>
            );
          })}
        </SettingsList>
      </ModalBox>
    </>
  );
}

const FavoriteMenus = styled.ul`
  > li {
    min-height: 82px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid var(--color-gray-300);

    &:last-of-type {
      border-bottom: none;
    }
  }

  > .empty {
    justify-content: center;
    min-height: 100px;
    text-align: center;
  }
`;

const MenuButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  gap: 8px;
  text-align: left;
`;

const MenuPath = styled.span`
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  color: var(--color-gray-500);

  > span {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
`;

const SettingsList = styled.ul`
  display: grid;
  gap: 16px;
  margin-top: 16px;
  padding: 16px;
  border-radius: 8px;
  background: var(--color-gray-100);

  > li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
`;
