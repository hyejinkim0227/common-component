import { useRef, useState } from 'react';
import Button from '@/components/common/Button';
import CustomSelect from '@/components/common/CustomSelect';
import Flex from '@/components/layout/containers/Flex';

type Value = string | number;
type Option = { value: Value; label: string };

interface SelectActionRowProps {
  options: Option[];
  value?: Value[];
  onChange?: (values: Value[]) => void;
  placeholder?: string;
  error?: string | boolean;
}

export default function SelectActionRow({
  options,
  value = [],
  onChange,
  placeholder = '항목을 선택해 주세요.',
  error,
}: SelectActionRowProps) {
  const [items, setItems] = useState(() =>
    (value.length ? value : ['']).map((selected, index) => ({
      id: index,
      selected,
    })),
  );
  const nextId = useRef(items.length);

  function update(next: typeof items) {
    setItems(next);
    onChange?.(
      next
        .map(({ selected }) => selected)
        .filter((selected) => selected !== ''),
    );
  }

  function addItem() {
    const id = nextId.current++;
    setItems((current) => [...current, { id, selected: '' }]);
  }

  return (
    <Flex column gap='8px' width='100%'>
      {items.map(({ id, selected }, index) => (
        <Flex key={id} gap='8px' align='flex-start'>
          <div style={{ flex: 1, minWidth: 0 }}>
            <CustomSelect
              title={`${index + 1}번째 항목`}
              placeholder={placeholder}
              options={options}
              selectedValue={selected}
              excludedValues={items
                .filter((item) => item.id !== id)
                .map((item) => item.selected)}
              error={index === 0 ? error : undefined}
              onChange={(next) => {
                if (!Array.isArray(next))
                  update(
                    items.map((item) =>
                      item.id === id ? { id, selected: next } : item,
                    ),
                  );
              }}
            />
          </div>
          {index === 0 ? (
            <Button type='primary' onClick={addItem}>
              추가
            </Button>
          ) : (
            <Button
              type='secondary'
              aria-label={`${index + 1}번째 항목 삭제`}
              onClick={() => update(items.filter((item) => item.id !== id))}
            >
              삭제
            </Button>
          )}
        </Flex>
      ))}
    </Flex>
  );
}
