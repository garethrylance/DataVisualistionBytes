import { ConfigProvider, theme as antdTheme } from 'antd';
import { ReactNode } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../../theme/antdTheme';

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const { theme: themeMode } = useTheme();

  // Select theme configuration based on current mode
  const themeConfig = themeMode === 'dark' ? darkTheme : lightTheme;

  // Use Ant Design's dark algorithm for dark mode
  const algorithm = themeMode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm;

  return (
    <ConfigProvider
      theme={{
        ...themeConfig,
        algorithm,
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AppLayout;
