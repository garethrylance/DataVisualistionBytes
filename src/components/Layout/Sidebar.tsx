import { Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import {
  HomeOutlined,
  FileTextOutlined,
  TableOutlined,
  ApartmentOutlined,
} from '@ant-design/icons';

const StyledMenu = styled(Menu)`
  height: 100%;
  border-right: 0;
`;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Home',
    },
    {
      key: '/test1',
      icon: <TableOutlined />,
      label: 'CSV Demo',
    },
    {
      key: '/test2',
      icon: <FileTextOutlined />,
      label: 'Test2',
    },
    {
      key: '/org-chart',
      icon: <ApartmentOutlined />,
      label: 'Org Chart',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <StyledMenu
      mode="inline"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={handleMenuClick}
    />
  );
};

export default Sidebar;
