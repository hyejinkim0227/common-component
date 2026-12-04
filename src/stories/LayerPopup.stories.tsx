import type { Meta, StoryObj } from '@storybook/react';
import LayerPopup from '@/components/common/LayerPopup';
import Text from '@/components/common/Text';

const meta = {
  id: 'common-layerpopup',
  title: 'common/팝업·알림/LayerPopup', component: LayerPopup } satisfies Meta<typeof LayerPopup>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    trigger: <Text>레이어 열기</Text>,
    children: <div style={{ padding: '8px 16px' }}>레이어 팝업 내용</div>,
  },
};
