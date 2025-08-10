import type { StorybookConfig } from '@storybook/react-vite';
// Tailwind Vite plugin will be dynamically imported inside viteFinal to handle ESM correctly
import path from 'path';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
    '@storybook/addon-onboarding',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(config) {
    // Ensure Tailwind v4 plugin runs in Storybook (dynamic import to support ESM-only package)
    const tw = await import('@tailwindcss/vite');
    config.plugins = [...(config.plugins || []), tw.default()];

    // Keep path alias parity with app Vite config
    config.resolve = {
      ...(config.resolve || {}),
      alias: {
        ...(config.resolve?.alias || {}),
        '@': path.resolve(__dirname, '../src'),
      },
    };

    return config;
  },
};
export default config;
