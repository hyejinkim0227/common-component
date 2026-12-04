import { addons } from '@storybook/manager-api';
import { STORY_RENDERED } from 'storybook/internal/core-events';
import { create } from '@storybook/theming/create';

addons.setConfig({
  showNotifications: false,
  theme: create({ base: 'light', brandTitle: 'Common Components', brandTarget: '_self' }),
});

addons.register('common-component/catalog', (api) => {
  addons.getChannel().on(STORY_RENDERED, (id: string) => {
    if ((id === 'gallery--overview' || id === 'gallery--icons') && api.getCurrentStoryData()?.id === id) {
      api.togglePanel(false);
    }
  });
});
