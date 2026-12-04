import '../src/index.css';
import './preview.css';

import type { Preview } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import FitToWidth from './FitToWidth';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '원본 컴포넌트 테마',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: '라이트' },
          { value: 'dark', title: '다크' },
        ],
      },
    },
    mainColor: {
      description: '메인 컬러 (src/assets/theme)',
      toolbar: {
        title: '메인 컬러',
        icon: 'circle',
        items: [
          { value: 'blue', title: 'Blue', right: '#1F82E6' },
          { value: 'red', title: 'Red', right: '#DE0012' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', mainColor: 'blue' },
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { canvas: { sourceState: 'shown' } },
    options: { storySort: { order: ['갤러리', '예제', 'common', ['버튼·조작', '입력·선택', '탐색·필터', '목록·테이블', '상태·정보', '팝업·알림', '파일·첨부', '지도·마커'], 'layout', '차트'] } },
  },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.theme;
      document.documentElement.dataset.color = context.globals.mainColor ?? 'blue';
      /* 넓은 화면(designWidth)은 Docs에서 잘리지 않도록 공간에 맞춰 축소해 보여줍니다. */
      const { designWidth, designHeight } = context.parameters;
      const fit = context.viewMode === 'docs' && typeof designWidth === 'number';
      const content = (
        <div style={{ position: 'relative', padding: context.parameters.fullBleed ? 0 : 20, minHeight: fit ? designHeight : '100vh', background: 'var(--color-white)' }}>
          <Story />
        </div>
      );
      return (
        <QueryClientProvider client={queryClient}>
          {fit ? (
            <FitToWidth width={designWidth} height={designHeight}>
              {content}
            </FitToWidth>
          ) : (
            content
          )}
        </QueryClientProvider>
      );
    },
  ],
};

export default preview;
