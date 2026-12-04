import styled from 'styled-components';
import Flex from '@/components/layout/containers/Flex';
import Text from '@/components/common/Text';

interface FloorTab {
  code: string;
  name: string;
  workerCount: number;
  beaconCount?: number;
}

interface FloorTabsProps {
  floors: FloorTab[];
  activeFloor: string;
  onSelect: (code: string) => void;
}

export default function FloorTabs({
  floors,
  activeFloor,
  onSelect,
}: FloorTabsProps) {
  return (
    <TabFloor role='group' aria-label='층 선택'>
      {floors.map(({ code, name, workerCount, beaconCount = 0 }) => {
        const active = activeFloor === code;
        return (
          <FloorButton
            key={code}
            type='button'
            $active={active}
            aria-pressed={active}
            title={name}
            onClick={() => onSelect(code)}
          >
            <Text weight='semibold'>{name}</Text>
            <Text weight='semibold'>
              {workerCount}명{beaconCount > 0 && ` (${beaconCount})`}
            </Text>
          </FloorButton>
        );
      })}
    </TabFloor>
  );
}

const TabFloor = styled(Flex)`
  flex-direction: column;
  width: 120px;
  gap: 12px;
  flex-shrink: 0;
`;

const FloorButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-radius: 4px;
  padding: 10px;
  border-width: 1px;
  border-style: solid;
  background-color: ${({ $active }) =>
    $active ? 'var(--color-main-100)' : 'var(--color-white)'};
  border-color: ${({ $active }) =>
    $active ? 'var(--color-main-600)' : 'var(--color-gray-500)'};
  color: ${({ $active }) =>
    $active ? 'var(--color-main-600)' : 'var(--color-gray-800)'};
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  height: 39px;

  > :first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > :last-child {
    flex-shrink: 0;
    white-space: nowrap;
  }
`;
