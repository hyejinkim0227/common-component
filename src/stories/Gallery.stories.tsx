import type { Meta, StoryObj } from '@storybook/react';
import ColorGuide from '@/catalog/ColorGuide';
import IconCatalog from '@/catalog/IconCatalog';
import StoryCatalog from '@/catalog/StoryCatalog';

const meta = {
  id: 'gallery',
  title: '갤러리',
  tags: ['!autodocs'],
} satisfies Meta;
export default meta;

export const Overview: StoryObj = {
  name: '한눈에 보기',
  render: (_, { globals }) => (
    <StoryCatalog
      theme={globals.theme === 'dark' ? 'dark' : 'light'}
      mainColor={globals.mainColor === 'red' ? 'red' : 'blue'}
    />
  ),
};

export const Icons: StoryObj = {
  name: '아이콘 모음',
  render: () => <IconCatalog />,
};

export const Colors: StoryObj = {
  name: '컬러',
  render: () => <ColorGuide />,
};
