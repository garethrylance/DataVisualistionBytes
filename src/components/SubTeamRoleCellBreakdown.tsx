import { useMemo } from 'react';
import styled from 'styled-components';
import { Typography, Space, theme } from 'antd';
import { TeamOutlined } from '@ant-design/icons';
import { OrgDataRow } from '../core/types';

const { Text } = Typography;

const Container = styled(Space)`
  width: 100%;
`;

const SubTeamSection = styled.div`
  width: 100%;
  margin-bottom: 8px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SubTeamHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  margin-bottom: 4px;
  border-radius: 4px;
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorPrimaryBg;
  }};
  border-left: 3px solid ${() => {
    const { token } = theme.useToken();
    return token.colorPrimary;
  }};
`;

const RoleItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 4px 2px 16px;
  border-radius: 4px;
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorFillTertiary;
  }};
  margin-bottom: 2px;

  &:last-child {
    margin-bottom: 0;
  }
`;

interface SubTeamRoleCellBreakdownProps {
  data: OrgDataRow[];
}

interface RoleCount {
  roleLabel: string;
  hired: number;
  total: number;
}

interface SubTeamData {
  subTeam: string;
  roles: RoleCount[];
  totalHired: number;
  totalCount: number;
}

const SubTeamRoleCellBreakdown = ({ data }: SubTeamRoleCellBreakdownProps) => {
  const subTeamData = useMemo(() => {
    // Group data by SubTeam
    const subTeamMap = new Map<string, Map<string, { hired: number; total: number }>>();

    data.forEach(row => {
      const subTeam = row.SubTeam || 'Unassigned';

      if (!subTeamMap.has(subTeam)) {
        subTeamMap.set(subTeam, new Map());
      }

      const roleMap = subTeamMap.get(subTeam)!;
      const current = roleMap.get(row.RoleLabel) || { hired: 0, total: 0 };

      // Count towards total if status is hired, incremental, or backfill
      if (row.Status === 'hired' || row.Status === 'incremental' || row.Status === 'backfill') {
        current.total += 1;

        // Count towards hired if status is hired and has a name
        if (row.Status === 'hired' && row.Name) {
          current.hired += 1;
        }
      }

      roleMap.set(row.RoleLabel, current);
    });

    // Convert to structured data
    const result: SubTeamData[] = Array.from(subTeamMap.entries()).map(([subTeam, roleMap]) => {
      const roles: RoleCount[] = Array.from(roleMap.entries())
        .map(([roleLabel, counts]) => ({
          roleLabel,
          hired: counts.hired,
          total: counts.total,
        }))
        .filter(r => r.total > 0)
        .sort((a, b) => {
          // Sort by total descending, then by role label alphabetically
          if (b.total !== a.total) {
            return b.total - a.total;
          }
          return a.roleLabel.localeCompare(b.roleLabel);
        });

      const totalHired = roles.reduce((sum, r) => sum + r.hired, 0);
      const totalCount = roles.reduce((sum, r) => sum + r.total, 0);

      return {
        subTeam,
        roles,
        totalHired,
        totalCount,
      };
    });

    // Sort SubTeams by total count descending, then alphabetically
    result.sort((a, b) => {
      if (b.totalCount !== a.totalCount) {
        return b.totalCount - a.totalCount;
      }
      return a.subTeam.localeCompare(b.subTeam);
    });

    return result.filter(st => st.totalCount > 0);
  }, [data]);

  if (subTeamData.length === 0) {
    return <Text type="secondary" style={{ fontSize: 12 }}>-</Text>;
  }

  return (
    <Container direction="vertical" size={4} style={{ width: '100%' }}>
      {subTeamData.map(({ subTeam, roles, totalHired, totalCount }) => (
        <SubTeamSection key={subTeam}>
          <SubTeamHeader>
            <TeamOutlined style={{ fontSize: 11 }} />
            <Text strong style={{ fontSize: 11 }}>{subTeam}</Text>
            <Text strong style={{ fontSize: 11, marginLeft: 'auto' }}>
              {totalHired}/{totalCount}
            </Text>
          </SubTeamHeader>
          <Space direction="vertical" size={2} style={{ width: '100%' }}>
            {roles.map(({ roleLabel, hired, total }) => (
              <RoleItem key={roleLabel}>
                <Text style={{ fontSize: 10 }} ellipsis>{roleLabel}</Text>
                <Text strong style={{ fontSize: 11 }}>{hired}/{total}</Text>
              </RoleItem>
            ))}
          </Space>
        </SubTeamSection>
      ))}
    </Container>
  );
};

export default SubTeamRoleCellBreakdown;
