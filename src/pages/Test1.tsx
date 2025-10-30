import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, Table, Button, Upload, message, Space } from 'antd';
import { UploadOutlined, FileTextOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import Papa from 'papaparse';
import { useTheme } from '../contexts/ThemeContext';
import { useOrganizationData } from '../contexts/OrganizationDataContext';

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

const ControlsCard = styled(Card)`
  margin-bottom: 24px;
`;

interface CsvRow {
  [key: string]: string | number;
}

interface TableColumn {
  title: string;
  dataIndex: string;
  key: string;
}

const Test1 = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { csvData: contextCsvData, setCsvData: setContextCsvData } = useOrganizationData();
  const [csvData, setCsvData] = useState<CsvRow[]>([]);
  const [columns, setColumns] = useState<TableColumn[]>([]);
  const [loading, setLoading] = useState(false);

  // Load default CSV from context on mount
  useEffect(() => {
    if (contextCsvData) {
      parseCsvText(contextCsvData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parseCsvText = (text: string) => {
    Papa.parse(text, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          const data = results.data as CsvRow[];
          setCsvData(data);

          // Generate columns from the first row
          const keys = Object.keys(data[0]);
          const cols = keys.map((key) => ({
            title: key.charAt(0).toUpperCase() + key.slice(1),
            dataIndex: key,
            key: key,
          }));
          setColumns(cols);
        }
      },
      error: (error: Error) => {
        message.error(`Error parsing CSV: ${error.message}`);
      },
    });
  };

  const loadSampleCsv = async () => {
    setLoading(true);
    try {
      const response = await fetch('/data/sample.csv');
      const text = await response.text();

      // Save to context
      setContextCsvData(text);

      // Parse and display
      parseCsvText(text);
      message.success('Loaded sample.csv');
      setLoading(false);
    } catch (error) {
      message.error('Error loading CSV file');
      setLoading(false);
    }
  };

  const uploadProps: UploadProps = {
    accept: '.csv',
    beforeUpload: (file) => {
      setLoading(true);
      const reader = new FileReader();

      reader.onload = (e) => {
        const text = e.target?.result as string;

        // Save to context
        setContextCsvData(text);

        // Parse and display
        parseCsvText(text);
        message.success(`Loaded ${file.name}`);
        setLoading(false);
      };

      reader.onerror = () => {
        message.error('Error reading file');
        setLoading(false);
      };

      reader.readAsText(file);
      return false; // Prevent automatic upload
    },
    showUploadList: false,
  };

  return (
    <Container>
      <Title $isDark={isDark}>CSV Data Loader Demo</Title>

      <ControlsCard>
        <Paragraph $isDark={isDark}>
          Load CSV data from a sample file or upload your own CSV file to see it displayed in a table.
        </Paragraph>
        <Space>
          <Button
            type="primary"
            icon={<FileTextOutlined />}
            onClick={loadSampleCsv}
            loading={loading}
          >
            Load Sample CSV
          </Button>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />} loading={loading}>
              Upload CSV File
            </Button>
          </Upload>
        </Space>
      </ControlsCard>

      {csvData.length > 0 && (
        <StyledCard title={`Data (${csvData.length} rows)`}>
          <Table
            dataSource={csvData}
            columns={columns}
            rowKey={(record, index) => index?.toString() || '0'}
            pagination={{ pageSize: 10 }}
            scroll={{ x: true }}
            loading={loading}
          />
        </StyledCard>
      )}
    </Container>
  );
};

export default Test1;
