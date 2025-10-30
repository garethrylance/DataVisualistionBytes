import { Layout } from 'antd';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import AppLayout from './components/Layout/AppLayout';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import { OrganizationDataProvider } from './contexts/OrganizationDataContext';
import Home from './pages/Home';
import CsvDemo from './pages/Test1';
import Test2 from './pages/Test2';
import OrganizationChart from './pages/OrganizationChart';

const { Content, Sider } = Layout;

const StyledLayout = styled(Layout)`
  min-height: 100vh;
`;

const StyledSider = styled(Sider)`
  background: #fff;
`;

const StyledContent = styled(Content)`
  padding: 24px;
`;

function App() {
  return (
    <AppLayout>
      <OrganizationDataProvider>
        <StyledLayout>
          <Header />
          <Layout>
            <StyledSider width={200}>
              <Sidebar />
            </StyledSider>
            <StyledContent>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/test1" element={<CsvDemo />} />
                <Route path="/test2" element={<Test2 />} />
                <Route path="/org-chart" element={<OrganizationChart />} />
              </Routes>
            </StyledContent>
          </Layout>
        </StyledLayout>
      </OrganizationDataProvider>
    </AppLayout>
  );
}

export default App;
