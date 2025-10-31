# Theme System Documentation

This project uses a comprehensive theming system that supports light and dark modes with Ant Design and styled-components.

## Architecture

### 1. Theme Configuration (`antdTheme.ts`)
Defines the Ant Design theme tokens for both light and dark modes:
- **Color tokens**: Primary, success, warning, error, info colors
- **Typography tokens**: Font sizes, text colors
- **Component tokens**: Specific styling for Layout, Menu, and other Ant Design components

### 2. Theme Context (`ThemeContext.tsx`)
React Context that manages the global theme state:
- Provides `theme` (current mode: 'light' or 'dark')
- Provides `toggleTheme()` function to switch between modes
- Provides `setTheme(mode)` function to set a specific mode
- Persists theme preference to localStorage
- Updates document body class for global styling

### 3. AppLayout Component (`AppLayout.tsx`)
Wrapper component that applies Ant Design theming:
- Uses `ConfigProvider` to apply theme configuration
- Automatically selects the correct theme based on current mode
- Applies Ant Design's dark algorithm for dark mode

## Usage

### Using the Theme Context

```typescript
import { useTheme } from './contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();

  // Check current theme
  const isDark = theme === 'dark';

  // Toggle between light and dark
  const handleToggle = () => toggleTheme();

  // Set specific theme
  const handleSetLight = () => setTheme('light');
  const handleSetDark = () => setTheme('dark');

  return <div>Current theme: {theme}</div>;
}
```

### Styling with Theme

#### Ant Design Components
Ant Design components automatically respond to theme changes through `ConfigProvider`.

#### Styled Components with Theme
For styled-components that need to respond to theme, use Ant Design's theme tokens:

```typescript
import styled from 'styled-components';
import { theme } from 'antd';

const ThemedContainer = styled.div`
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
  padding: 24px;
  border-radius: 8px;
`;

const Title = styled.h1`
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
`;

function MyComponent() {
  return (
    <ThemedContainer>
      <Title>Content</Title>
    </ThemedContainer>
  );
}
```

#### Global CSS with Body Classes
The theme system adds a class to the document body ('light' or 'dark'):

```css
body.light {
  background-color: #f0f2f5;
  color: rgba(0, 0, 0, 0.87);
}

body.dark {
  background-color: #000000;
  color: rgba(255, 255, 255, 0.87);
}

body.light .my-element {
  /* Light mode styles */
}

body.dark .my-element {
  /* Dark mode styles */
}
```

## Customization

### Adding New Theme Tokens

Edit `src/theme/antdTheme.ts`:

```typescript
export const lightTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1890ff',
    // Add new tokens here
    colorLink: '#1890ff',
    fontSizeHeading1: 38,
  },
  components: {
    // Add component-specific tokens
    Button: {
      colorPrimary: '#1890ff',
      borderRadius: 8,
    },
  },
};
```

### Adding Custom Component Themes

```typescript
export const darkTheme: ThemeConfig = {
  // ... other config
  components: {
    Card: {
      colorBgContainer: '#1f1f1f',
      colorBorderSecondary: '#434343',
    },
    Button: {
      colorPrimary: '#177ddc',
      colorPrimaryHover: '#1890ff',
    },
  },
};
```

## Theme Toggle Component

The Header component includes a theme toggle switch:
- Located in the top-right corner
- Visual indicator (bulb icon)
- Shows current theme mode
- Smooth transition between modes

## Best Practices

1. **Always use the theme context** for theme-dependent logic
2. **Prefer Ant Design tokens** over hardcoded colors when possible
3. **Use body classes** for global theme-dependent styles
4. **Pass theme as props** to styled-components when needed
5. **Test both themes** when creating new components
6. **Use semantic color names** (e.g., colorPrimary) instead of specific colors

## Theme Persistence

The theme preference is automatically saved to localStorage:
- Key: `'theme'`
- Values: `'light'` or `'dark'`
- Automatically restored on page load

## Ant Design Color Palette

The theme system uses Ant Design's color palette:
- **Primary**: #1890ff (Blue)
- **Success**: #52c41a (Green)
- **Warning**: #faad14 (Gold)
- **Error**: #ff4d4f (Red)
- **Info**: #1890ff (Blue)

These colors are automatically adjusted in dark mode using Ant Design's dark algorithm.
