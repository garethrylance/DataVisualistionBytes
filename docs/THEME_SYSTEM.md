# Theme System Architecture

## Overview

This document explains how the theming system works in detail.

## Theme Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        main.tsx                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ <ThemeProvider>                                        │ │
│  │   - Manages theme state ('light' | 'dark')             │ │
│  │   - Saves to localStorage                              │ │
│  │   - Updates body.className                             │ │
│  │   ┌──────────────────────────────────────────────────┐ │ │
│  │   │ <BrowserRouter>                                  │ │ │
│  │   │   ┌────────────────────────────────────────────┐ │ │ │
│  │   │   │ <App>                                      │ │ │ │
│  │   │   │   ┌──────────────────────────────────────┐ │ │ │ │
│  │   │   │   │ <AppLayout>                          │ │ │ │ │
│  │   │   │   │  - Reads theme from ThemeContext     │ │ │ │ │
│  │   │   │   │  - Applies ConfigProvider            │ │ │ │ │
│  │   │   │   │  - Selects light/dark theme config   │ │ │ │ │
│  │   │   │   │  - Uses Ant Design algorithm         │ │ │ │ │
│  │   │   │   │   ┌────────────────────────────────┐ │ │ │ │ │
│  │   │   │   │   │ Layout Components              │ │ │ │ │ │
│  │   │   │   │   │  - Header (with toggle)        │ │ │ │ │ │
│  │   │   │   │   │  - Sidebar                     │ │ │ │ │ │
│  │   │   │   │   │  - Content (routed pages)      │ │ │ │ │ │
│  │   │   │   │   └────────────────────────────────┘ │ │ │ │ │
│  │   │   │   └──────────────────────────────────────┘ │ │ │ │
│  │   │   └────────────────────────────────────────────┘ │ │ │
│  │   └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Component Interaction Flow

### 1. Initial Load

```
1. main.tsx renders <ThemeProvider>
   └─> Checks localStorage for saved theme
   └─> Sets initial theme state (default: 'light')
   └─> Sets body.className = 'light' or 'dark'

2. App.tsx renders <AppLayout>
   └─> useTheme() hook reads current theme
   └─> Selects appropriate theme config
   └─> Applies ConfigProvider with theme

3. All components render with theme applied
```

### 2. Theme Toggle Flow

```
User clicks theme toggle in Header
    │
    ├─> Header.tsx calls toggleTheme()
    │
    ├─> ThemeContext updates state
    │       └─> 'light' → 'dark' (or vice versa)
    │
    ├─> ThemeContext saves to localStorage
    │       └─> localStorage.setItem('theme', newTheme)
    │
    ├─> ThemeContext updates body.className
    │       └─> document.body.className = newTheme
    │
    ├─> AppLayout re-renders
    │       └─> Applies new theme config to ConfigProvider
    │
    └─> All child components re-render with new theme
            └─> Ant Design components use new theme
            └─> Styled-components receive new props
            └─> CSS updates via body class
```

## Theme Data Structure

### ThemeContext State

```typescript
interface ThemeContextType {
  theme: 'light' | 'dark';        // Current theme mode
  toggleTheme: () => void;         // Switch between modes
  setTheme: (theme: ThemeMode) => void;  // Set specific mode
}
```

### Ant Design Theme Config

```typescript
interface ThemeConfig {
  token: {
    // Global tokens
    colorPrimary: string;
    colorTextBase: string;
    colorBgBase: string;
    // ... more tokens
  };
  components: {
    // Component-specific tokens
    Layout: { ... };
    Menu: { ... };
    // ... more components
  };
  algorithm?: 'defaultAlgorithm' | 'darkAlgorithm';
}
```

## Theme Application Methods

### Method 1: Ant Design ConfigProvider (Automatic)

All Ant Design components automatically receive theme:

```tsx
<ConfigProvider theme={themeConfig}>
  <Button>I'm automatically themed!</Button>
  <Card>Me too!</Card>
</ConfigProvider>
```

### Method 2: Styled-Components with Theme Tokens

Use Ant Design's theme tokens in styled-components:

```tsx
import { theme } from 'antd';

const ThemedDiv = styled.div`
  background: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
`;

function MyComponent() {
  return <ThemedDiv>Content</ThemedDiv>;
}
```

### Method 3: Global CSS with Body Classes

Use body classes in CSS:

```css
/* Light mode styles */
body.light .my-element {
  background: #ffffff;
  color: #000000;
}

/* Dark mode styles */
body.dark .my-element {
  background: #1f1f1f;
  color: #ffffff;
}
```

### Method 4: Conditional Rendering

Use theme state directly:

```tsx
function MyComponent() {
  const { theme } = useTheme();

  return (
    <div>
      {theme === 'dark' ? (
        <DarkModeIcon />
      ) : (
        <LightModeIcon />
      )}
    </div>
  );
}
```

## Persistence Mechanism

```typescript
// ThemeContext.tsx

// On mount: Read from localStorage
const [theme, setThemeState] = useState<ThemeMode>(() => {
  const savedTheme = localStorage.getItem('theme') as ThemeMode;
  return savedTheme || 'light';
});

// On theme change: Save to localStorage
useEffect(() => {
  localStorage.setItem('theme', theme);
  document.body.className = theme;
}, [theme]);
```

## Color Palette

### Light Theme Colors

```
Primary:    #1890ff  (Ant Design Blue)
Success:    #52c41a  (Green)
Warning:    #faad14  (Gold)
Error:      #ff4d4f  (Red)
Text:       #000000  (Black)
Background: #ffffff  (White)
Body:       #f0f2f5  (Light Gray)
```

### Dark Theme Colors

```
Primary:    #1890ff  (Ant Design Blue - same)
Success:    #52c41a  (Green - same)
Warning:    #faad14  (Gold - same)
Error:      #ff4d4f  (Red - same)
Text:       #ffffff  (White)
Background: #1f1f1f  (Dark Gray)
Body:       #000000  (Black)
```

## Best Practices

### ✅ DO:

1. **Use the theme context** for any theme-dependent logic
   ```tsx
   const { theme } = useTheme();
   ```

2. **Use Ant Design tokens** for styled-components
   ```tsx
   import { theme } from 'antd';

   const Box = styled.div`
     color: ${() => {
       const { token } = theme.useToken();
       return token.colorText;
     }};
   `;
   ```

3. **Test both themes** when creating components

4. **Leverage ConfigProvider** for Ant Design components

### ❌ DON'T:

1. **Don't hardcode colors** without theme support
   ```tsx
   // Bad
   const Box = styled.div`
     background: #ffffff;
     color: #000000;
   `;

   // Good
   const Box = styled.div`
     background: ${() => {
       const { token } = theme.useToken();
       return token.colorBgContainer;
     }};
     color: ${() => {
       const { token } = theme.useToken();
       return token.colorText;
     }};
   `;
   ```

2. **Don't bypass the theme context**
   ```tsx
   // Bad
   localStorage.getItem('theme')

   // Good
   const { theme } = useTheme();
   ```

3. **Don't mix theme methods** (choose one per component)

## Customization Guide

### Adding New Theme Tokens

1. Edit `src/theme/antdTheme.ts`
2. Add token to both `lightTheme` and `darkTheme`
3. TypeScript will ensure consistency

```typescript
export const lightTheme: ThemeConfig = {
  token: {
    // Existing tokens...
    colorLink: '#1890ff',  // New token
  },
};

export const darkTheme: ThemeConfig = {
  token: {
    // Existing tokens...
    colorLink: '#40a9ff',  // Different for dark mode
  },
};
```

### Adding Component-Specific Themes

```typescript
export const darkTheme: ThemeConfig = {
  components: {
    Button: {
      colorPrimary: '#177ddc',
      colorPrimaryHover: '#1890ff',
      borderRadius: 8,
    },
    Card: {
      colorBgContainer: '#1f1f1f',
      colorBorderSecondary: '#434343',
    },
  },
};
```

### Creating Theme Variants

You can extend the system to support more than 2 themes:

```typescript
// Future enhancement
type ThemeMode = 'light' | 'dark' | 'high-contrast' | 'blue';

const highContrastTheme: ThemeConfig = { ... };
const blueTheme: ThemeConfig = { ... };
```

## Performance Considerations

1. **Context Re-renders**: Only components using `useTheme()` re-render
2. **CSS Transitions**: Smooth 0.3s ease transitions
3. **localStorage**: Synchronous but fast operation
4. **ConfigProvider**: Efficient theme application

## Debugging Tips

### Check Current Theme
```tsx
// In any component
const { theme } = useTheme();
console.log('Current theme:', theme);
```

### Verify localStorage
```javascript
// In browser console
localStorage.getItem('theme')
```

### Inspect Body Class
```javascript
// In browser console
document.body.className
```

### View Applied Theme Config
```tsx
// In AppLayout.tsx
console.log('Theme config:', themeConfig);
```
