import { Layout, Switch } from 'antd';
import { BulbOutlined, BulbFilled } from '@ant-design/icons';
import styled from 'styled-components';
import { useTheme } from '../../contexts/ThemeContext';

const { Header: AntHeader } = Layout;

const StyledHeader = styled(AntHeader)`
  background-color: #001529;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
`;

const Title = styled.h1`
  color: white;
  margin: 0;
  font-size: 20px;
`;

const ThemeToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ThemeLabel = styled.span`
  color: white;
  font-size: 14px;
`;

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <StyledHeader>
      <Title>Development Guidelines</Title>
      <ThemeToggleContainer>
        <BulbOutlined style={{ color: 'white', fontSize: '18px' }} />
        <Switch
          checked={isDark}
          onChange={toggleTheme}
          checkedChildren={<BulbFilled />}
          unCheckedChildren={<BulbOutlined />}
        />
        <ThemeLabel>{isDark ? 'Dark' : 'Light'}</ThemeLabel>
      </ThemeToggleContainer>
    </StyledHeader>
  );
};

export default Header;
