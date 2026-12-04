import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import FloorTabs from '@/components/common/FloorTabs';
import Flex from '@/components/layout/containers/Flex';

const meta = {
  id: 'common-floortabs',
  title: 'common/탐색·필터/FloorTabs',
  component: FloorTabs,
  args: {
    floors: [
      { code: 'floor1', name: '1층', workerCount: 12 },
      { code: 'floor2', name: '2층', workerCount: 8 },
      { code: 'floor3', name: '3층', workerCount: 0 },
    ],
    activeFloor: 'floor1',
    onSelect: () => {},
  },
} satisfies Meta<typeof FloorTabs>;
export default meta;

export const Selection: StoryObj<typeof meta> = {
  name: '층 선택',
  render: (args) => {
    const [activeFloor, setActiveFloor] = useState(args.activeFloor);
    const active = args.floors.find(({ code }) => code === activeFloor);
    return (
      <Flex gap='24px' align='flex-start'>
        <FloorTabs
          {...args}
          activeFloor={activeFloor}
          onSelect={setActiveFloor}
        />
        {active && (
          <p role='status'>
            {active.name} 근로자 {active.workerCount}명
          </p>
        )}
      </Flex>
    );
  },
};
