you must 
 - Keep the AGENTS.MD file up to date
 - Keep markdown documentation in the main README.md file up to date
 - Use the Antd design system.
 - Use styled-components for managing CSS styles.
 - Commit all changes to git on completing a task with a description of what you did

## Styling Guidelines

### Styled-Components Usage
This project uses **styled-components** for managing CSS styles:

**Best Practices:**
- Define styled components at the top of each component file, after imports
- Use TypeScript with styled-components for type safety
- Extend Ant Design components with styled-components using `styled(Component)`
- Keep D3 SVG element styles in global CSS (`index.css`) since they're dynamically created
- Use template literals for styled-component definitions
- Leverage props for dynamic styling when needed

**Example Pattern:**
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


## Features


## Development Notes

### Current Implementation Status


### Key Technologies
- **Vite**: Fast build tool and development server
- **React + TypeScript**: Component-based UI with type safety
- **Ant Design**: Professional UI component library
- **D3.js**: Data-driven visualization library
- **styled-components**: CSS-in-JS styling solution

### Component Architecture
- **App**: Main container using Ant Design Layout with Header, Content, and Sider

### Data Management
The application now uses a modern data loading approach:




## Additional Resources
- [Vite Documentation](https://vitejs.dev/)
- [Ant Design Documentation](https://ant.design/)
- [D3.js Documentation](https://d3js.org/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

