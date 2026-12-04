import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';

import Flex from '@/components/layout/containers/Flex';
import { useAuthority } from '@/hooks/useAuthority';
import { AuthRule } from '@/types/auth';
import { AuthOptionalProps } from '@/types/components';

interface TabMenuItemProps {
  tab: {
    name: string;
    value: any;
    disabled?: boolean;
    auth?: AuthRule;
  };
  index: number;
  isActive: boolean;
  onSelect: (value: any, index: number, disabled: boolean) => void;
  tabIndicator: React.ReactNode;
}

const TabMenuItem = ({
  tab,
  index,
  isActive,
  onSelect,
  tabIndicator,
}: TabMenuItemProps) => {
  const { can } = useAuthority(tab.auth);

  if (tab.auth != null && !can) {
    return null;
  }

  return (
    <li
      role="button"
      tabIndex={tab.disabled ? -1 : 0}
      aria-pressed={isActive}
      aria-disabled={tab.disabled}
      onKeyDown={(event) => {
        if (!tab.disabled && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          onSelect(tab.value, index, false);
        }
      }}
      className={`submenu ${isActive ? 'focused' : ''} ${tab.disabled ? 'disabled' : ''}`}
      onClick={() => onSelect(tab.value, index, tab.disabled ?? false)}
    >
      {tab.name}
      {isActive && !tab.disabled && tabIndicator}
    </li>
  );
};

type CustomTabProps = AuthOptionalProps & {
  tabMenu?: Array<{
    name: string;
    value: any;
    content?: any;
    disabled?: boolean;
    auth?: AuthRule;
  }>;
  onSelectItem?: (value: any, index: number) => void;
  activeTab?: any;
  type?: 'default' | 'box';
  [key: string]: any;
};

// CustomTab 컴포넌트
export const CustomTab = ({
  tabMenu = [],
  onSelectItem,
  activeTab,
  type = 'default', //default: 기본, box: box 형태
  auth,
  fallback = null,
  ...props
}: CustomTabProps) => {
  const { can } = useAuthority(auth);

  // activeTab prop이 제공되면 이를 사용, 없으면 내부 상태로 fallback
  const [currentTab, setCurrentTab] = useState(activeTab || 0);

  // activeTab prop이 변경될 때 currentTab 동기화
  useEffect(() => {
    if (activeTab !== undefined && activeTab !== currentTab) {
      setCurrentTab(activeTab);
    }
  }, [activeTab, currentTab]);

  if (auth && !can) return fallback;

  // 탭 클릭 핸들러, 동일 탭 클릭 시 상태 업데이트 방지
  const selectMenuHandler = (value, index, disabled) => {
    if (disabled) return; // disabled 탭은 클릭 불가

    //  activeTab prop이 있으면 내부 상태 변경을 부모에게 위임
    if (activeTab !== undefined) {
      onSelectItem?.(value, index);
      return;
    }

    if (index !== currentTab) {
      setCurrentTab(value || index);
      onSelectItem?.(value, index); // 상위 컴포넌트로 인덱스 전달
    }
  };

  // currentTab이 인덱스인지 el.value 값인지 확인하여 적절한 content 찾기
  const getCurrentContent = () => {
    // currentTab이 숫자인 경우 (인덱스)
    if (typeof currentTab === 'number') {
      return tabMenu[currentTab]?.content;
    }
    // currentTab이 문자열인 경우
    else if (typeof currentTab === 'string') {
      // 먼저 el.value와 일치하는지 확인
      const foundTabByValue = tabMenu.find((tab) => tab.value === currentTab);
      if (foundTabByValue) {
        return foundTabByValue.content;
      }

      // el.value와 일치하지 않으면 인덱스로 처리 (문자열 인덱스)
      const index = Number.parseInt(currentTab);
      if (!Number.isNaN(index) && index >= 0 && index < tabMenu.length) {
        return tabMenu[index]?.content;
      }
    }
    return null;
  };

  return (
    <TabWrap
      column
      {...props}
      style={{
        ...props.style,
        flex: props.style?.height ? 'none' : 1,
      }}
    >
      <TabMenu $type={type}>
        {tabMenu.map((el, index) => (
          <TabMenuItem
            key={el.value ?? index}
            tab={el}
            index={index}
            isActive={el.value === currentTab || index === currentTab}
            onSelect={selectMenuHandler}
            tabIndicator={<TabIndicator layoutId='tabIndicator' />}
          />
        ))}
      </TabMenu>
      <Desc {...props}>{getCurrentContent()}</Desc>
    </TabWrap>
  );
};

export default CustomTab;

const TabWrap = styled(Flex)`
  width: 100%;
  height: 100%;
`;

const TabMenu = styled.ul<{ $type: CustomTabProps['type'] }>`
  width: 100%;
  height: 50px;
  flex: none;
  color: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 40px;
  list-style: none;
  padding: 0;
  border-bottom: 1px solid var(--color-gray-400);

  .submenu {
    width: auto;
    padding: 16px 0 17px;
    text-align: center;
    color: var(--color-gray-600);
    transition: 0.5s;
    cursor: pointer;
    position: relative;
  }

  .focused {
    color: var(--color-main-600);
    font-weight: 600;
  }

  .disabled {
    color: var(--color-gray-400);
    cursor: unset;
    // opacity: 0.6;
  }

  ${({ $type }) =>
    $type === 'box' &&
    css`
      padding: 0 24px;
      background-color: var(--color-white);
      border-radius: 8px;
      border-bottom: unset;
      box-shadow: 0px 3px 6px 0px
        var(--base-definition-shadow-dropdown, rgba(188, 188, 188, 0.33));
    `}
`;

const TabIndicator = styled(motion.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-main-600);
`;

const Desc = styled.div`
  width: 100%;
  flex: 1;
  padding-top: 16px;
`;
