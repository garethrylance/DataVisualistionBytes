import { useMemo } from 'react';
import styled from 'styled-components';
import { Typography, Space, theme } from 'antd';
import { TeamOutlined } from '@ant-design/icons';
import { OrgDataRow, Status } from '../core/types';
import RoleCellBreakdown from './RoleCellBreakdown';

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


interface SubTeamRoleCellBreakdownProps {
  data: OrgDataRow[];
}


interface SubTeamData {
  subTeamName: string;
  roles: OrgDataRow[];
}

const SubTeamRoleCellBreakdown = ({ data }: SubTeamRoleCellBreakdownProps) => {
  const subTeamData = useMemo(() => {
    // Group data by SubTeam
    const subTeamMap = new Map<string, SubTeamData>();

    data.forEach(row => {
      const subTeamName = row.SubTeam || 'Unassigned';

      if (!subTeamMap.has(subTeamName)) {
        subTeamMap.set(subTeamName, {
          subTeamName: subTeamName,
          roles: []
        });
      }

      const subTeam = subTeamMap.get(subTeamName)!;

      subTeam.roles.push(row)
    });




    return [...subTeamMap.values()]
  }, [data]);

  if (subTeamData.length === 0) {
    return <Text type="secondary" style={{ fontSize: 12 }}>-</Text>;
  }

  const getSummary = (roles: OrgDataRow[]) => {

    const stats = {
      hired: 0,
      total: 0
    }

    roles.reduce((stats, current) => {

      stats.total++;
      if (current.Status == Status.Hired) {
        stats.hired++
      }


      return stats;
    }, stats)



    return ` ${stats.hired}/${stats.total}`
  }


  return (
    <Container direction="vertical" size={4} style={{ width: '100%' }}>
      {subTeamData.map((subTeam) => (
        <SubTeamSection key={subTeam.subTeamName}>
          <SubTeamHeader>
            <TeamOutlined style={{ fontSize: 11 }} />
            <Text strong style={{ fontSize: 11 }}>{subTeam.subTeamName}</Text>
            <Text strong style={{ fontSize: 11, marginLeft: 'auto' }}>
              {getSummary(subTeam.roles)}
            </Text>
          </SubTeamHeader>
          <Space direction="vertical" size={2} style={{ width: '100%' }}>
            {<RoleCellBreakdown data={subTeam.roles} />}
          </Space>
        </SubTeamSection>
      ))}
    </Container>
  );
};

export default SubTeamRoleCellBreakdown;
