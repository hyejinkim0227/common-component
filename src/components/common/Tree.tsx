/**
 * 필터, 전체확장, 체크박스
 * <Tree items={treeData}/>
 * onClickItem : 클릭한 아이템의 객체를 인자로 전달
 * height : 확장버튼을 포함한 트리뷰 컴포넌트의 높이
 * items : itemId-필수, label-필수, children-선택
 * allBtn : 확장&축소 버튼 보이기
 * check : 체크박스 보이기
 * filter: 검색 필터
 * expanded : 전체펼침 상태
 */

import { LoadingLayer, LoadingSpinner } from '@/components/common/Loading';
import Text from '@/components/common/Text';
import TypeInput from '@/components/common/TypeInput';
import Flex from '@/components/layout/containers/Flex';
import ScrollBox from '@/components/layout/containers/ScrollBox';
import { alpha, styled } from '@mui/material/styles';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem, treeItemClasses } from '@mui/x-tree-view/TreeItem';
import {
  type ComponentPropsWithoutRef,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from 'react';
import IconTree from '../icons/Tree';

import { utilStorage } from '@/utils/storage';

// 트리 아이템 타입 정의
interface TreeItemData {
  itemId: string | number;
  label: string;
  children?: TreeItemData[];
}

// Tree 컴포넌트 Props 타입 정의
interface TreeProps {
  items?: TreeItemData[];
  onClickItem?: (item: TreeItemData) => void;
  onCheckedItems?: (items: (string | number)[]) => void;
  height?: string;
  allBtn?: boolean;
  filter?: boolean;
  check?: boolean;
  disabled?: boolean; // 체크박스 보이지만 선택 불가
  expanded?: boolean;
  parentChain?: boolean;
  childChain?: boolean; // 부모 선택 시 자식도 함께 선택할지 여부
  defaultSelectedItems?: (string | number)[];
  storageKey?: string;
  collapseLevel?: number; // 접기 버튼 클릭 시 유지할 펼침 깊이 (0: 최상단만, 1: 1단계 자식까지)
}

const CustomTreeItem = styled(TreeItem)(({ theme }) => ({
  [`& .${treeItemClasses.content}`]: {
    padding: theme.spacing(0.5, 1),
    margin: theme.spacing(0.2, 0),
  },
  [`& .${treeItemClasses.iconContainer}`]: {
    '& .close': {
      opacity: 0.3,
    },
  },
  [`& .${treeItemClasses.groupTransition}`]: {
    marginLeft: 15,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
  },
}));

type TreeIconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'type'>;

const ExpandIcon = forwardRef<SVGSVGElement, TreeIconProps>((props, ref) => {
  return (
    <IconTree
      type='add'
      ref={ref}
      {...props}
      style={{ opacity: 0.8, ...(props.style ?? {}) }}
    />
  );
});

const CollapseIcon = forwardRef<SVGSVGElement, TreeIconProps>((props, ref) => {
  return (
    <IconTree
      type='minus'
      ref={ref}
      {...props}
      style={{ opacity: 0.8, ...(props.style ?? {}) }}
    />
  );
});

ExpandIcon.displayName = 'ExpandIcon';
CollapseIcon.displayName = 'CollapseIcon';

const getExpandedItems = (items, maxDepth?: number, currentDepth = 0) => {
  let expandedItems: string[] = [];
  items.forEach((item) => {
    if (maxDepth !== undefined && currentDepth >= maxDepth) return;
    expandedItems.push(String(item.itemId));
    if (item.children) {
      expandedItems = [
        ...expandedItems,
        ...getExpandedItems(item.children, maxDepth, currentDepth + 1),
      ];
    }
  });
  return expandedItems;
};

// items의 itemId를 string으로 정규화
const normalizeTreeItems = (items: TreeItemData[]): TreeItemData[] => {
  return items.map((item) => ({
    ...item,
    itemId: String(item.itemId),
    children: item.children ? normalizeTreeItems(item.children) : undefined,
  }));
};

const color = getComputedStyle(document.documentElement)
  .getPropertyValue('--color-main-600')
  .trim();
const encodedColor = color.replace('#', '%23');

export default function Tree({
  items = [],
  onClickItem,
  onCheckedItems,
  height = '100%',
  allBtn = false,
  filter = false,
  check = false,
  disabled = false,
  expanded: _expanded = false,
  parentChain = true, // 부모 체크박스와 연결되어 체크해제시 부모도 체크해제
  childChain = true, // 부모 선택 시 자식도 함께 선택할지 여부
  defaultSelectedItems = [],
  storageKey,
  collapseLevel = 0,
}: TreeProps) {
  // 트리 체크박스에 title 속성 부여용 컨테이너 ref
  // (MUI TreeItem이 렌더링하는 체크박스는 label과의 접근성 연결(aria/title)을 제공하지 않아
  // 렌더링 이후 DOM에서 직접 보완함)
  const treeContainerRef = useRef<HTMLDivElement>(null);

  const { getItem, setItem } = utilStorage('treeViewExpanded', storageKey);

  const getStorageExpanded = () => {
    if (!storageKey) {
      return _expanded;
    }
    const storageValue = getItem();
    if (storageValue === undefined) {
      return _expanded;
    } else {
      return storageValue;
    }
  };
  const expanded = getStorageExpanded();
  const normalizedItems = normalizeTreeItems(items);
  const normalizedDefaultSelected = defaultSelectedItems.map(String);
  const [treeData, setTreeData] = useState(normalizedItems);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedItems, setExpandedItems] = useState(
    expanded ? getExpandedItems(normalizedDefaultSelected) : [],
  );
  const [selectedItems, setSelectedItems] = useState(normalizedDefaultSelected);

  // 체크박스 토글 핸들러
  function findAllItemIds(items, targetId) {
    let result = [];

    function findItemId(item) {
      if (item.itemId === targetId) {
        addItemId(item);
      }
      // children이 있는 경우 재귀
      if (item.children) {
        item.children.forEach(findItemId);
      }
    }

    function addItemId(item) {
      result.push(item.itemId); // itemId 추가
      if (item.children) {
        // children이 있는 경우 재귀
        item.children.forEach(addItemId);
      }
    }

    // 최상위 items를 순회
    items.forEach(findItemId);

    return result;
  }

  function findParentItemIds(items, targetId) {
    const result = [];

    function findParent(item, parent = []) {
      if (item.itemId === targetId) {
        result.push(...parent.map((ancestor) => ancestor.itemId));
      }
      if (item.children) {
        // 자식 노드 탐색, 현재 노드를 조상 목록에 추가
        item.children.forEach((child) => findParent(child, [...parent, item]));
      }
    }

    // 최상위 items를 순회
    items.forEach((item) => findParent(item));

    return result;
  }

  // 자식이 모두 선택되면 부모도 자동 선택 (bottom-up)
  function findAutoSelectParentIds(items, selectedSet) {
    const result = [];

    function checkNode(item) {
      if (item.children && item.children.length > 0) {
        // 먼저 자식 노드를 재귀적으로 확인
        item.children.forEach(checkNode);
        // 모든 자식이 selectedSet에 있으면 부모도 추가
        const allChildrenSelected = item.children.every((child) =>
          selectedSet.has(String(child.itemId)),
        );
        if (allChildrenSelected) {
          selectedSet.add(String(item.itemId));
          result.push(String(item.itemId));
        }
      }
    }

    items.forEach(checkNode);
    return result;
  }

  const handleItemSelectionToggle = (event, itemId, isSelected) => {
    if (disabled) return;
    const childItemIds = childChain
      ? findAllItemIds(treeData, itemId)
      : [itemId];
    const parentItemIds = findParentItemIds(treeData, itemId);

    if (parentChain) {
      setSelectedItems((prevItems) => {
        if (isSelected) {
          const newItems = new Set([...prevItems, ...childItemIds]);
          // 자식이 모두 선택된 부모를 자동 선택
          findAutoSelectParentIds(treeData, newItems);

          setExpandedItems((prevExpanded) => {
            const newExpanded = new Set([
              ...prevExpanded,
              ...(childChain ? childItemIds : []),
              ...parentItemIds,
              itemId,
            ]);
            return Array.from(newExpanded);
          });
          return Array.from(newItems);
        } else {
          const itemsToRemove = new Set([...childItemIds, ...parentItemIds]);
          return prevItems.filter((id) => !itemsToRemove.has(id));
        }
      });
    } else {
      setSelectedItems((prevItems) => {
        if (isSelected) {
          setExpandedItems((prevExpanded) => {
            const newExpanded = new Set([
              ...prevExpanded,
              ...(childChain ? childItemIds : []),
              itemId,
            ]);
            return Array.from(newExpanded);
          });
          const newItems = new Set([...prevItems, ...childItemIds]);
          return Array.from(newItems);
        } else {
          const itemsToRemove = new Set([...childItemIds]);
          return prevItems.filter((id) => !itemsToRemove.has(id));
        }
      });
    }
  };

  const handleItemSelectionClick = (event, itemId) => {
    setSelectedItems([...itemId]);
  };

  const filterTreeData = (items, keyword) => {
    return items
      .map((item) => {
        if (
          item.label.toLowerCase().includes(keyword) ||
          (item.children && filterTreeData(item.children, keyword).length > 0)
        ) {
          return {
            ...item,
            children: item.children
              ? filterTreeData(item.children, keyword)
              : [],
          };
        }
        return null;
      })
      .filter(Boolean);
  };

  const handleSearchChange = (value) => {
    const searchValue = value.toLowerCase(); // 대소문자 무시
    const filteredData = filterTreeData(normalizeTreeItems(items), searchValue);
    setTreeData(filteredData);
  };

  //아이템 클릭시 펼침/닫힘
  const handleExpandedItemsChange = (event, itemIds) => {
    //if (event.target.tagName.toLowerCase() === 'rect') {//아이콘만 펼침/닫힘
    setExpandedItems(itemIds);
    //}
  };

  // 전체 아이템 펼치기
  const handleExpandAll = () => {
    setExpandedItems(getExpandedItems(treeData));
    setItem(true);
  };

  // 전체 아이템 닫기 (collapseLevel 깊이까지는 펼침 유지)
  const handleCollapseAll = () => {
    if (collapseLevel > 0) {
      setExpandedItems(getExpandedItems(treeData, collapseLevel));
    } else {
      setExpandedItems([]);
    }
    setItem(false);
  };

  useEffect(() => {
    // 배열의 실제 내용이 변경되었는지 확인 (무한 루프 방지)
    const normalized = defaultSelectedItems.map(String);
    const hasChanged =
      normalized.length !== selectedItems.length ||
      normalized.some((item, index) => item !== selectedItems[index]);

    if (hasChanged) {
      setSelectedItems(normalized);
    }
  }, [defaultSelectedItems]);

  useEffect(() => {
    const normalized = normalizeTreeItems(items);
    setTreeData(normalized);
    if (_expanded) {
      const newExpandedIds = getExpandedItems(normalized);
      setExpandedItems(newExpandedIds);
    } else {
      setExpandedItems([]);
    }

    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 200);

    return () => {
      clearTimeout(loadingTimer);
    };
  }, [items]);

  // 체크박스 input에 title 속성 부여 (오픈왁스 웹접근성 진단: label 연결 또는 title 속성 필요)
  // MUI TreeItem은 체크박스와 라벨 텍스트를 aria/title로 연결해 주지 않으므로 렌더링 후 직접 보완함
  useEffect(() => {
    if (!check) return;
    const container = treeContainerRef.current;
    if (!container) return;

    const labelCheckboxes = () => {
      container
        .querySelectorAll('.MuiTreeItem-content')
        .forEach((contentEl) => {
          const checkboxInput = contentEl.querySelector<HTMLInputElement>(
            'input[type="checkbox"]',
          );
          const labelEl = contentEl.querySelector('.MuiTreeItem-label');
          const labelText = labelEl?.textContent?.trim();
          if (checkboxInput && labelText) {
            checkboxInput.title = `${labelText} 선택`;
          }
        });
    };

    labelCheckboxes();

    // 펼침/필터/데이터 변경 등으로 트리 항목이 다시 그려질 때마다 재적용
    const observer = new MutationObserver(labelCheckboxes);
    observer.observe(container, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [check]);

  const prevSelectedItemsRef = useRef(selectedItems);

  useEffect(() => {
    // 이전 값과 비교하여 실제로 변경되었을 때만 콜백 호출 (무한 루프 방지)
    const hasChanged =
      prevSelectedItemsRef.current.length !== selectedItems.length ||
      prevSelectedItemsRef.current.some(
        (item, index) => item !== selectedItems[index],
      );

    if (hasChanged && onCheckedItems) {
      onCheckedItems(selectedItems);
      prevSelectedItemsRef.current = selectedItems;
    }
  }, [selectedItems, onCheckedItems]);

  const renderTree = (renderTreeItems) => {
    return renderTreeItems.map((item) => (
      <CustomTreeItem
        key={item.itemId}
        itemId={item.itemId}
        label={<Text ellipsis={1}>{item.label}</Text>}
        onClick={() => onClickItem?.(item)}
        className={(() => {
          if (check)
            return selectedItems.includes(item.itemId) ? 'selected' : '';
          return selectedItems[0] === item.itemId ? 'selected' : '';
        })()}
      >
        {item.children && renderTree(item.children)}
      </CustomTreeItem>
    ));
  };

  return (
    <TreeViewWrap style={{ height: height }}>
      {filter && (
        <TypeInput
          type='search'
          style={{ marginBottom: '12px' }}
          onKeyDownEnter={handleSearchChange}
          onClickEvent={handleSearchChange}
          placeholder='검색어를 입력해 주세요.'
        />
      )}
      {allBtn && (
        <BtnWrap>
          <button
            onClick={() => handleCollapseAll()}
            aria-label='트리 전체 접기'
          >
            접기 -
          </button>
          <button
            onClick={() => handleExpandAll()}
            aria-label='트리 전체 펼치기'
          >
            펼치기 +
          </button>
        </BtnWrap>
      )}
      <TreeView $isCheckMode={check} $disabled={disabled} ref={treeContainerRef}>
        {treeData.length > 0 ? (
          <ScrollBox
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              zIndex: 1,
            }}
          >
            {isLoading && (
              <LoadingLayer>
                <LoadingSpinner />
              </LoadingLayer>
            )}
            <SimpleTreeView
              {...(() => {
                if (check)
                  return {
                    onItemSelectionToggle: handleItemSelectionToggle,
                    checkboxSelection: true,
                    multiSelect: true,
                    selectedItems: selectedItems,
                  };
                return {
                  onItemSelectionToggle: handleItemSelectionClick,
                  checkboxSelection: false,
                  multiSelect: false,
                  selectedItems: selectedItems[0] ?? '',
                };
              })()}
              expandedItems={expandedItems}
              onExpandedItemsChange={handleExpandedItemsChange}
              expansionTrigger='iconContainer'
              aria-label='customized'
              slots={{
                expandIcon: ExpandIcon,
                collapseIcon: CollapseIcon,
              }}
              sx={{
                flexGrow: 1,
                '& .MuiTreeItem-root': {
                  margin: '2px 0',
                },
                '& .MuiTreeItem-label': {
                  textAlign: 'left',
                  display: 'flex',
                  fontSize: 'var(--font-size) !important',
                  whiteSpace: 'nowrap',
                  textOverflow: 'hidden',
                },
                '& .MuiTreeItem-root .MuiTreeItem-groupTransition': {
                  border: 'unset !important',
                  position: 'relative',
                  marginLeft: '0',
                  transition: 'none',
                },
                '& .MuiTreeItem-content.Mui-selected': {
                  backgroundColor: 'unset',
                  '& .MuiTreeItem-label': {
                    fontWeight: '600 !important',
                    color: 'var(--color-primary)',
                  },
                },
                '& .MuiTreeItem-content.Mui-focused,': {
                  backgroundColor: 'unset',
                },
                '& .MuiTreeItem-content.Mui-selected.Mui-focused,': {
                  backgroundColor: 'unset',
                },
                '& .MuiTreeItem-content.Mui-selected:hover': {
                  backgroundColor: 'unset',
                },
                '& .MuiTreeItem-content:hover': {
                  backgroundColor: 'unset',
                },
                '& .MuiTreeItem-root .MuiTreeItem-content': {
                  padding: '0',
                  margin: '0',
                },
                '& .MuiCollapse-root:before': {
                  backgroundColor: 'var(--color-gray-300)',
                  content: "''",
                  display: 'block',
                  height: 'calc(100% - 8px)',
                  left: '6px',
                  position: 'absolute',
                  top: '-4px',
                  width: '1px',
                },
                '& .MuiTreeItem-iconContainer': {
                  width: '12px !important',
                  height: '12px !important',
                  position: 'relative',
                },

                '& .MuiTreeItem-iconContainer::after': {
                  content: '""',
                  width: '24px',
                  height: '1px',
                  backgroundColor: 'var(--color-gray-300)',
                  position: 'absolute',
                  left: '-12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 0,
                },
                '& > .MuiTreeItem-root > .MuiTreeItem-content > .MuiTreeItem-iconContainer::after':
                  {
                    content: 'none',
                  },
                '& .MuiTreeItem-iconContainer:has(svg)::after': {
                  width: '12px !important',
                },
                '& .MuiCheckbox-root': { marginLeft: '4px' },
                '& .MuiCheckbox-root>svg': { display: 'none' },
                '& .MuiCheckbox-root:before': {
                  content: "''",
                  width: '16px',
                  height: '16px',
                  border: '1px solid var(--color-gray-400)',
                  borderRadius: '3px',
                  backgroundColor: 'var(--color-white)',
                  boxSizing: 'border-box',
                },
                '& .MuiCheckbox-root.Mui-checked:before': {
                  border: 'none',
                  backgroundPosition: 'center',
                  backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'><g id='check_Selected_16' transform='translate(-780 -548)'><g id='check_off_16' transform='translate(780 548)'><rect id='사각형_3460' data-name='사각형 3460' width='16' height='16' rx='3' fill='${encodedColor}' /></g><path id='패스_3633' data-name='패스 3633' d='M-12224.678,6131.236l2.68,2.876,5.432-5.431' transform='translate(13008.622 -5575.396)' fill='none' stroke='%23fff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' /></g></svg>")`,
                },
              }}
            >
              {renderTree(treeData)}
            </SimpleTreeView>
          </ScrollBox>
        ) : (
          <div className='empty'>
            <Text>조회된 내용이 없습니다.</Text>
          </div>
        )}
      </TreeView>
    </TreeViewWrap>
  );
}
const TreeViewWrap = styled(Flex)`
  flex-direction: column;
  background-color: var(--color-white);
  min-width: 250px;
  align-items: stretch;
`;

const TreeView = styled('div')<{ $isCheckMode?: boolean; $disabled?: boolean }>`
  flex: 1;
  width: 100%;
  position: relative;

  ${({ $isCheckMode }) =>
    $isCheckMode &&
    `.selected {
        > .MuiTreeItem-content {
          > .MuiTreeItem-label {
            font-weight: 600 !important;
            color: var(--color-font) !important;
          }
        }
      }
  `}
  ${({ $disabled }) =>
    $disabled &&
    `
    .MuiCheckbox-root {
      pointer-events: none;
      opacity: 0.6;
    }
  `}
  .empty {
    display: flex;
    height: 100%;
    width: 100%;
    text-align: center;
    justify-content: center;
    align-items: center;
  }
`;

const BtnWrap = styled('div')`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 16px;

  button {
    height: 36px;
    border-radius: 4px;
    color: var(--color-white);
    background: var(--color-gray-600);
    font-weight: 600;
    &:last-of-type {
      background: var(--color-gray-800);
    }
  }
`;
