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
  count: number;
}

const RoleCellBreakdown = ({ data }: RoleCellBreakdownProps) => {
  const roleCounts = useMemo(() => {
    const countMap = new Map<string, number>();

    data.forEach(row => {
      if (row.Name) {
        const current = countMap.get(row.RoleLabel) || 0;
        countMap.set(row.RoleLabel, current + 1);
      }
    });

    const counts: RoleCount[] = Array.from(countMap.entries()).map(([roleLabel, count]) => ({
      roleLabel,
      count,
    }));

    // Sort by count descending, then by role label alphabetically
    counts.sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.roleLabel.localeCompare(b.roleLabel);
    });

    return counts;
  }, [data]);

  if (roleCounts.length === 0) {
    return <Text type="secondary" style={{ fontSize: 12 }}>-</Text>;
  }

  return (
    <RoleContainer direction="vertical" size={4} style={{ width: '100%' }}>
      {roleCounts.map(({ roleLabel, count }) => (
        <RoleItem key={roleLabel}>
          <Text style={{ fontSize: 11, marginRight: 8 }} ellipsis>{roleLabel}</Text>
          <Text strong style={{ fontSize: 13 }}>{count}</Text>
        </RoleItem>
      ))}
    </RoleContainer>
  );
};

export default RoleCellBreakdown;
