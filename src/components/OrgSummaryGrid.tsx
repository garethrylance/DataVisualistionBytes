import styled from 'styled-components';
import { Card, Typography, theme } from 'antd';
import SubTeamRoleCellBreakdown from './SubTeamRoleCellBreakdown';
import { OrgDataRow } from '../core/types';

const { Text } = Typography;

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
  padding: 8px;
  border: 2px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
  min-height: 80px;
  display: flex;
  align-items: ${props => props.$hasData ? 'flex-start' : 'center'};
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

export interface OrgSummaryGridProps {
  /** Array of location names to display as rows */
  locations: string[];
  /** Array of team names to display as columns */
  teams: string[];
  /** Map of location -> team -> data rows */
  gridData: Map<string, Map<string, OrgDataRow[]>>;
  /** Callback when a cell is clicked */
  onCellClick?: (location: string, team: string, cellData: OrgDataRow[]) => void;
}

/**
 * Displays organization data in a grid format with locations as rows and teams as columns.
 * Each cell shows a breakdown of roles and counts grouped by SubTeam for that location-team combination.
 */
const OrgSummaryGrid = ({ locations, teams, gridData, onCellClick }: OrgSummaryGridProps) => {
  const handleCellClick = (location: string, team: string, cellData: OrgDataRow[]) => {
    if (cellData.length > 0 && onCellClick) {
      onCellClick(location, team, cellData);
    }
  };

  return (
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

            return (
              <DataCell
                key={`${location}-${team}`}
                $hasData={cellData.length > 0}
                onClick={() => handleCellClick(location, team, cellData)}
              >
                <SubTeamRoleCellBreakdown data={cellData} />
              </DataCell>
            );
          })
        ])}
      </GridContainer>
    </GridCard>
  );
};

export default OrgSummaryGrid;
