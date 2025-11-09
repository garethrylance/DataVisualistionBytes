# Development Guidelines Application

A modern React application with sidebar navigation, routing, and theme switching built with React, TypeScript, Vite, Ant Design, and styled-components. This application displays development guidelines and provides example components with light/dark mode support.

## Features

- **Sidebar Navigation**: Easy navigation between different sections
- **Routing**: React Router v6 for seamless page transitions
- **Theme Switching**: Light and dark mode with persistent preference
- **Guidelines Page**: Core project requirements and best practices
- **CSV Data Loader**: Interactive CSV file loading and display demo
- **Example Components**: Test2 page with placeholder content for future features
- **Responsive Layout**: Ant Design Layout with Header, Sidebar, and Content areas

## Technology Stack

- **Vite**: Fast build tool and development server
- **React + TypeScript**: Component-based UI with type safety
- **React Router v6**: Client-side routing
- **Ant Design**: Professional UI component library with theming support
- **styled-components**: CSS-in-JS styling solution

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for production

## Project Structure

```
.
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── AppLayout.tsx    # ConfigProvider wrapper for theming
│   │       ├── Header.tsx       # Header with theme toggle
│   │       └── Sidebar.tsx      # Navigation sidebar
│   ├── contexts/
│   │   └── ThemeContext.tsx     # Theme state management
│   ├── pages/
│   │   ├── Home.tsx             # Home page with guidelines
│   │   ├── Test1.tsx            # CSV Data Loader demo
│   │   └── Test2.tsx            # Example component for future features
│   ├── theme/
│   │   ├── antdTheme.ts         # Ant Design theme configuration
│   │   └── README.md            # Theme system documentation
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles
├── docs/
│   ├── IMPLEMENTATION_SUMMARY.md # Implementation details
│   └── THEME_SYSTEM.md          # Theme system documentation
├── index.html                   # HTML entry point
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
├── AGENTS.md                    # Development agents documentation
└── README.md                    # This file
```

## Development Guidelines

### Theme System

The application includes a comprehensive theming system with light and dark mode support:

- **Theme Toggle**: Located in the header (top-right corner)
- **Theme Persistence**: Your preference is saved to localStorage
- **Automatic Styling**: All Ant Design components automatically adapt to the theme
- **Theme Context**: Use `useTheme()` hook to access theme state in any component

**Quick Example:**
```tsx
import { useTheme } from '../contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return <div>Current theme: {theme}</div>;
}
```

**Detailed Documentation:**
- [Theme System Guide](docs/THEME_SYSTEM.md) - Comprehensive architecture and best practices
- [Theme Usage Reference](src/theme/README.md) - Practical usage examples

### Styled-Components

This project uses **styled-components** for CSS-in-JS styling. All styled components should support theming by using Ant Design's theme tokens via `theme.useToken()`.

**Quick Example:**
```tsx
import styled from 'styled-components';
import { theme } from 'antd';

const Container = styled.div`
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
  padding: 20px;
`;

const Title = styled.h1`
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
`;

function MyComponent() {
  return (
    <Container>
      <Title>Content</Title>
    </Container>
  );
}
```

See [AGENTS.md](AGENTS.md) for complete styling guidelines and best practices.

### Routing

The application uses React Router v6 for navigation:

- Routes are defined in [src/App.tsx](src/App.tsx)
- Sidebar navigation uses React Router's navigation hooks
- To add a new route:
  1. Create a component in `src/pages/`
  2. Import it in `App.tsx`
  3. Add a `<Route>` element
  4. Add a menu item in `Sidebar.tsx`

## Storybook

This project includes Storybook for component development and documentation:

**Running Storybook:**
```bash
npm run storybook
```

This will start the Storybook development server at `http://localhost:6006`.

**Features:**
- **Component Isolation**: Develop and test components in isolation
- **Theme Support**: Full light/dark mode support via theme toolbar
- **Interactive Controls**: Test component props in real-time
- **Auto-Generated Docs**: Component documentation from TypeScript types
- **Accessibility Testing**: Built-in a11y addon for accessibility checks
- **Vitest Integration**: Run component tests directly in Storybook

**Available Stories:**
- Layout/Header - Header component with theme toggle
- Layout/Sidebar - Navigation sidebar
- Components/LocationTeamSummary - Team summary component with various states

## Documentation

- [Implementation Summary](docs/IMPLEMENTATION_SUMMARY.md) - Detailed implementation notes and progress
- [Theme System](docs/THEME_SYSTEM.md) - Complete theming system documentation

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Ant Design Documentation](https://ant.design/)
- [Ant Design Theming](https://ant.design/docs/react/customize-theme)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [styled-components Documentation](https://styled-components.com/)
- [Storybook Documentation](https://storybook.js.org/)

## License

MIT
