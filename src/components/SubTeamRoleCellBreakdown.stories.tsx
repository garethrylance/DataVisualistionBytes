import type { Meta, StoryObj } from '@storybook/react-vite';
import SubTeamRoleCellBreakdown from './SubTeamRoleCellBreakdown';
import { Status } from '../core/types';

const meta = {
  title: 'Components/SubTeamRoleCellBreakdown',
  component: SubTeamRoleCellBreakdown,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SubTeamRoleCellBreakdown>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data with multiple SubTeams
const multiSubTeamData = [
  // Red SubTeam
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Software Engineer', Status: Status.Hired, Name: 'Alice Smith' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Software Engineer', Status: Status.Hired, Name: 'Bob Jones' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Software Engineer', Status: Status.Incremental },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Dave Brown' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Backfill },

  // Blue SubTeam
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Engineering Manager', Status: Status.Hired, Name: 'Frank Miller' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Software Engineer', Status: Status.Hired, Name: 'Grace Lee' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Software Engineer', Status: Status.Incremental },

  // Green SubTeam
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Tech Lead', Status: Status.Incremental },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Henry Wilson' },
];

// Sample data for a single SubTeam
const singleSubTeamData = [
  { Location: 'New York', Team: 'Sales', SubTeam: 'red', RoleLabel: 'Sales Manager', Status: Status.Hired, Name: 'John Doe' },
  { Location: 'New York', Team: 'Sales', SubTeam: 'red', RoleLabel: 'Sales Manager', Status: Status.Hired, Name: 'Jane Doe' },
  { Location: 'New York', Team: 'Sales', SubTeam: 'red', RoleLabel: 'Sales Manager', Status: Status.Incremental },
];

// Sample data with many roles and SubTeams
const complexData = [
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 1' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 2' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 3' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Incremental },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Incremental },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Senior Product Manager', Status: Status.Hired, Name: 'Person 6' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Senior Product Manager', Status: Status.Hired, Name: 'Person 7' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Senior Product Manager', Status: Status.Backfill },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Principal Product Manager', Status: Status.Hired, Name: 'Person 9' },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Principal Product Manager', Status: Status.Backfill },

  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Product Designer', Status: Status.Hired, Name: 'Person 11' },
  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 12' },
  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Product Manager', Status: Status.Incremental },

  { Location: 'London', Team: 'Product', SubTeam: 'green', RoleLabel: 'UX Researcher', Status: Status.Incremental },
];

// Sample data with unassigned SubTeam
const unassignedData = [
  { Location: 'Boston', Team: 'HR', SubTeam: '', RoleLabel: 'HR Manager', Status: Status.Proposed },
  { Location: 'Boston', Team: 'HR', SubTeam: '', RoleLabel: 'HR Manager', Status: Status.Proposed },
  { Location: 'Boston', Team: 'HR', SubTeam: '', RoleLabel: 'Recruiter', Status: Status.Proposed },
];

export const MultipleSubTeams: Story = {
  args: {
    data: multiSubTeamData,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays role breakdowns for multiple SubTeams (red, blue, green) with various roles and statuses.',
      },
    },
  },
};

export const SingleSubTeam: Story = {
  args: {
    data: singleSubTeamData,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays role breakdowns for a single SubTeam with multiple roles.',
      },
    },
  },
};

export const ComplexBreakdown: Story = {
  args: {
    data: complexData,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays a complex breakdown with many roles across multiple SubTeams, demonstrating sorting and grouping.',
      },
    },
  },
};

export const UnassignedSubTeam: Story = {
  args: {
    data: unassignedData,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays roles without a SubTeam assignment, which are grouped under "Unassigned".',
      },
    },
  },
};

export const Empty: Story = {
  args: {
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays empty state when no data is provided.',
      },
    },
  },
};
