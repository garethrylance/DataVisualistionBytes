import { Layout, Switch, Typography, Space } from 'antd';
import { BulbOutlined, BulbFilled } from '@ant-design/icons';
import styled from 'styled-components';
import { useTheme } from '../../contexts/ThemeContext';

const { Header: AntHeader } = Layout;
const { Title: AntTitle, Text } = Typography;

const StyledHeader = styled(AntHeader)`
  display: flex;
  align-items: center;
  justify-content: space-between;

`;

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <StyledHeader>
      <AntTitle level={3} >
        Development Guidelines
      </AntTitle>
      <Space size="middle">

        <Switch
          checked={isDark}
          onChange={toggleTheme}
          checkedChildren={<BulbFilled />}
          unCheckedChildren={<BulbOutlined />}
        />
        <Text >{isDark ? 'Dark' : 'Light'}</Text>
      </Space>
    </StyledHeader>
  );
};

export default Header;
