import { createElement, useEffect } from 'react';
import type { Preview } from '@storybook/react-vite';
import '../tokens/tokens.css';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '컴포넌트 및 화면 테마 전환 (Light / Dark)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
      const isDocs = context.viewMode === 'docs';

      useEffect(() => {
        const root = document.documentElement;
        if (isDocs) {
          root.setAttribute('data-theme', 'light');
          root.classList.remove('dark');
        } else {
          root.setAttribute('data-theme', theme);
          root.classList.toggle('dark', theme === 'dark');
        }
      }, [theme, isDocs]);

      return createElement(
        'div',
        {
          'data-theme': theme,
          className: theme === 'dark' ? 'dark' : 'light',
        },
        createElement(Story),
      );
    },
  ],
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Foundation',
          'UI',
          ['Primitives', 'Components', '*'],
          'Screens',
          [
            'S-01 홈',
            ['Spec', 'Preview', '*'],
            'S-02 종목 공시 목록',
            ['Spec', 'Preview', '*'],
            'S-03 공시 상세',
            ['Spec', 'Preview', '*'],
            '*',
          ],
          '*',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
};

export default preview;
