import Checkbox from '@/components/common/Checkbox';
import IconDrag from '@/components/icons/drag';
import Flex from '@/components/layout/containers/Flex';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

interface DragAndDropItem {
  id: string | number;
  content: React.ReactNode;
  disabled?: boolean;
}

interface DragAndDropProps {
  items: DragAndDropItem[];
  onReorder?: (reorderedItems: DragAndDropItem[]) => void;
  check?: boolean;
  selectedItems?: (string | number)[];
  onSelectItems?: (selectedIds: (string | number)[]) => void;
  className?: string;
}

const DragAndDrop = ({
  items,
  onReorder,
  check = false,
  selectedItems = [],
  onSelectItems,
  className,
}: DragAndDropProps) => {
  const [draggedItem, setDraggedItem] = useState<string | number | null>(null);
  const [itemList, setItemList] = useState<DragAndDropItem[]>(items);
  const [checkedItems, setCheckedItems] =
    useState<(string | number)[]>(selectedItems);

  // items prop 변경 감지
  useEffect(() => {
    // 드래그 중이 아닐 때만 외부 items prop을 반영
    if (!draggedItem) {
      setItemList(items);
    }
  }, [items, draggedItem]);

  // 드래그 시작
  const handleDragStart = (id: string | number) => {
    setDraggedItem(id);
  };

  // 드래그 종료
  const handleDragEnd = () => {
    // 드래그가 끝났을 때만 부모에게 변경된 순서를 알림
    setDraggedItem(null);
    onReorder?.(itemList);
  };

  // 체크박스 변경
  const handleCheckboxChange = (id: string | number, checked: boolean) => {
    let newCheckedItems: (string | number)[];
    if (checked) {
      newCheckedItems = [...checkedItems, id];
    } else {
      newCheckedItems = checkedItems.filter((itemId) => itemId !== id);
    }
    setCheckedItems(newCheckedItems);
    onSelectItems?.(newCheckedItems);
  };

  // 드래그 오버 - 드롭할 위치 계산
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (!draggedItem) return;

    const afterElement = getDragAfterElement(e.currentTarget, e.clientY);

    const draggingElement = itemList.find((item) => item.id === draggedItem);
    if (!draggingElement) return;

    const newItems = itemList.filter((item) => item.id !== draggedItem);

    if (afterElement) {
      const afterIndex = newItems.findIndex(
        (item) => item.id === afterElement.id,
      );
      newItems.splice(afterIndex, 0, draggingElement);
    } else {
      newItems.push(draggingElement);
    }

    // 드래그 중에는 로컬 상태만 업데이트하고 부모에게 알리지 않음
    setItemList(newItems);
  };

  // 드래그 위치 계산 함수
  const getDragAfterElement = (
    container: HTMLDivElement,
    y: number,
  ): DragAndDropItem | null => {
    const draggableElements = Array.from(
      container.querySelectorAll('.draggable:not(.dragging)'),
    );

    const result = draggableElements.reduce<{
      offset: number;
      element: Element | null;
    }>(
      (closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      },
      { offset: Number.NEGATIVE_INFINITY, element: null },
    );

    if (!result.element) return null;

    const elementId = (result.element as HTMLElement).dataset.id;
    return itemList.find((item) => String(item.id) === elementId) || null;
  };

  return (
    <Container className={className} onDragOver={handleDragOver}>
      {itemList.map((item) => (
        <Draggable
          key={item.id}
          className={`draggable ${draggedItem === item.id ? 'dragging' : ''}`}
          draggable
          data-id={item.id}
          onDragStart={() => handleDragStart(item.id)}
          onDragEnd={handleDragEnd}
        >
          <IconDrag width='16px' height='16px' />
          <Wrap gap='8px'>
            {check && (
              <Checkbox
                checked={checkedItems.includes(item.id)}
                disabled={item.disabled}
                onChange={(checked: boolean) =>
                  handleCheckboxChange(item.id, checked)
                }
              />
            )}
            <Element>{item.content}</Element>
          </Wrap>
        </Draggable>
      ))}
    </Container>
  );
};

export default DragAndDrop;

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  min-height: 100px;
  border-radius: 4px;
  background-color: var(--color-gray-100);
`;

const Draggable = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 4px;
  transition: opacity 0.2s;
  cursor: pointer;

  &.dragging {
    opacity: 0.5;
  }

  // &:hover {
  //   background-color: var(--color-gray-100);
  // }
`;

const Wrap = styled(Flex)`
  width: 100%;
  gap: 10px;
  padding: 12px;
  border-radius: 4px;
  border: 1px solid var(--color-gray-400);
  background-color: var(--color-white);
`;

const Element = styled.div`
  flex: 1;
`;
