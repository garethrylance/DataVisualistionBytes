import { useMemo } from 'react';
import styled from 'styled-components';
import { Typography, Space, theme } from 'antd';
import { OrgDataRow, Status } from '../core/types';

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
  key: number;
  roleLabel: string;
  status: Status;
}



const statusColors: Record<Status, string> = {
  [Status.Hired]: 'green',
  [Status.Incremental]: 'blue',
  [Status.Backfill]: 'orange',
  [Status.Proposed]: 'purple',
};


const RoleCellBreakdown = ({ data }: RoleCellBreakdownProps) => {
  const roleCounts = useMemo(() => {
    const roles: RoleCount[] = data.map((row, i) => {
      return {
        key: i,
        roleLabel: `${i}- ${row.Name ? row.Name : "-"} (${row.RoleLabel})`,
        status: row.Status
      }
    });

    // Filter out roles with no total count
    return roles;
  }, [data]);

  if (roleCounts.length === 0) {
    return <Text type="secondary" style={{ fontSize: 12 }}>-</Text>;
  }

  return (
    <RoleContainer direction="vertical" size={4} style={{ width: '100%' }}>
      {roleCounts.map(({ roleLabel, status }) => (
        <RoleItem key={roleLabel}>
          <Text style={{ fontSize: 11, marginRight: 8, color: statusColors[status] }} ellipsis>{roleLabel}</Text>
        </RoleItem>
      ))}
    </RoleContainer>
  );
};

export default RoleCellBreakdown;
