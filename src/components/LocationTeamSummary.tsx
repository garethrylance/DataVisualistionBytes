import { useMemo } from 'react';
import { Typography, Space, Tag, Divider, Empty, theme } from 'antd';
import { UserOutlined, TeamOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { OrgDataRow, Status } from '../core/types';

const { Title, Text } = Typography;

const SummaryContainer = styled.div`
  padding: 8px 0;
`;

const PersonItem = styled.div`
  padding: 8px 12px;
  margin-bottom: 8px;
  border-radius: 6px;
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorBgElevated;
  }};
  border: 1px solid ${() => {
    const { token } = theme.useToken();
    return token.colorBorder;
  }};
`;

const StatsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

interface LocationTeamSummaryProps {
  location: string;
  team: string;
  data: OrgDataRow[];
}

const statusColors: Record<Status, string> = {
  [Status.Hired]: 'green',
  [Status.Incremental]: 'blue',
  [Status.Backfill]: 'orange',
  [Status.Proposed]: 'purple',
};

const LocationTeamSummary = ({ location, team, data }: LocationTeamSummaryProps) => {
  const summary = useMemo(() => {
    // Group data by status
    const statusCounts = {
      [Status.Hired]: 0,
      [Status.Incremental]: 0,
      [Status.Backfill]: 0,
      [Status.Proposed]: 0,
    };

    // Get people with names
    const people = data.filter(row => row.Name);
    const roles = data.filter(row => !row.Name);

    people.forEach(person => {
      statusCounts[person.Status]++;
    });

    // Group people by SubTeam
    const peopleBySubTeam = people.reduce((acc, person) => {
      const subTeam = person.SubTeam || 'Unassigned';
      if (!acc[subTeam]) {
        acc[subTeam] = [];
      }
      acc[subTeam].push(person);
      return acc;
    }, {} as Record<string, OrgDataRow[]>);

    // Group roles by SubTeam
    const rolesBySubTeam = roles.reduce((acc, role) => {
      const subTeam = role.SubTeam || 'Unassigned';
      if (!acc[subTeam]) {
        acc[subTeam] = [];
      }
      acc[subTeam].push(role);
      return acc;
    }, {} as Record<string, OrgDataRow[]>);

    return {
      people,
      roles,
      peopleBySubTeam,
      rolesBySubTeam,
      statusCounts,
      totalPeople: people.length,
      totalRoles: data.length,
    };
  }, [data]);

  if (data.length === 0) {
    return (
      <Empty
        description="No data available for this location and team"
        image={Empty.PRESENTED_IMAGE_SIMPLE}
      />
    );
  }

  return (
    <SummaryContainer>
      {/* Header with location and team */}
      <Space direction="vertical" size="small" style={{ width: '100%', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>
          {location} - {team}
        </Title>
        <Space>
          <Text type="secondary">
            <UserOutlined /> {summary.totalPeople} {summary.totalPeople === 1 ? 'person' : 'people'}
          </Text>
          <Text type="secondary">
            <TeamOutlined /> {summary.totalRoles} {summary.totalRoles === 1 ? 'role' : 'roles'}
          </Text>
        </Space>
      </Space>

      {/* Status breakdown */}
      <StatsContainer>
        {Object.entries(summary.statusCounts).map(([status, count]) => {
          if (count === 0) return null;
          return (
            <Tag key={status} color={statusColors[status as Status]}>
              {status}: {count}
            </Tag>
          );
        })}
      </StatsContainer>

      <Divider style={{ margin: '12px 0' }} />

      {/* People grouped by SubTeam */}
      {summary.people.length > 0 && (
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          {Object.entries(summary.peopleBySubTeam).map(([subTeam, people]) => (
            <div key={subTeam}>
              <Text strong style={{ display: 'block', marginBottom: 8 }}>
                <TeamOutlined /> SubTeam: {subTeam} ({people.length})
              </Text>
              <Space direction="vertical" size="small" style={{ width: '100%', paddingLeft: 16 }}>
                {people.map((person, index) => (
                  <PersonItem key={`${person.Name}-${index}`}>
                    <Space direction="vertical" size={2} style={{ width: '100%' }}>
                      <Space>
                        <UserOutlined />
                        <Text strong>{person.Name}</Text>
                      </Space>
                      <Space>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {person.RoleLabel}
                        </Text>
                        <Tag color={statusColors[person.Status]} style={{ margin: 0 }}>
                          {person.Status}
                        </Tag>
                      </Space>
                    </Space>
                  </PersonItem>
                ))}
              </Space>
            </div>
          ))}
        </Space>
      )}

      {/* Open roles grouped by SubTeam */}
      {summary.roles.length > 0 && (
        <>
          <Divider style={{ margin: '12px 0' }} />
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            {Object.entries(summary.rolesBySubTeam).map(([subTeam, roles]) => (
              <div key={subTeam}>
                <Text strong style={{ display: 'block', marginBottom: 8 }}>
                  <TeamOutlined /> Open Roles - SubTeam: {subTeam} ({roles.length})
                </Text>
                <Space direction="vertical" size="small" style={{ width: '100%', paddingLeft: 16 }}>
                  {roles.map((role, index) => (
                    <PersonItem key={`role-${index}`}>
                      <Space direction="vertical" size={2} style={{ width: '100%' }}>
                        <Text>{role.RoleLabel}</Text>
                        <Tag color={statusColors[role.Status]} style={{ margin: 0 }}>
                          {role.Status}
                        </Tag>
                      </Space>
                    </PersonItem>
                  ))}
                </Space>
              </div>
            ))}
          </Space>
        </>
      )}
    </SummaryContainer>
  );
};

export default LocationTeamSummary;
