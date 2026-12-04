import Text from '@/components/common/Text';
import Flex from '@/components/layout/containers/Flex';
import styled from 'styled-components';

export interface StatusItem {
  label: string;
  value: number | string;
}

interface TableStatusProps {
  items: StatusItem[];
  unit?: string;
  selectedValue?: string;
  onChange?: (value: string) => void;
}

const TableStatus = ({
  items = [],
  unit = '건',
  selectedValue,
  onChange,
}: TableStatusProps) => {
  const handleClick = (label: string) => {
    if (onChange) {
      onChange(label);
    }
  };

  return (
    <Flex gap='15px'>
      {items.map((item, index) => (
        <StateItem
          key={`${item.label}_${index}`}
          $selected={selectedValue === item.label}
          $clickable={!!onChange}
          onClick={() => handleClick(item.label)}
        >
          <Text color='var(--color-gray-900)' weight='semibold' type='normal'>
            {item.label} :
          </Text>
          <Text color='primary' weight='semibold' type='normal'>
            {item.value} {unit}
          </Text>
        </StateItem>
      ))}
    </Flex>
  );
};

export default TableStatus;

const StateItem = styled(Flex)<{
  $selected?: boolean;
  $clickable?: boolean;
}>`
  align-items: center;
  gap: 4px;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  padding: ${({ $clickable }) => ($clickable ? '4px 8px' : '0')};
  border-radius: 4px;
  transition: background-color 0.2s;

  ${({ $selected, $clickable }) =>
    $clickable &&
    $selected &&
    `
    background-color: var(--color-primary-50);
  `}

  ${({ $clickable }) =>
    $clickable &&
    `

  `}

  &:not(:last-child)::after {
    content: '';
    width: 1px;
    height: 16px;
    background-color: var(--color-gray-300);
    margin-left: 15px;
    color: var(--color-gray-300);
    font-weight: 300;
    font-size: 10px;
  }
`;
