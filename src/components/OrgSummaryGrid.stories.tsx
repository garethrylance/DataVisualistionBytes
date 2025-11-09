import type { Meta, StoryObj } from '@storybook/react-vite';
import OrgSummaryGrid from './OrgSummaryGrid';
import { OrgDataRow, Status } from '../core/types';

// Sample data for stories
const createSampleData = () => {
  const sampleRows: OrgDataRow[] = [
    // San Francisco - Engineering
    { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Alice Johnson' },
    { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Bob Smith' },
    { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Engineer', Status: Status.Hired, Name: 'Carol White' },
    { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'yellow', RoleLabel: 'Engineer', Status: Status.Proposed },
    { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Tech Lead', Status: Status.Hired, Name: 'David Brown' },

    // San Francisco - Product
    { Location: 'San Francisco', Team: 'Product', SubTeam: 'blue', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Eve Davis' },
    { Location: 'San Francisco', Team: 'Product', SubTeam: 'green', RoleLabel: 'Product Designer', Status: Status.Hired, Name: 'Frank Miller' },
    { Location: 'San Francisco', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Designer', Status: Status.Incremental },

    // New York - Engineering
    { Location: 'New York', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Grace Lee' },
    { Location: 'New York', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Engineer', Status: Status.Backfill },
    { Location: 'New York', Team: 'Engineering', SubTeam: 'green', RoleLabel: 'Engineer', Status: Status.Proposed },

    // New York - Product
    { Location: 'New York', Team: 'Product', SubTeam: 'yellow', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Henry Wilson' },
    { Location: 'New York', Team: 'Product', SubTeam: 'red', RoleLabel: 'Product Manager', Status: Status.Incremental },

    // New York - Sales
    { Location: 'New York', Team: 'Sales', SubTeam: 'blue', RoleLabel: 'Account Executive', Status: Status.Hired, Name: 'Ivy Chen' },
    { Location: 'New York', Team: 'Sales', SubTeam: 'green', RoleLabel: 'Account Executive', Status: Status.Hired, Name: 'Jack Taylor' },
    { Location: 'New York', Team: 'Sales', SubTeam: 'yellow', RoleLabel: 'Sales Engineer', Status: Status.Proposed },

    // London - Engineering
    { Location: 'London', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Kate Anderson' },
    { Location: 'London', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Engineer', Status: Status.Hired, Name: 'Liam Thompson' },

    // London - Sales
    { Location: 'London', Team: 'Sales', SubTeam: 'green', RoleLabel: 'Account Executive', Status: Status.Hired, Name: 'Maria Garcia' },
  ];

  // Create grid data structure
  const locations = ['San Francisco', 'New York', 'London'];
  const teams = ['Engineering', 'Product', 'Sales'];

  const gridData = new Map<string, Map<string, OrgDataRow[]>>();

  sampleRows.forEach(row => {
    if (!gridData.has(row.Location)) {
      gridData.set(row.Location, new Map());
    }
    const locationMap = gridData.get(row.Location)!;
    if (!locationMap.has(row.Team)) {
      locationMap.set(row.Team, []);
    }
    locationMap.get(row.Team)!.push(row);
  });

  return { locations, teams, gridData };
};

const meta = {
  title: 'Components/OrgSummaryGrid',
  component: OrgSummaryGrid,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Displays organization data in a grid format with locations as rows and teams as columns. Each cell shows a breakdown of roles and counts for that location-team combination.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof OrgSummaryGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default grid showing multiple locations and teams with varying amounts of data.
 * Cells with data are clickable and show role breakdowns.
 */
export const Default: Story = {
  args: createSampleData(),
};

/**
 * Grid with click handler to demonstrate interactivity.
 * Open the browser console to see click events.
 */
export const WithClickHandler: Story = {
  args: {
    ...createSampleData(),
    onCellClick: (location, team, cellData) => {
      console.log(`Clicked: ${location} - ${team}`, cellData);
    },
  },
};

/**
 * Minimal grid with only two locations and two teams.
 */
export const SmallGrid: Story = {
  args: (() => {
    const locations = ['San Francisco', 'New York'];
    const teams = ['Engineering', 'Product'];

    const gridData = new Map<string, Map<string, OrgDataRow[]>>();

    // San Francisco - Engineering
    const sfEngineering = [
      { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'red', RoleLabel: 'Senior Engineer', Status: Status.Hired, Name: 'Alice Johnson' },
      { Location: 'San Francisco', Team: 'Engineering', SubTeam: 'blue', RoleLabel: 'Engineer', Status: Status.Hired, Name: 'Bob Smith' },
    ];

    // San Francisco - Product
    const sfProduct = [
      { Location: 'San Francisco', Team: 'Product', SubTeam: 'green', RoleLabel: 'Product Manager', Status: Status.Hired, Name: 'Carol White' },
    ];

    // New York - Engineering
    const nyEngineering = [
      { Location: 'New York', Team: 'Engineering', SubTeam: 'yellow', RoleLabel: 'Engineer', Status: Status.Proposed },
    ];

    const sfMap = new Map<string, OrgDataRow[]>();
    sfMap.set('Engineering', sfEngineering);
    sfMap.set('Product', sfProduct);
    gridData.set('San Francisco', sfMap);

    const nyMap = new Map<string, OrgDataRow[]>();
    nyMap.set('Engineering', nyEngineering);
    nyMap.set('Product', []);
    gridData.set('New York', nyMap);

    return { locations, teams, gridData };
  })(),
};

/**
 * Large grid with many locations and teams to test scrolling behavior.
 */
export const LargeGrid: Story = {
  args: (() => {
    const locations = ['San Francisco', 'New York', 'London', 'Tokyo', 'Singapore', 'Austin'];
    const teams = ['Engineering', 'Product', 'Sales', 'Marketing', 'Operations'];

    const gridData = new Map<string, Map<string, OrgDataRow[]>>();

    locations.forEach(location => {
      const locationMap = new Map<string, OrgDataRow[]>();
      teams.forEach(team => {
        // Random number of roles (0-5) for each cell
        const roleCount = Math.floor(Math.random() * 6);
        const roles: OrgDataRow[] = [];
        for (let i = 0; i < roleCount; i++) {
          roles.push({
            Location: location,
            Team: team,
            SubTeam: ['red', 'blue', 'green', 'yellow'][i % 4],
            RoleLabel: `Role ${i + 1}`,
            Status: Status.Hired,
            Name: `Person ${i + 1}`,
          });
        }
        locationMap.set(team, roles);
      });
      gridData.set(location, locationMap);
    });

    return { locations, teams, gridData };
  })(),
  parameters: {
    docs: {
      description: {
        story: 'A large grid demonstrating horizontal scrolling when there are many columns.',
      },
    },
  },
};

/**
 * Empty grid with no data in any cells.
 */
export const EmptyGrid: Story = {
  args: (() => {
    const locations = ['San Francisco', 'New York'];
    const teams = ['Engineering', 'Product'];

    const gridData = new Map<string, Map<string, OrgDataRow[]>>();

    locations.forEach(location => {
      const locationMap = new Map<string, OrgDataRow[]>();
      teams.forEach(team => {
        locationMap.set(team, []);
      });
      gridData.set(location, locationMap);
    });

    return { locations, teams, gridData };
  })(),
  parameters: {
    docs: {
      description: {
        story: 'Grid with all empty cells showing the placeholder state.',
      },
    },
  },
};
