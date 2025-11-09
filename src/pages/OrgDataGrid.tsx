import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { Card, Typography, theme, Button, Space } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useOrganizationData } from '../contexts/OrganizationDataContext';
import LocationTeamSummary from '../components/LocationTeamSummary';
import OrgSummaryGrid from '../components/OrgSummaryGrid';
import { OrgDataRow } from '../core/types';

const { Title, Text } = Typography;

const Container = styled.div`
  padding: 24px;
`;

const SummaryCard = styled(Card)`
  margin-top: 24px;
  .ant-card-head {
    background-color: ${() => {
      const { token } = theme.useToken();
      return token.colorPrimaryBg;
    }};
  }
`;

const OrgDataGrid = () => {
  const { data } = useOrganizationData();
  const [selectedCell, setSelectedCell] = useState<{
    location: string;
    team: string;
    data: OrgDataRow[];
  } | null>(null);

  // Extract unique locations and teams, and organize data
  const { locations, teams, gridData } = useMemo(() => {
    const locationSet = new Set<string>();
    const teamSet = new Set<string>();

    data.forEach(row => {
      locationSet.add(row.Location);
      teamSet.add(row.Team);
    });

    const locations = Array.from(locationSet).sort();
    const teams = Array.from(teamSet).sort();

    // Create a map: location -> team -> roles
    const gridMap = new Map<string, Map<string, typeof data>>();

    data.forEach(row => {
      if (!gridMap.has(row.Location)) {
        gridMap.set(row.Location, new Map());
      }
      const locationMap = gridMap.get(row.Location)!;
      if (!locationMap.has(row.Team)) {
        locationMap.set(row.Team, []);
      }
      locationMap.get(row.Team)!.push(row);
    });

    return { locations, teams, gridData: gridMap };
  }, [data]);

  const handleCellClick = (location: string, team: string, cellData: OrgDataRow[]) => {
    if (cellData.length > 0) {
      setSelectedCell({ location, team, data: cellData });
    }
  };

  const handleCloseSummary = () => {
    setSelectedCell(null);
  };

  return (
    <Container>
      <Title level={2}>Organization Grid - Locations × Teams</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        Rows represent locations, columns represent teams
      </Text>

      <OrgSummaryGrid
        locations={locations}
        teams={teams}
        gridData={gridData}
        onCellClick={handleCellClick}
      />

      {/* Inline Summary */}
      {selectedCell && (
        <SummaryCard
          title={
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Text strong>Team Details</Text>
              <Button
                type="text"
                icon={<CloseOutlined />}
                onClick={handleCloseSummary}
                size="small"
              />
            </Space>
          }
        >
          <LocationTeamSummary
            location={selectedCell.location}
            team={selectedCell.team}
            data={selectedCell.data}
          />
        </SummaryCard>
      )}
    </Container>
  );
};

export default OrgDataGrid;
