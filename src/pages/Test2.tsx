import styled from 'styled-components';
import { Card } from 'antd';
import { useTheme } from '../contexts/ThemeContext';

const Container = styled.div`
  padding: 24px;
`;

const StyledCard = styled(Card)`
  margin-bottom: 16px;
`;

const Title = styled.h1<{ $isDark: boolean }>`
  color: ${props => props.$isDark ? '#ffffff' : '#001529'};
  margin-bottom: 16px;
`;

const Paragraph = styled.p<{ $isDark: boolean }>`
  font-size: 16px;
  line-height: 1.6;
  color: ${props => props.$isDark ? 'rgba(255, 255, 255, 0.85)' : '#595959'};
`;

const Test2 = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Container>
      <Title $isDark={isDark}>Test2 Component</Title>
      <StyledCard>
        <Paragraph $isDark={isDark}>
          This is a placeholder text for the Test2 component. This page demonstrates
          another example component following the same styling patterns as Test1.
        </Paragraph>
        <Paragraph $isDark={isDark}>
          You can customize this content and add your own functionality as required
          for your application.
        </Paragraph>
      </StyledCard>
    </Container>
  );
};

export default Test2;
