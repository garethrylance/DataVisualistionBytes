import { Tabs, Table, Spin, Alert } from 'antd';
import styled from 'styled-components';
import { useCsvData } from '../hooks/useCsvData';

const { TabPane } = Tabs;

interface CsvRow {
  id: string;
  name: string;
  value: string;
  category: string;
}

const ContentContainer = styled.div`
  background: white;
  padding: 24px;
  border-radius: 8px;
  min-height: 280px;
`;

const Section = styled.div`
  margin-bottom: 24px;
`;

const SectionTitle = styled.h2`
  color: #1890ff;
  font-size: 18px;
  margin-bottom: 12px;
`;

const List = styled.ul`
  padding-left: 24px;
`;

const CodeBlock = styled.pre`
  background: #f5f5f5;
  padding: 16px;
  border-radius: 4px;
  overflow-x: auto;

  code {
    font-family: 'Courier New', monospace;
  }
`;

const Home = () => {
  const { data, isLoading, error } = useCsvData<CsvRow>('/data/sample.csv');

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Value', dataIndex: 'value', key: 'value' },
    { title: 'Category', dataIndex: 'category', key: 'category' },
  ];

  return (
    <ContentContainer>
      <Tabs defaultActiveKey="0">
        <TabPane tab="CSV Data Demo" key="0">
          <Section>
            <SectionTitle>TanStack Query CSV Loading</SectionTitle>
            <p>This demonstrates loading CSV data using TanStack Query and PapaParse.</p>

            {isLoading && (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <Spin size="large" tip="Loading CSV data..." />
              </div>
            )}

            {error && (
              <Alert
                message="Error Loading CSV"
                description={error.message}
                type="error"
                showIcon
              />
            )}

            {data && (
              <Table
                dataSource={data}
                columns={columns}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            )}
          </Section>
        </TabPane>

        <TabPane tab="Guidelines" key="1">
          <Section>
            <SectionTitle>Project Requirements</SectionTitle>
            <p>You must:</p>
            <List>
              <li>Keep the AGENTS.MD file up to date</li>
              <li>Keep markdown documentation in the main README.md file up to date</li>
              <li>Use the Antd design system</li>
              <li>Use styled-components for managing CSS styles</li>
            </List>
          </Section>
        </TabPane>

        <TabPane tab="Styling Guidelines" key="2">
          <Section>
            <SectionTitle>Styled-Components Usage</SectionTitle>
            <p>This project uses <strong>styled-components</strong> for managing CSS styles.</p>

            <SectionTitle>Best Practices</SectionTitle>
            <List>
              <li>Define styled components at the top of each component file, after imports</li>
              <li>Use TypeScript with styled-components for type safety</li>
              <li>Extend Ant Design components with styled-components using <code>styled(Component)</code></li>
              <li>Keep D3 SVG element styles in global CSS (<code>index.css</code>) since they're dynamically created</li>
              <li>Use template literals for styled-component definitions</li>
              <li>Leverage props for dynamic styling when needed</li>
            </List>

            <SectionTitle>Example Pattern</SectionTitle>
            <CodeBlock>
              <code>{`import styled from 'styled-components';
import { Button } from 'antd';

const StyledButton = styled(Button)\`
  background-color: #1890ff;
  border-radius: 8px;

  &:hover {
    background-color: #40a9ff;
  }
\`;

const Container = styled.div\`
  display: flex;
  flex-direction: column;
  padding: 20px;
\`;`}</code>
            </CodeBlock>
          </Section>
        </TabPane>

        <TabPane tab="Key Technologies" key="3">
          <Section>
            <SectionTitle>Technology Stack</SectionTitle>
            <List>
              <li><strong>Vite</strong>: Fast build tool and development server</li>
              <li><strong>React + TypeScript</strong>: Component-based UI with type safety</li>
              <li><strong>Ant Design</strong>: Professional UI component library</li>
              <li><strong>D3.js</strong>: Data-driven visualization library</li>
              <li><strong>styled-components</strong>: CSS-in-JS styling solution</li>
            </List>
          </Section>

          <Section>
            <SectionTitle>Component Architecture</SectionTitle>
            <List>
              <li><strong>App</strong>: Main container using Ant Design Layout with Header, Content, and Sider</li>
            </List>
          </Section>

          <Section>
            <SectionTitle>Data Management</SectionTitle>
            <p>The application uses a modern data loading approach.</p>
          </Section>
        </TabPane>

        <TabPane tab="Resources" key="4">
          <Section>
            <SectionTitle>Additional Resources</SectionTitle>
            <List>
              <li><a href="https://vitejs.dev/" target="_blank" rel="noopener noreferrer">Vite Documentation</a></li>
              <li><a href="https://ant.design/" target="_blank" rel="noopener noreferrer">Ant Design Documentation</a></li>
              <li><a href="https://d3js.org/" target="_blank" rel="noopener noreferrer">D3.js Documentation</a></li>
              <li><a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React Documentation</a></li>
              <li><a href="https://www.typescriptlang.org/" target="_blank" rel="noopener noreferrer">TypeScript Documentation</a></li>
            </List>
          </Section>
        </TabPane>
      </Tabs>
    </ContentContainer>
  );
};

export default Home;
