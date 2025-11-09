import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { Card, Typography, theme, Button, Space } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useOrganizationData } from '../contexts/OrganizationDataContext';
import LocationTeamSummary from '../components/LocationTeamSummary';
import { OrgDataRow } from '../core/types';

const { Title, Text } = Typography;

const Container = styled.div`
  padding: 24px;
`;

const GridCard = styled(Card)`
  .ant-card-body {
    padding: 0;
    overflow-x: auto;
  }
`;

const GridContainer = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: 200px repeat(${props => props.$columns}, 1fr);
  min-width: fit-content;
`;

const HeaderCell = styled.div`
  padding: 16px;
  text-align: center;
  font-weight: 600;
  border: 2px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorPrimaryBg;
  }};
`;

const LocationCell = styled.div`
  padding: 16px;
  font-weight: 600;
  border: 2px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorInfoBg;
  }};
`;

const DataCell = styled.div<{ $hasData: boolean }>`
  padding: 12px;
  border: 2px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => {
    const { token } = theme.useToken();
    return props.$hasData ? token.colorBgElevated : token.colorBgLayout;
  }};
  cursor: ${props => props.$hasData ? 'pointer' : 'default'};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${(props) => {
      const { token } = theme.useToken();
      return props.$hasData ? token.colorPrimaryBg : token.colorBgLayout;
    }};
    transform: ${props => props.$hasData ? 'scale(1.02)' : 'none'};
  }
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

      <GridCard>
        <GridContainer $columns={teams.length}>
          {/* Header Row */}
          <HeaderCell>
            <Text strong>Location</Text>
          </HeaderCell>
          {teams.map(team => (
            <HeaderCell key={team}>
              <Text strong>{team}</Text>
            </HeaderCell>
          ))}

          {/* Data Rows */}
          {locations.flatMap(location => [
            <LocationCell key={`${location}-label`}>
              <Text strong>{location}</Text>
            </LocationCell>,
            ...teams.map(team => {
              const cellData = gridData.get(location)?.get(team) || [];
              const peopleCount = cellData.filter(row => row.Name).length;

              return (
                <DataCell
                  key={`${location}-${team}`}
                  $hasData={cellData.length > 0}
                  onClick={() => handleCellClick(location, team, cellData)}
                >
                  {cellData.length > 0 ? (
                    <Text strong style={{ fontSize: 18 }}>{peopleCount}</Text>
                  ) : (
                    <Text type="secondary" style={{ fontSize: 12 }}>-</Text>
                  )}
                </DataCell>
              );
            })
          ])}
        </GridContainer>
      </GridCard>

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
