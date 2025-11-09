import { useMemo } from 'react';
import styled from 'styled-components';
import { Card, Row, Col, Typography, theme } from 'antd';
import { useOrganizationData } from '../contexts/OrganizationDataContext';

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
  background-color: ${(props) => {
    const { token } = theme.useToken();
    return props.$hasData ? token.colorBgElevated : token.colorBgLayout;
  }};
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

              return (
                <Col key={`${location}-${team}`} span={teamColSpan}>
                  <DataCell $hasData={cellData.length > 0}>
                    {cellData.length > 0 ? (
                      <Text strong style={{ fontSize: 18 }}>{peopleCount}</Text>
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
