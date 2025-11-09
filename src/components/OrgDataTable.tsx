import { useState, useMemo, useCallback } from 'react';
import { Table, Input, Space, Select, Typography, Tag } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnType } from 'antd/es/table';
import { OrgDataRow, Status } from '../core/types';

const { Text } = Typography;

interface OrgDataTableProps {
  dataSource: OrgDataRow[];
  loading?: boolean;
  defaultPageSize?: number;
  onChange?: (data: OrgDataRow[]) => void;
}

// Color mapping for status tags
const statusColorMap: Record<Status, string> = {
  [Status.Hired]: 'orange',
  [Status.Incremental]: 'green',
  [Status.Backfill]: 'purple',
  [Status.Proposed]: 'blue',
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  children: React.ReactNode;
  dataIndex: keyof OrgDataRow;
  record: OrgDataRow;
  handleSave: (record: OrgDataRow) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(record[dataIndex]);

  const toggleEdit = () => {
    setEditing(!editing);
    setValue(record[dataIndex]);
  };

  const save = () => {
    toggleEdit();
    handleSave({ ...record, [dataIndex]: value });
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      dataIndex === 'Status' ? (
        <Select
          value={value as Status}
          onChange={(val) => {
            setValue(val);
            handleSave({ ...record, [dataIndex]: val });
            setEditing(false);
          }}
          onBlur={save}
          autoFocus
          style={{ width: '100%' }}
          options={Object.values(Status).map(status => ({
            label: status.charAt(0).toUpperCase() + status.slice(1),
            value: status,
          }))}
        />
      ) : (
        <Input
          value={value as string}
          onChange={(e) => setValue(e.target.value)}
          onBlur={save}
          onPressEnter={save}
          autoFocus
        />
      )
    ) : (
      <div
        style={{
          paddingRight: 24,
          cursor: 'pointer',
          minHeight: 22,
        }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { title, ...tdProps } = restProps;
  return <td {...tdProps}>{childNode}</td>;
};

const OrgDataTable = ({
  dataSource,
  loading = false,
  defaultPageSize = 30,
  onChange,
}: OrgDataTableProps) => {
  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [editableData, setEditableData] = useState<OrgDataRow[]>(dataSource);

  // Update editable data when dataSource changes
  useMemo(() => {
    setEditableData(dataSource);
  }, [dataSource]);

  const handleSave = useCallback((row: OrgDataRow) => {
    const newData = [...editableData];
    const index = newData.findIndex(
      (item) =>
        item.Location === row.Location &&
        item.Team === row.Team &&
        item.SubTeam === row.SubTeam &&
        item.RoleLabel === row.RoleLabel &&
        item.Name === row.Name
    );

    if (index > -1) {
      newData[index] = row;
      setEditableData(newData);
      onChange?.(newData);
    }
  }, [editableData, onChange]);

  // Filter data based on search text
  const filteredData = useMemo(() => {
    if (!searchText) return editableData;

    const lowerSearch = searchText.toLowerCase();
    return editableData.filter((record) => {
      return (
        record.Location.toLowerCase().includes(lowerSearch) ||
        record.Team.toLowerCase().includes(lowerSearch) ||
        record.SubTeam.toLowerCase().includes(lowerSearch) ||
        record.RoleLabel.toLowerCase().includes(lowerSearch) ||
        record.Status.toLowerCase().includes(lowerSearch) ||
        (record.Name && record.Name.toLowerCase().includes(lowerSearch))
      );
    });
  }, [editableData, searchText]);

  // Check if any row has a Name to conditionally show the Name column
  const hasNames = useMemo(() => editableData.some(d => d.Name), [editableData]);

  // Define columns with proper typing
  const columns: ColumnType<OrgDataRow>[] = useMemo(() => {
    const baseColumns: ColumnType<OrgDataRow>[] = [
      {
        title: 'Location',
        dataIndex: 'Location',
        key: 'Location',
        sorter: (a, b) => a.Location.localeCompare(b.Location),
        filters: Array.from(new Set(editableData.map(d => d.Location))).map(loc => ({
          text: loc,
          value: loc,
        })),
        onFilter: (value, record) => record.Location === value,
        onCell: (record) => ({
          record,
          editable: true,
          dataIndex: 'Location',
          title: 'Location',
          handleSave,
        }),
      },
      {
        title: 'Team',
        dataIndex: 'Team',
        key: 'Team',
        sorter: (a, b) => a.Team.localeCompare(b.Team),
        render: (team: string) => team || <Text type="secondary">-</Text>,
        filters: Array.from(new Set(editableData.map(d => d.Team).filter(Boolean))).map(team => ({
          text: team,
          value: team,
        })),
        onFilter: (value, record) => record.Team === value,
        onCell: (record) => ({
          record,
          editable: true,
          dataIndex: 'Team',
          title: 'Team',
          handleSave,
        }),
      },
      {
        title: 'SubTeam',
        dataIndex: 'SubTeam',
        key: 'SubTeam',
        sorter: (a, b) => a.SubTeam.localeCompare(b.SubTeam),
        render: (subTeam: string) => subTeam || <Text type="secondary">-</Text>,
        filters: Array.from(new Set(editableData.map(d => d.SubTeam).filter(Boolean))).map(subTeam => ({
          text: subTeam,
          value: subTeam,
        })),
        onFilter: (value, record) => record.SubTeam === value,
        onCell: (record) => ({
          record,
          editable: true,
          dataIndex: 'SubTeam',
          title: 'SubTeam',
          handleSave,
        }),
      },
      {
        title: 'Role',
        dataIndex: 'RoleLabel',
        key: 'RoleLabel',
        sorter: (a, b) => a.RoleLabel.localeCompare(b.RoleLabel),
        onCell: (record) => ({
          record,
          editable: true,
          dataIndex: 'RoleLabel',
          title: 'Role',
          handleSave,
        }),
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
        onCell: (record) => ({
          record,
          editable: true,
          dataIndex: 'Name',
          title: 'Name',
          handleSave,
        }),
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
      onCell: (record) => ({
        record,
        editable: true,
        dataIndex: 'Status',
        title: 'Status',
        handleSave,
      }),
    });

    return baseColumns;
  }, [editableData, hasNames, handleSave]);

  const components = {
    body: {
      cell: EditableCell,
    },
  };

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
          Showing {filteredData.length} of {editableData.length} rows
        </Text>
      </Space>

      <Table<OrgDataRow>
        components={components}
        dataSource={filteredData}
        columns={columns}
        rowKey={(record, index) => `${record.Location}-${record.Team}-${record.SubTeam}-${record.RoleLabel}-${index}`}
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
