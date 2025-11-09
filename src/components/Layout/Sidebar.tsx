import { Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import {
  TableOutlined,
  ApartmentOutlined,
  AppstoreOutlined,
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
      key: '/org-chart',
      icon: <ApartmentOutlined />,
      label: 'Org Chart',
    },
    {
      key: '/org-data',
      icon: <TableOutlined />,
      label: 'Org Data',
    },
    {
      key: '/org-data-css',
      icon: <AppstoreOutlined />,
      label: 'Org Data Grid',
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
