import { useMemo } from 'react';
import styled from 'styled-components';
import { Typography, Space, theme } from 'antd';
import { OrgDataRow } from '../core/types';

const { Text } = Typography;

const RoleContainer = styled(Space)`
  width: 100%;
`;

const RoleItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 4px;
  border-radius: 4px;
  background-color: ${() => {
    const { token } = theme.useToken();
    return token.colorFillTertiary;
  }};
`;

interface RoleCellBreakdownProps {
  data: OrgDataRow[];
}

interface RoleCount {
  roleLabel: string;
  hired: number;
  total: number; // hired + incremental + backfill
}

const RoleCellBreakdown = ({ data }: RoleCellBreakdownProps) => {
  const roleCounts = useMemo(() => {
    const roleMap = new Map<string, { hired: number; total: number }>();

    data.forEach(row => {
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

    const counts: RoleCount[] = Array.from(roleMap.entries()).map(([roleLabel, counts]) => ({
      roleLabel,
      hired: counts.hired,
      total: counts.total,
    }));

    // Sort by total descending, then by role label alphabetically
    counts.sort((a, b) => {
      if (b.total !== a.total) {
        return b.total - a.total;
      }
      return a.roleLabel.localeCompare(b.roleLabel);
    });

    // Filter out roles with no total count
    return counts.filter(c => c.total > 0);
  }, [data]);

  if (roleCounts.length === 0) {
    return <Text type="secondary" style={{ fontSize: 12 }}>-</Text>;
  }

  return (
    <RoleContainer direction="vertical" size={4} style={{ width: '100%' }}>
      {roleCounts.map(({ roleLabel, hired, total }) => (
        <RoleItem key={roleLabel}>
          <Text style={{ fontSize: 11, marginRight: 8 }} ellipsis>{roleLabel}</Text>
          <Text strong style={{ fontSize: 13 }}>{hired}/{total}</Text>
        </RoleItem>
      ))}
    </RoleContainer>
  );
};

export default RoleCellBreakdown;
