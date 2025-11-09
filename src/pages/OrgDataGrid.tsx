import { useMemo } from 'react';
import styled from 'styled-components';
import { Card, Row, Col, Typography, theme } from 'antd';
import { useOrganizationData } from '../contexts/OrganizationDataContext';
import { Status } from '../core/types';

const { Title, Text } = Typography;

const Container = styled.div`
  padding: 24px;
`;

const GridCard = styled(Card)`
  .ant-card-body {
    padding: 0;
  }
`;

const HeaderCell = styled.div`
  padding: 16px;
  text-align: center;
  font-weight: 600;
  border-right: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  border-bottom: 2px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};

  &:last-child {
    border-right: none;
  }
`;

const LocationCell = styled.div`
  padding: 16px;
  font-weight: 600;
  border-right: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  border-bottom: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgContainer;
  }};
`;

const DataCell = styled.div`
  padding: 12px;
  border-right: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  border-bottom: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  min-height: 80px;

  &:last-child {
    border-right: none;
  }
`;

const StatusBadge = styled.div<{ $status: Status }>`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin: 2px;
  background-color: ${props => {
    switch (props.$status) {
      case Status.Hired:
        return '#faad14';
      case Status.Incremental:
        return '#95de64';
      case Status.Backfill:
        return '#d3adf7';
      case Status.Proposed:
        return '#69b1ff';
      default:
        return '#d9d9d9';
    }
  }};
  color: #000;
`;

const OrgDataGrid = () => {
  const { data } = useOrganizationData();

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

  // Calculate column span for each team
  const teamColSpan = 24 / (teams.length + 1); // +1 for location column

  return (
    <Container>
      <Title level={2}>Organization Grid - Locations × Teams</Title>
      <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        Rows represent locations, columns represent teams
      </Text>

      <GridCard>
        {/* Header Row */}
        <Row gutter={0}>
          <Col span={teamColSpan}>
            <HeaderCell>
              <Text strong>Location</Text>
            </HeaderCell>
          </Col>
          {teams.map(team => (
            <Col key={team} span={teamColSpan}>
              <HeaderCell>
                <Text strong>{team}</Text>
              </HeaderCell>
            </Col>
          ))}
        </Row>

        {/* Data Rows */}
        {locations.map(location => (
          <Row key={location} gutter={0}>
            <Col span={teamColSpan}>
              <LocationCell>
                <Text strong>{location}</Text>
              </LocationCell>
            </Col>
            {teams.map(team => {
              const cellData = gridData.get(location)?.get(team) || [];
              const peopleCount = cellData.filter(row => row.Name).length;
              const roleCount = new Set(cellData.map(row => row.RoleLabel)).size;

              return (
                <Col key={`${location}-${team}`} span={teamColSpan}>
                  <DataCell>
                    {cellData.length > 0 ? (
                      <>
                        <div style={{ marginBottom: 8 }}>
                          <Text strong>{peopleCount}</Text>
                          <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>
                            {peopleCount === 1 ? 'person' : 'people'}
                          </Text>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            {roleCount} {roleCount === 1 ? 'role' : 'roles'}
                          </Text>
                        </div>
                        <div>
                          {Object.entries(
                            cellData.reduce((acc, row) => {
                              acc[row.Status] = (acc[row.Status] || 0) + 1;
                              return acc;
                            }, {} as Record<Status, number>)
                          ).map(([status, count]) => (
                            <StatusBadge key={status} $status={status as Status}>
                              {status}: {count}
                            </StatusBadge>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Text type="secondary" style={{ fontSize: 12 }}>-</Text>
                    )}
                  </DataCell>
                </Col>
              );
            })}
          </Row>
        ))}
      </GridCard>
    </Container>
  );
};

export default OrgDataGrid;
