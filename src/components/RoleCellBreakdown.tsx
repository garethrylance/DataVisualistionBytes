import { useMemo } from 'react';
import styled from 'styled-components';
import { Typography, Space } from 'antd';
import { OrgDataRow, Status } from '../core/types';

const { Text } = Typography;

const RoleContainer = styled(Space)`
  width: 100%;
`;

const RoleItem = styled.div<{ $bgColor?: string }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 4px;
  border-radius: 4px;
  background-color: ${({ $bgColor }) => $bgColor || 'transparent'};
`;

interface RoleCellBreakdownProps {
  data: OrgDataRow[];
}

interface RoleCount {
  key: number;
  roleLabel: string;
  color: string;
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
        color: statusColors[row.Status]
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
      {roleCounts.map(({ roleLabel, color }) => (
        <RoleItem key={roleLabel} $bgColor={color}>
          <Text style={{ fontSize: 11, marginRight: 8 }} ellipsis>{roleLabel}</Text>
        </RoleItem>
      ))}
    </RoleContainer>
  );
};

export default RoleCellBreakdown;
