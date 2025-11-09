import type { Preview } from '@storybook/react-vite';
import { withThemeByClassName } from '@storybook/addon-themes';
import React from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import { ThemeProvider } from '../src/contexts/ThemeContext';
import { lightTheme, darkTheme } from '../src/theme/antdTheme';
import '../src/index.css';

// Decorator to wrap stories with theme providers
const withThemeProvider = (Story: any, context: any) => {
  const themeMode = context.globals.theme || 'light';
  const themeConfig = themeMode === 'dark' ? darkTheme : lightTheme;
  const algorithm = themeMode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm;

  return React.createElement(
    ConfigProvider,
    {
      theme: {
        ...themeConfig,
        algorithm,
      },
    },
    React.createElement(Story)
  );
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
    backgrounds: {
      disable: true, // Disable default backgrounds since we're using Ant Design themes
    },
  },
  decorators: [
    withThemeProvider,
    withThemeByClassName({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
    }),
  ],
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        showName: true,
        dynamicTitle: true,
      },
    },
  },
};

export default preview;