import styled from 'styled-components';

import Popover from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';

import HeaderIcon from './HeaderIcon';
import { DropdownItem, DropdownList, DropdownPanel } from './HeaderDropdown';
import type { HeaderSite } from './types';

interface SiteSelectProps {
  sites: HeaderSite[];
  selectedId?: string;
  onSelect?: (site: HeaderSite) => void;
}

/** 헤더 위치(현장) 선택 */
export default function SiteSelect({ sites, selectedId, onSelect }: SiteSelectProps) {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const selected = sites.find((site) => site.id === selectedId) ?? sites[0];
  const open = Boolean(anchorEl);

  if (!selected) return null;

  return (
    <>
      <Trigger
        type='button'
        $open={open}
        aria-haspopup='listbox'
        aria-expanded={open}
        aria-label={`현장 선택: ${selected.name}`}
        onClick={openPopover}
      >
        <HeaderIcon name='marker' size={16} color='var(--color-primary)' />
        <SiteName title={selected.name}>{selected.name}</SiteName>
        <HeaderIcon
          name={open ? 'chevronUp' : 'chevronDown'}
          size={16}
          color={open ? 'var(--color-primary)' : 'var(--color-gray-800)'}
        />
      </Trigger>
      <Popover target={anchorEl} handleClose={closePopover} originEl>
        <DropdownPanel>
          <DropdownList role='listbox' aria-label='현장 목록'>
            {sites.map((site) => {
              const active = site.id === selected.id;
              return (
                <li key={site.id} role='option' aria-selected={active}>
                  <DropdownItem
                    type='button'
                    $active={active}
                    onClick={() => {
                      onSelect?.(site);
                      closePopover();
                    }}
                  >
                    {site.name}
                  </DropdownItem>
                </li>
              );
            })}
          </DropdownList>
        </DropdownPanel>
      </Popover>
    </>
  );
}

const Trigger = styled.button<{ $open: boolean }>`
  display: flex;
  flex: 0 1 auto;
  /* 아이콘과 최소 현장명(2글자 + ...)보다 작아지지 않음 */
  min-width: calc(16px + 2em + 16px + 8px + 16px);
  align-items: center;
  gap: 4px;
  padding: 8px;
  border-radius: 4px;
  font-size: var(--font-size);
  line-height: 1.3;
  color: ${({ $open }) => ($open ? 'var(--color-primary)' : 'var(--color-gray-800)')};
  font-weight: ${({ $open }) => ($open ? 600 : 400)};
  background: ${({ $open }) => ($open ? 'var(--color-primary-light)' : 'transparent')};

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;

/** 현장명: 최대 264px, 공간이 부족하면 줄어들고 말줄임(...) 처리 */
const SiteName = styled.span`
  flex: 0 1 auto;
  min-width: 2em;
  max-width: 264px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
