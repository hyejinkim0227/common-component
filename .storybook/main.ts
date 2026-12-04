import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/stories/*.stories.tsx'],
  staticDirs: ['../public'],
  addons: ['@storybook/addon-essentials'],
  framework: '@storybook/react-vite',
  viteFinal: (config) =>
    mergeConfig(config, {
      resolve: {
        alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) },
      },
    }),
};

export default config;
