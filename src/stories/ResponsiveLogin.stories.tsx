import type { Meta, StoryObj } from '@storybook/react';
import ResponsiveLogin from '@/examples/Login/ResponsiveLogin';

const meta = {
  id: 'responsive-login',
  title: '예제/로그인',
  component: ResponsiveLogin,
  args: {
    initialSystem: 'construction',
    initialAccount: 'general',
    result: 'success',
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' },
    docs: {
      description: {
        component:
          'GH-Safety 로그인 화면을 참고한 반응형 예제입니다. 테스트 입력으로 로그인 유효성 검사와 예제 응답을 확인할 수 있습니다.',
      },
    },
    fullBleed: true,
  },
  render: (args) => (
    <ResponsiveLogin
      key={`${args.initialSystem}/${args.initialAccount}`}
      {...args}
    />
  ),
} satisfies Meta<typeof ResponsiveLogin>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: '일반 로그인' };
export const Employee: Story = {
  name: '임직원 로그인',
  args: { initialSystem: 'management', initialAccount: 'employee' },
};
export const InvalidCredentials: Story = {
  name: '로그인 오류',
  args: { result: 'error' },
};
export const Mobile: Story = {
  name: '모바일 로그인',
  parameters: { viewport: { defaultViewport: 'mobile2' } },
};
