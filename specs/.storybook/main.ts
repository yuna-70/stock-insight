import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  stories: [
    '../tokens/**/*.mdx',
    '../tokens/**/*.stories.@(ts|tsx)',
    '../screens/**/*.mdx',
    '../screens/**/*.stories.@(ts|tsx)',
    '../ui/**/*.mdx',
    '../ui/**/*.stories.@(ts|tsx)',
  ],
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Foundation',
        'UI',
        ['Primitives', 'Components', '*'],
        'Screens',
        ['*', ['Spec', 'Preview', '*']],
        '*',
      ],
    },
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()];
    return viteConfig;
  },
};

export default config;
