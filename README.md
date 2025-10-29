# Tab Interface - Development Guidelines

A simple tab interface built with React, TypeScript, Vite, Ant Design, and styled-components. This application displays development guidelines and best practices in an organized tabbed layout.

## Features

- **Guidelines Tab**: Core project requirements and must-follow rules
- **Styling Guidelines Tab**: Best practices for using styled-components
- **Key Technologies Tab**: Overview of the technology stack and architecture
- **Resources Tab**: Links to documentation for all major technologies

## Technology Stack

- **Vite**: Fast build tool and development server
- **React + TypeScript**: Component-based UI with type safety
- **Ant Design**: Professional UI component library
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

## Project Structure

```
.
├── src/
│   ├── App.tsx          # Main application component with tab interface
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML entry point
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies and scripts
├── AGENTS.md           # Source content for the tab interface
└── README.md           # This file
```

## Development Guidelines

### Styled-Components Usage

This project uses **styled-components** for managing CSS styles:

- Define styled components at the top of each component file, after imports
- Use TypeScript with styled-components for type safety
- Extend Ant Design components with styled-components using `styled(Component)`
- Use template literals for styled-component definitions
- Leverage props for dynamic styling when needed

### Example Pattern

```tsx
import styled from 'styled-components';
import { Button } from 'antd';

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
`;
```

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [Ant Design Documentation](https://ant.design/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [styled-components Documentation](https://styled-components.com/)

## License

MIT
