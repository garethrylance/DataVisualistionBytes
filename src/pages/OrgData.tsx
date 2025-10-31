import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, Button, Upload, Space, Typography } from 'antd';
import { UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { useOrganizationData } from '../contexts/OrganizationDataContext';
import OrgDataTable from '../components/OrgDataTable';

const { Text } = Typography;

const Container = styled.div`
  padding: 24px;
`;

const StyledCard = styled(Card)`
  margin-bottom: 16px;
`;

const ControlsCard = styled(Card)`
  margin-bottom: 24px;
`;

const OrgData = () => {
  const { data, setDataFromCSV, getCSV } = useOrganizationData();
  const [loading, setLoading] = useState(false);

  // Load default CSV data on mount
  useEffect(() => {
    const loadDefaultData = async () => {
      // Only load if no data is already present
      if (data.length === 0) {
        setLoading(true);
        try {
          const response = await fetch('/data/organization-data.csv');
          if (response.ok) {
            const csvText = await response.text();
            setDataFromCSV(csvText);
          }
        } catch (error) {
          console.error('Failed to load default CSV data:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadDefaultData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array means this runs once on mount

  const uploadProps: UploadProps = {
    accept: '.csv',
    beforeUpload: (file) => {
      setLoading(true);
      const reader = new FileReader();

      reader.onload = (e) => {
        const text = e.target?.result as string;

        // Parse and validate CSV using context's setDataFromCSV
        const success = setDataFromCSV(text);

        if (success) {
          // Success message is shown by the context
        }

        setLoading(false);
      };

      reader.onerror = () => {
        setLoading(false);
      };

      reader.readAsText(file);
      return false; // Prevent automatic upload
    },
    showUploadList: false,
  };

  const handleDownloadCSV = () => {
    const csvContent = getCSV();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'organization-data.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Container>
      <ControlsCard>
        <Space>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />} loading={loading}>
              Upload CSV File
            </Button>
          </Upload>
          <Button icon={<DownloadOutlined />} onClick={handleDownloadCSV}>
            Download CSV
          </Button>
          <Text type="secondary">
            Expected format: Location, Team, RoleLabel, Status
          </Text>
        </Space>
      </ControlsCard>

      {data.length > 0 && (
        <StyledCard title={`Organization Data (${data.length} rows)`}>
          <OrgDataTable
            dataSource={data}
            loading={loading}
            defaultPageSize={30}
          />
        </StyledCard>
      )}
    </Container>
  );
};

export default OrgData;
