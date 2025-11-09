import { Layout } from 'antd';
import { Routes, Route, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import AppLayout from './components/Layout/AppLayout';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import { OrganizationDataProvider } from './contexts/OrganizationDataContext';
import OrgData from './pages/OrgData';
import OrganizationChart from './pages/OrganizationChart';
import OrgDataGrid from './pages/OrgDataGrid';

const { Content, Sider } = Layout;

const StyledLayout = styled(Layout)`
  min-height: 100vh;
`;

const StyledSider = styled(Sider)`

`;

const StyledContent = styled(Content)`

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
                <Route path="/org-data" element={<OrgData />} />
                <Route path="/org-data-css" element={<OrgDataGrid />} />
                <Route path="/org-chart" element={<OrganizationChart />} />
                <Route path="*" element={<Navigate to="/org-chart" replace />} />
              </Routes>
            </StyledContent>
          </Layout>
        </StyledLayout>
      </OrganizationDataProvider>
    </AppLayout>
  );
}

export default App;
