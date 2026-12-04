import styled from 'styled-components';

import Popover from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';

import HeaderIcon, { HeaderIconButton } from './HeaderIcon';
import {
  DropdownFooter,
  DropdownItem,
  DropdownList,
  DropdownPanel,
  DropdownTitle,
} from './HeaderDropdown';
import type { HeaderNotification } from './types';

interface NotificationMenuProps {
  notifications: HeaderNotification[];
  onOpenNotification?: (notification: HeaderNotification) => void;
  onViewAll?: () => void;
}

/** 헤더 알림 */
export default function NotificationMenu({
  notifications,
  onOpenNotification,
  onViewAll,
}: NotificationMenuProps) {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const open = Boolean(anchorEl);
  const count = notifications.length;

  return (
    <>
      <HeaderIconButton
        type='button'
        $active={open}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-label={count ? `알림 ${count}건` : '알림'}
        onClick={openPopover}
      >
        <HeaderIcon name='noti' />
      </HeaderIconButton>
      <Popover target={anchorEl} handleClose={closePopover}>
        <DropdownPanel role='dialog' aria-labelledby='header-notification-title'>
          <DropdownTitle>
            <h2 id='header-notification-title'>
              알림 <em>{count}</em>
            </h2>
          </DropdownTitle>
          {count ? (
            <DropdownList>
              {notifications.map((item) => (
                <li key={item.id}>
                  <DropdownItem
                    type='button'
                    onClick={() => {
                      onOpenNotification?.(item);
                      closePopover();
                    }}
                  >
                    <Category>{item.category}</Category>
                    <Message>{item.message}</Message>
                    <Time>{item.createdAt}</Time>
                  </DropdownItem>
                </li>
              ))}
            </DropdownList>
          ) : (
            <Empty>최근 7일간의 모든 알림을 확인했습니다.</Empty>
          )}
          <DropdownFooter>
            <button
              type='button'
              onClick={() => {
                onViewAll?.();
                closePopover();
              }}
            >
              알림 전체보기
              <HeaderIcon name='chevronRight' size={16} />
            </button>
          </DropdownFooter>
        </DropdownPanel>
      </Popover>
    </>
  );
}

const Category = styled.span`
  font-size: var(--font-size-small);
  font-weight: 600;
  color: var(--color-gray-800);
`;

const Message = styled.span`
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-weight: 600;
  color: var(--text-base);
`;

const Time = styled.span`
  font-size: var(--font-size-small);
  color: var(--color-gray-600);
`;

const Empty = styled.p`
  margin: 0;
  padding: 96px 24px;
  text-align: center;
  font-size: var(--font-size);
  line-height: 1.3;
  color: var(--color-gray-500);
`;
