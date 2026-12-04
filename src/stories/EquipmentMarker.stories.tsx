import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';
import EquipmentMarker from '@/components/module/EquipmentMarker';

const meta = {
  id: 'common-equipmentmarker',
  title: 'common/지도·마커/EquipmentMarker',
  component: EquipmentMarker,
  args: {
    data: [
      { xCrd: 32, yCrd: 62, equipNm: '굴착기' },
      { xCrd: 68, yCrd: 79, equipNm: '크레인' },
    ],
    isLabel: true,
  },
} satisfies Meta<typeof EquipmentMarker>;
export default meta;

const MarkerArea = styled.div`
  position: relative;
  height: 180px;
  max-width: 520px;
  border: 1px solid var(--color-border-table);
  background: var(--color-background);
`;

export const SelectMarker: StoryObj<typeof meta> = {
  name: '장비 마커 선택',
  render: (args) => {
    const [equipment, setEquipment] = useState('');
    return (
      <>
        <MarkerArea role='group' aria-label='장비 위치 예제'>
          <EquipmentMarker
            {...args}
            onClick={(selected) => setEquipment(selected.equipNm ?? '')}
          />
        </MarkerArea>
        <p role='status'>{equipment && `${equipment} 선택됨`}</p>
      </>
    );
  },
};
