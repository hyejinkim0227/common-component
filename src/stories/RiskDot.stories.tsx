import type { Meta, StoryObj } from '@storybook/react';
import RiskDot from '@/components/common/RiskDot';
import Flex from '@/components/layout/containers/Flex';

const meta = {
  id: 'common-riskdot',
  title: 'common/상태·정보/RiskDot',
  component: RiskDot,
  args: { $color: '#3abf59' },
} satisfies Meta<typeof RiskDot>;
export default meta;

export const Levels: StoryObj<typeof meta> = {
  name: '상태별 표시',
  render: () => (
    <Flex gap='16px' wrap='wrap'>
      <span>
        <RiskDot $color='var(--color-success)' /> 정상
      </span>
      <span>
        <RiskDot $color='var(--color-warning)' /> 주의
      </span>
      <span>
        <RiskDot $color='var(--color-error)' /> 위험
      </span>
    </Flex>
  ),
};
