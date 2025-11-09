import type { Meta, StoryObj } from '@storybook/react-vite';
import LocationTeamSummary from './LocationTeamSummary';
import { OrgDataRow, Status } from '../core/types';

const meta = {
  title: 'Components/LocationTeamSummary',
  component: LocationTeamSummary,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    location: {
      control: 'text',
      description: 'The location/office name',
    },
    team: {
      control: 'text',
      description: 'The team name',
    },
    data: {
      control: 'object',
      description: 'Array of organization data rows for this location and team',
    },
  },
} satisfies Meta<typeof LocationTeamSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for stories
const sampleDataWithPeople: OrgDataRow[] = [
  {
    Location: 'San Francisco',
    Team: 'Engineering',
    SubTeam: 'red',
    RoleLabel: 'Senior Software Engineer',
    Status: Status.Hired,
    Name: 'Alice Johnson',
  },
  {
    Location: 'San Francisco',
    Team: 'Engineering',
    SubTeam: 'blue',
    RoleLabel: 'Software Engineer',
    Status: Status.Hired,
    Name: 'Bob Smith',
  },
  {
    Location: 'San Francisco',
    Team: 'Engineering',
    SubTeam: 'green',
    RoleLabel: 'Frontend Developer',
    Status: Status.Incremental,
    Name: 'Charlie Brown',
  },
  {
    Location: 'San Francisco',
    Team: 'Engineering',
    SubTeam: 'yellow',
    RoleLabel: 'Backend Developer',
    Status: Status.Backfill,
  },
  {
    Location: 'San Francisco',
    Team: 'Engineering',
    SubTeam: 'red',
    RoleLabel: 'DevOps Engineer',
    Status: Status.Proposed,
  },
];

const sampleDataOpenRolesOnly: OrgDataRow[] = [
  {
    Location: 'New York',
    Team: 'Product',
    SubTeam: 'blue',
    RoleLabel: 'Product Manager',
    Status: Status.Incremental,
  },
  {
    Location: 'New York',
    Team: 'Product',
    SubTeam: 'green',
    RoleLabel: 'Senior Product Manager',
    Status: Status.Proposed,
  },
  {
    Location: 'New York',
    Team: 'Product',
    SubTeam: 'red',
    RoleLabel: 'Product Designer',
    Status: Status.Backfill,
  },
];

const sampleDataHiredOnly: OrgDataRow[] = [
  {
    Location: 'London',
    Team: 'Design',
    SubTeam: 'red',
    RoleLabel: 'UX Designer',
    Status: Status.Hired,
    Name: 'Diana Prince',
  },
  {
    Location: 'London',
    Team: 'Design',
    SubTeam: 'blue',
    RoleLabel: 'UI Designer',
    Status: Status.Hired,
    Name: 'Eve Anderson',
  },
  {
    Location: 'London',
    Team: 'Design',
    SubTeam: 'green',
    RoleLabel: 'Design Lead',
    Status: Status.Hired,
    Name: 'Frank Wilson',
  },
];

export const Default: Story = {
  args: {
    location: 'San Francisco',
    team: 'Engineering',
    data: sampleDataWithPeople,
  },
};

export const OpenRolesOnly: Story = {
  args: {
    location: 'New York',
    team: 'Product',
    data: sampleDataOpenRolesOnly,
  },
  parameters: {
    docs: {
      description: {
        story: 'A team with only open roles (no people assigned yet).',
      },
    },
  },
};

export const HiredPeopleOnly: Story = {
  args: {
    location: 'London',
    team: 'Design',
    data: sampleDataHiredOnly,
  },
  parameters: {
    docs: {
      description: {
        story: 'A team with all positions filled with hired people.',
      },
    },
  },
};

export const EmptyData: Story = {
  args: {
    location: 'Tokyo',
    team: 'Sales',
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the empty state when no data is available.',
      },
    },
  },
};

export const LargeTeam: Story = {
  args: {
    location: 'Seattle',
    team: 'Engineering',
    data: [
      ...Array.from({ length: 8 }, (_, i) => ({
        Location: 'Seattle',
        Team: 'Engineering',
        SubTeam: ['red', 'blue', 'green', 'yellow'][i % 4],
        RoleLabel: `Engineer ${i + 1}`,
        Status: [Status.Hired, Status.Incremental, Status.Backfill, Status.Proposed][i % 4],
        Name: i < 6 ? `Person ${i + 1}` : undefined,
      })),
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'A larger team with multiple people and open roles across different statuses.',
      },
    },
  },
};
