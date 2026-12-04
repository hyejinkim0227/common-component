import { useId, useMemo, useState } from 'react';
import styled from 'styled-components';

import TypeInput from '@/components/common/TypeInput';
import { scrollBoxScrollbar } from '@/components/layout/containers/ScrollBox';
import Popover from '@/components/layout/overlays/Popover';
import { usePopover } from '@/hooks/usePopover';

import HeaderIcon, { HeaderIconButton } from './HeaderIcon';
import { DropdownPanel, DropdownTitle } from './HeaderDropdown';
import type { HelpItem } from './types';

interface HelpMenuProps {
  items: HelpItem[];
}

const ALL = '전체';

/** 헤더 도움말 (카테고리 필터, 검색, 자주 묻는 질문) */
export default function HelpMenu({ items }: HelpMenuProps) {
  const { anchorEl, openPopover, closePopover } = usePopover();
  const open = Boolean(anchorEl);
  const baseId = useId();
  const [category, setCategory] = useState(ALL);
  const [keyword, setKeyword] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );

  const filtered = items.filter(
    (item) =>
      (category === ALL || item.category === category) &&
      (!keyword.trim() ||
        `${item.question} ${item.answer}`.includes(keyword.trim())),
  );

  return (
    <>
      <HeaderIconButton
        type='button'
        $active={open}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-label='도움말'
        onClick={openPopover}
      >
        <HeaderIcon name='help' />
      </HeaderIconButton>
      <Popover target={anchorEl} handleClose={closePopover}>
        <HelpPanel role='dialog' aria-labelledby={`${baseId}-title`}>
          <DropdownTitle>
            <h2 id={`${baseId}-title`}>도움말</h2>
          </DropdownTitle>
          <Chips role='group' aria-label='도움말 분류'>
            {categories.map((name) => (
              <Chip
                key={name}
                type='button'
                $selected={category === name}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
              </Chip>
            ))}
          </Chips>
          <SearchWrap>
            <TypeInput
              type='search'
              size='auto'
              value={keyword}
              placeholder='검색어를 입력해 주세요.'
              onChange={setKeyword}
            />
          </SearchWrap>
          <Faq>
            {filtered.map((item) => {
              const expanded = expandedId === item.id;
              const answerId = `${baseId}-${item.id}`;
              return (
                <li key={item.id}>
                  <Question
                    type='button'
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setExpandedId(expanded ? null : item.id)}
                  >
                    <span aria-hidden='true'>Q.</span>
                    <strong>{item.question}</strong>
                    <Chevron $expanded={expanded}>
                      <HeaderIcon name='chevronDown' size={16} color='var(--color-gray-500)' />
                    </Chevron>
                  </Question>
                  <AnswerWrap id={answerId} $expanded={expanded}>
                    <div>
                      <Answer>{item.answer}</Answer>
                    </div>
                  </AnswerWrap>
                </li>
              );
            })}
            {!filtered.length && <NoResult>검색 결과가 없습니다.</NoResult>}
          </Faq>
        </HelpPanel>
      </Popover>
    </>
  );
}

const HelpPanel = styled(DropdownPanel)`
  padding-bottom: 24px;
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 16px 24px;
`;

const Chip = styled.button<{ $selected: boolean }>`
  padding: 4px 12px;
  border-radius: 16px;
  border: 1px solid
    ${({ $selected }) => ($selected ? 'var(--color-primary)' : 'transparent')};
  background: ${({ $selected }) =>
    $selected ? 'var(--color-primary-light)' : 'var(--color-gray-100)'};
  color: ${({ $selected }) =>
    $selected ? 'var(--color-primary)' : 'var(--color-gray-600)'};
  font-size: var(--font-size-small);
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: 2px;
  }
`;

const SearchWrap = styled.div`
  padding: 8px 24px;
`;

const Faq = styled.ul`
  max-height: min(632px, calc(100vh - 360px));
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  ${scrollBoxScrollbar}

  > li {
    margin: 0 24px;
    border-bottom: 1px solid var(--color-gray-300);
  }
`;

const Question = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 20px 0;
  text-align: left;
  font-size: var(--font-size);
  line-height: 1.3;
  color: var(--text-base);

  strong {
    flex: 1;
    min-width: 0;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid var(--color-main-600);
    outline-offset: -2px;
  }
`;

/** 왼쪽 메뉴(LeftMenu)의 하위 메뉴와 같은 방식으로 높이를 부드럽게 펼치고 접습니다. */
const AnswerWrap = styled.div<{ $expanded: boolean }>`
  display: grid;
  grid-template-rows: ${({ $expanded }) => ($expanded ? '1fr' : '0fr')};
  visibility: ${({ $expanded }) => ($expanded ? 'visible' : 'hidden')};
  transition:
    grid-template-rows 0.3s ease-out,
    visibility 0.3s;

  & > div {
    overflow: hidden;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Chevron = styled.span<{ $expanded: boolean }>`
  display: flex;
  transform: rotate(${({ $expanded }) => ($expanded ? '-180deg' : '0deg')});
  transition: transform 0.2s;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Answer = styled.div`
  margin-bottom: 20px;
  padding: 24px;
  border-radius: 8px;
  background: var(--color-gray-100);
  font-size: var(--font-size);
  line-height: 1.3;
  white-space: pre-wrap;
  color: var(--text-base);
`;

const NoResult = styled.li`
  padding: 40px 0;
  text-align: center;
  color: var(--color-gray-500);
  border-bottom: 0 !important;
`;
