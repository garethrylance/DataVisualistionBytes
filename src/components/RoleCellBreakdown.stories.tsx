import type { Meta, StoryObj } from '@storybook/react-vite';
import RoleCellBreakdown from './RoleCellBreakdown';
import { OrgDataRow, Status } from '../core/types';

const meta = {
  title: 'Components/RoleCellBreakdown',
  component: RoleCellBreakdown,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Displays a breakdown of roles showing hired/total format (X/Y). X is the number of hired positions with names, Y is the total of hired + incremental + backfill positions. Sorted by total descending.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RoleCellBreakdown>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for stories
const sampleDataMultipleRoles: OrgDataRow[] = [
  // Software Engineer: 2 hired, 1 incremental = 2/3
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Software Engineer', Status: Status.Hired, Name: 'Alice Smith' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Software Engineer', Status: Status.Hired, Name: 'Bob Jones' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Software Engineer', Status: Status.Incremental },

  // Senior Engineer: 1 hired, 1 backfill = 1/2
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'yellow', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Dave Brown' },
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Backfill },

  // Engineering Manager: 1 hired = 1/1
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Engineering Manager', Status: Status.Hired, Name: 'Frank Miller' },

  // Tech Lead: 0 hired, 1 incremental = 0/1
  { Location: 'Seattle', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Tech Lead', Status: Status.Incremental },
];

const sampleDataSingleRole: OrgDataRow[] = [
  // Sales Manager: 2 hired, 1 incremental = 2/3
  { Location: 'New York', Team: 'Sales', SubTeam: 'red', RoleLabel: 'Sales Manager', Status: Status.Hired, Name: 'John Doe' },
  { Location: 'New York', Team: 'Sales', SubTeam: 'blue', RoleLabel: 'Sales Manager', Status: Status.Hired, Name: 'Jane Doe' },
  { Location: 'New York', Team: 'Sales', SubTeam: 'green', RoleLabel: 'Sales Manager', Status: Status.Incremental },
];

const sampleDataManyRoles: OrgDataRow[] = [
  // Product Manager: 3 hired, 2 incremental = 3/5
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 1' },
  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 2' },
  { Location: 'London', Team: 'Product', SubTeam: 'green', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Person 3' },
  { Location: 'London', Team: 'Product', SubTeam: 'yellow', RoleLabel: 'Product Manager', Status: Status.Incremental },
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Incremental },

  // Senior Product Manager: 2 hired, 1 backfill = 2/3
  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Senior Product Manager', Status: Status.Hired, Name: 'Person 6' },
  { Location: 'London', Team: 'Product', SubTeam: 'green', RoleLabel: 'Senior Product Manager', Status: Status.Hired, Name: 'Person 7' },
  { Location: 'London', Team: 'Product', SubTeam: 'yellow', RoleLabel: 'Senior Product Manager', Status: Status.Backfill },

  // Principal Product Manager: 1 hired, 1 backfill = 1/2
  { Location: 'London', Team: 'Product', SubTeam: 'red', RoleLabel: 'Principal Product Manager', Status: Status.Hired, Name: 'Person 9' },
  { Location: 'London', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Principal Product Manager', Status: Status.Backfill },

  // Product Designer: 1/1
  { Location: 'London', Team: 'Product', SubTeam: 'green', RoleLabel: 'Product Designer', Status: Status.Hired, Name: 'Person 11' },

  // UX Researcher: 0/1 (incremental only)
  { Location: 'London', Team: 'Product', SubTeam: 'yellow', RoleLabel: 'UX Researcher', Status: Status.Incremental },
];

const sampleDataWithEmptyNames: OrgDataRow[] = [
  { Location: 'Boston', Team: 'HR', SubTeam: 'red', RoleLabel: 'HR Manager', Status: Status.Proposed },
  { Location: 'Boston', Team: 'HR', SubTeam: 'blue', RoleLabel: 'HR Manager', Status: Status.Proposed },
  { Location: 'Boston', Team: 'HR', SubTeam: 'green', RoleLabel: 'Recruiter', Status: Status.Proposed },
];

/**
 * Default story showing multiple roles with different hired/total ratios
 */
export const Default: Story = {
  args: {
    data: sampleDataMultipleRoles,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows multiple roles with various hired/total ratios. Software Engineer (2/3), Senior Engineer (1/2), Engineering Manager (1/1), and Tech Lead (0/1).',
      },
    },
  },
};

/**
 * Story showing a single role type with hired and incremental positions
 */
export const SingleRole: Story = {
  args: {
    data: sampleDataSingleRole,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component when there is only one role type. Sales Manager shows 2/3 (2 hired with names, 1 incremental position).',
      },
    },
  },
};

/**
 * Story with many different roles to test scrolling and layout
 */
export const ManyRoles: Story = {
  args: {
    data: sampleDataManyRoles,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with many different roles including a mix of hired, incremental, and backfill positions. Demonstrates various X/Y ratios sorted by total count.',
      },
    },
  },
};

/**
 * Story with empty data array
 */
export const EmptyData: Story = {
  args: {
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component when there is no data. Should display a dash "-".',
      },
    },
  },
};

/**
 * Story with roles that have no names (only proposed positions)
 */
export const NoNames: Story = {
  args: {
    data: sampleDataWithEmptyNames,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component when entries have only proposed positions (not hired/incremental/backfill). Proposed positions are not counted, so this should show a dash "-".',
      },
    },
  },
};
