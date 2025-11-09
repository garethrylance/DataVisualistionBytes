# Agent Development Guidelines

This file contains guidelines and requirements for AI agents working on this project.
Your name is Javis

## Table of Contents
- [Core Requirements](#core-requirements)
- [Technology Stack](#technology-stack)
- [Styling Guidelines](#styling-guidelines)
- [Component Architecture](#component-architecture)
- [Storybook Guidelines](#storybook-guidelines)
- [Data Management](#data-management)
- [Documentation Standards](#documentation-standards)
- [Git Commit Guidelines](#git-commit-guidelines)
- [Additional Resources](#additional-resources)

## Core Requirements

When working on this project, you must:
- Keep this AGENTS.md file up to date
- Keep markdown documentation in the main README.md file up to date
- Use the Ant Design (antd) design system for UI components
- Use styled-components for managing CSS styles
- Follow TypeScript best practices and maintain type safety
- Check for lint errors after changes
- Commit all changes to git with clear, descriptive commit messages at the end of any task


## Technology Stack

### Key Technologies
- **Vite**: Fast build tool and development server
- **React + TypeScript**: Component-based UI with type safety
- **React Router v6**: Client-side routing for navigation
- **Ant Design**: Professional UI component library with theming support
- **D3.js**: Data-driven visualization library
- **styled-components**: CSS-in-JS styling solution
- **Storybook**: Component development and documentation tool

### Development Scripts
- `npm run dev` - Start development server on default port (5173)
- `npm run review` - Start development server on port 5174 (for user review only, not for agent use)
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint checks
- `npm run storybook` - Start Storybook development server on port 6006
- `npm run build-storybook` - Build Storybook for production

### Component Architecture
- **App**: Main application component with routing configuration
- **AppLayout**: ConfigProvider wrapper for Ant Design theming
- **Header**: Top bar with theme toggle switch
- **Sidebar**: Navigation menu with React Router integration
- **Content**: Routed page components (Home, Test1, Test2)

## Styling Guidelines

### Ant Design Components First
**Prefer Ant Design's built-in components over custom styled components:**
- Use `Typography.Title`, `Typography.Text`, and `Typography.Paragraph` instead of styled `h1`, `p`, or `span` elements
- Use `Space`, `Flex`, and `Grid` for layout instead of custom styled divs
- Use `Button`, `Input`, `Card`, etc. from Ant Design's component library
- Only use styled-components when you need to extend or customize Ant Design components

**Typography Components:**
```tsx
import { Typography, Space } from 'antd';

const { Title, Text, Paragraph } = Typography;

function MyComponent() {
  return (
    <Space direction="vertical" size="large">
      <Title level={2}>Page Title</Title>
      <Paragraph>
        This is a paragraph using Ant Design's Typography component.
      </Paragraph>
      <Text type="secondary">Secondary text</Text>
    </Space>
  );
}
```

### Styled-Components Usage
This project uses **styled-components** for managing CSS styles when Ant Design components need customization.

**Best Practices:**
- **Prefer Ant Design components** over creating custom styled components
- Define styled components at the top of each component file, after imports
- Use TypeScript with styled-components for type safety
- Extend Ant Design components with styled-components using `styled(Component)`
- Keep D3 SVG element styles in global CSS (`index.css`) since they're dynamically created
- Use template literals for styled-component definitions
- **Use Ant Design's theme tokens** for dynamic styling instead of passing props
- Access theme tokens via `theme.useToken()` from the `antd` package
- Minimize inline styles - only use when necessary (e.g., white text on dark backgrounds)

**Example Pattern:**
```tsx
import styled from 'styled-components';
import { Button, theme } from 'antd';

const StyledButton = styled(Button)`
  background-color: #1890ff;
  border-radius: 8px;

  &:hover {
    background-color: #40a9ff;
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};
`;

const Title = styled.h1`
  color: ${() => {
    const { token } = theme.useToken();
    return token.colorText;
  }};
  margin-bottom: 16px;
`;

function MyComponent() {
  return (
    <Container>
      <Title>My Title</Title>
      <StyledButton>Click me</StyledButton>
    </Container>
  );
}
```

### Theme Support
- All components should support both light and dark modes
- Use the `useTheme()` hook from `ThemeContext` to access current theme
- Leverage Ant Design's ConfigProvider for automatic theming
- See [docs/THEME_SYSTEM.md](docs/THEME_SYSTEM.md) for detailed theming documentation

## Component Architecture

### Layout Structure
```
App.tsx (routing and layout)
├── AppLayout (theme provider)
├── Header (with theme toggle)
├── Layout
│   ├── Sidebar (navigation)
│   └── Content (routed pages)
│       ├── Home (development guidelines)
│       ├── Test1 (CSV demo component)
│       └── Test2 (example component)
```

### Routing
- Routes are defined in `src/App.tsx`
- Navigation uses React Router v6
- Sidebar menu items automatically highlight active routes

## Storybook Guidelines

### Creating Component Stories

When creating stories for components, follow these best practices:

**Import Pattern:**
```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import MyComponent from './MyComponent';
```

**Story File Structure:**
- Place story files next to their components (e.g., `Header.tsx` → `Header.stories.tsx`)
- Use the `.stories.tsx` extension
- Export a default meta object and individual story objects

**Theme Support:**
- Stories automatically support light/dark mode via the theme toolbar
- The preview configuration wraps all stories with ConfigProvider
- Use the theme toolbar in Storybook to test both modes

**Decorators:**
- Use decorators when components need special context (e.g., Router, custom providers)
- The global ConfigProvider decorator is already configured

**Example Story:**
```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrowserRouter } from 'react-router-dom';
import MyComponent from './MyComponent';

const meta = {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Example',
  },
};

export const WithDescription: Story = {
  args: {
    title: 'Another Example',
  },
  parameters: {
    docs: {
      description: {
        story: 'This story demonstrates a specific use case.',
      },
    },
  },
};
```

### Running Storybook

- Start Storybook: `npm run storybook`
- Build Storybook: `npm run build-storybook`
- Storybook runs on port 6006 by default

## Data Management

The application uses modern React patterns for data management:

### State Management
- **Local State**: React `useState` for component-level state
- **Context API**: `ThemeContext` for global theme state
- **Props**: For parent-child component communication

### CSV Data Loading
- CSV files can be loaded and parsed for data visualization
- D3.js is used for data-driven visualizations
- See the Test1 component for CSV demo implementation

### Data Flow
1. User selects/loads CSV file
2. Data is parsed and validated
3. State is updated with parsed data
4. Components re-render with new data
5. D3.js visualizations update accordingly

## Documentation Standards

### Documentation Structure
- **README.md**: Main project documentation with getting started guide
- **AGENTS.md**: This file - guidelines for AI agents
- **docs/**: Detailed documentation
  - `IMPLEMENTATION_SUMMARY.md`: Implementation details and features
  - `THEME_SYSTEM.md`: Comprehensive theme system documentation
- **src/theme/README.md**: Practical theme usage reference

### Keeping Documentation in Sync
When making changes:
1. Update relevant code files
2. Update AGENTS.md if guidelines change
3. Update README.md if user-facing features change
4. Update docs/ files for detailed implementation changes
5. Ensure all documentation is consistent and cross-referenced

## Git Commit Guidelines

### Commit Message Format
```
<type>: <description>

[optional body]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat: Add CSV file upload to Test1 component

fix: Resolve theme toggle not persisting on refresh

docs: Update AGENTS.md with data management section
```

### When to Commit
- Commit after completing a logical unit of work
- Ensure code builds and runs before committing
- Test both light and dark themes before committing UI changes
- Run `npm run lint` before committing

## Additional Resources

### Official Documentation
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Ant Design Documentation](https://ant.design/)
- [Ant Design Theming](https://ant.design/docs/react/customize-theme)
- [D3.js Documentation](https://d3js.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [styled-components Documentation](https://styled-components.com/)
- [Storybook Documentation](https://storybook.js.org/)

### Project-Specific Documentation
- [Implementation Summary](docs/IMPLEMENTATION_SUMMARY.md)
- [Theme System Guide](docs/THEME_SYSTEM.md)
- [Theme Usage Reference](src/theme/README.md)

