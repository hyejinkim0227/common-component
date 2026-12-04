import { useState, type ReactNode } from 'react';
import styled from 'styled-components';
import NoContent from '@/components/common/NoContent';
import Text from '@/components/common/Text';
import IconClose from '@/components/icons/close';
import {
  CloseAllButton,
  CloseButton,
  Content,
  ContentWrap,
  ItemList,
  ItemListOuter,
  ItemListWrap,
  PageTabContainer,
  TabButton,
  TabItem,
} from './styles';

export interface PageTabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface PageTabProps {
  defaultTabs: PageTabItem[];
}

export default function PageTab({ defaultTabs }: PageTabProps) {
  const [tabs, setTabs] = useState(defaultTabs);
  const [activeId, setActiveId] = useState(defaultTabs[0]?.id);

  function close(id: string, index: number) {
    const next = tabs.filter((tab) => tab.id !== id);
    setTabs(next);
    if (activeId === id) setActiveId(next[index]?.id ?? next[index - 1]?.id);
  }

  return (
    <PageTabContainer>
      <ItemListWrap>
        <ScrollableListOuter>
          <ScrollableList aria-label='열린 페이지'>
            {tabs.map(({ id, label }, index) => {
              const active = activeId === id;
              return (
                <TabItem
                  key={id}
                  $isActive={active}
                  $nextIsActive={tabs[index + 1]?.id === activeId}
                >
                  <TabButton
                    type='button'
                    $isActive={active}
                    aria-pressed={active}
                    title={label}
                    onClick={() => setActiveId(id)}
                  >
                    <Text
                      ellipsis={1}
                      align='left'
                      weight={active ? 'semibold' : 'normal'}
                      color={
                        active ? 'var(--text-base)' : 'var(--color-gray-600)'
                      }
                    >
                      {label}
                    </Text>
                  </TabButton>
                  <CloseButton
                    type='button'
                    aria-label={`${label} 탭 닫기`}
                    onClick={() => close(id, index)}
                  >
                    <IconClose width='12px' height='12px' />
                  </CloseButton>
                </TabItem>
              );
            })}
          </ScrollableList>
        </ScrollableListOuter>
        <CloseAll
          type='button'
          aria-label='모든 탭 닫기'
          disabled={!tabs.length}
          onClick={() => {
            setTabs([]);
            setActiveId(undefined);
          }}
        >
          <Text>Close all</Text>
          <IconClose width='13px' height='13px' />
        </CloseAll>
      </ItemListWrap>
      <PanelWrap>
        {tabs.map(({ id, label, content }) => (
          <Content
            key={id}
            $isActive={id === activeId}
            aria-hidden={id !== activeId}
            aria-label={label}
            role='region'
          >
            {content}
          </Content>
        ))}
        {!tabs.length && (
          <Content $isActive>
            <NoContent placeholder='열린 페이지가 없습니다.' />
          </Content>
        )}
      </PanelWrap>
    </PageTabContainer>
  );
}

const ScrollableListOuter = styled(ItemListOuter)`
  min-width: 0;
  @media (max-width: 560px) {
    margin-right: 8px;
  }
`;
const ScrollableList = styled(ItemList)`
  @media (max-width: 560px) {
    padding-right: 0;
    overflow-x: auto;
    scrollbar-width: thin;
  }
`;
const CloseAll = styled(CloseAllButton)`
  flex-shrink: 0;
  &:disabled {
    opacity: 0.6;
  }
`;
const PanelWrap = styled(ContentWrap)`
  min-height: 144px;
`;
