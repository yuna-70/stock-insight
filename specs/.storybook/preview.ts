import type { Preview } from '@storybook/react-vite';
import '../tokens/tokens.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Foundation',
          'Primitives',
          'Components',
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
