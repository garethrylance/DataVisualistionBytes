import { useState, useMemo } from 'react';
import { Table, Input, Space, Select, Typography, Tag } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import { OrgDataRow, Status } from '../core/types';

const { Text } = Typography;

interface OrgDataTableProps {
  dataSource: OrgDataRow[];
  loading?: boolean;
  defaultPageSize?: number;
}

// Color mapping for status tags
const statusColorMap: Record<Status, string> = {
  [Status.Hired]: 'orange',
  [Status.Incremental]: 'green',
  [Status.Backfill]: 'purple',
  [Status.Proposed]: 'blue',
};

const OrgDataTable = ({
  dataSource,
  loading = false,
  defaultPageSize = 30
}: OrgDataTableProps) => {
  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(defaultPageSize);

  // Filter data based on search text
  const filteredData = useMemo(() => {
    if (!searchText) return dataSource;

    const lowerSearch = searchText.toLowerCase();
    return dataSource.filter((record) => {
      return (
        record.Location.toLowerCase().includes(lowerSearch) ||
        record.Team.toLowerCase().includes(lowerSearch) ||
        record.RoleLabel.toLowerCase().includes(lowerSearch) ||
        record.Status.toLowerCase().includes(lowerSearch) ||
        (record.Name && record.Name.toLowerCase().includes(lowerSearch))
      );
    });
  }, [dataSource, searchText]);

  // Check if any row has a Name to conditionally show the Name column
  const hasNames = useMemo(() => dataSource.some(d => d.Name), [dataSource]);

  // Define columns with proper typing
  const columns: ColumnType<OrgDataRow>[] = useMemo(() => {
    const baseColumns: ColumnType<OrgDataRow>[] = [
      {
        title: 'Location',
        dataIndex: 'Location',
        key: 'Location',
        sorter: (a, b) => a.Location.localeCompare(b.Location),
        filters: Array.from(new Set(dataSource.map(d => d.Location))).map(loc => ({
          text: loc,
          value: loc,
        })),
        onFilter: (value, record) => record.Location === value,
      },
      {
        title: 'Team',
        dataIndex: 'Team',
        key: 'Team',
        sorter: (a, b) => a.Team.localeCompare(b.Team),
        render: (team: string) => team || <Text type="secondary">-</Text>,
        filters: Array.from(new Set(dataSource.map(d => d.Team).filter(Boolean))).map(team => ({
          text: team,
          value: team,
        })),
        onFilter: (value, record) => record.Team === value,
      },
      {
        title: 'Role',
        dataIndex: 'RoleLabel',
        key: 'RoleLabel',
        sorter: (a, b) => a.RoleLabel.localeCompare(b.RoleLabel),
      },
    ];

    // Add Name column if any row has names
    if (hasNames) {
      baseColumns.push({
        title: 'Name',
        dataIndex: 'Name',
        key: 'Name',
        sorter: (a, b) => (a.Name || '').localeCompare(b.Name || ''),
        render: (name: string | undefined) => name || <Text type="secondary">-</Text>,
      });
    }

    baseColumns.push({
      title: 'Status',
      dataIndex: 'Status',
      key: 'Status',
      sorter: (a, b) => a.Status.localeCompare(b.Status),
      render: (status: Status) => (
        <Tag color={statusColorMap[status]}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
      filters: Object.values(Status).map(status => ({
        text: status.charAt(0).toUpperCase() + status.slice(1),
        value: status,
      })),
      onFilter: (value, record) => record.Status === value,
    });

    return baseColumns;
  }, [dataSource, hasNames]);

  return (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      <Space wrap>
        <Input
          placeholder="Search all columns..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />

        <Space>
          <Text>Rows per page:</Text>
          <Select
            value={pageSize}
            onChange={setPageSize}
            style={{ width: 100 }}
            options={[
              { label: '10', value: 10 },
              { label: '20', value: 20 },
              { label: '30', value: 30 },
              { label: '50', value: 50 },
              { label: '100', value: 100 },
            ]}
          />
        </Space>

        <Text type="secondary">
          Showing {filteredData.length} of {dataSource.length} rows
        </Text>
      </Space>

      <Table<OrgDataRow>
        dataSource={filteredData}
        columns={columns}
        rowKey={(record, index) => `${record.Location}-${record.Team}-${record.RoleLabel}-${index}`}
        pagination={{
          pageSize,
          showSizeChanger: false,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        }}
        scroll={{ x: true }}
        loading={loading}
      />
    </Space>
  );
};

export default OrgDataTable;
