import { OrgDataRow, Location, TeamColumn, Role } from '../types';

/**
 * Result of transforming organization data
 */
export interface TransformResult {
  locations: Location[];
  specialRolesByLocation: Map<string, Role[]>;
}

/**
 * Transforms an array of OrgDataRow objects into the Location-based structure
 * needed for visualization in the organization chart
 *
 * @param data - Array of OrgDataRow objects
 * @returns TransformResult with locations and special roles grouped by location
 */
export function transformOrgDataToLocations(data: OrgDataRow[]): TransformResult {
  const dataByLocation = new Map<string, Map<string, Role[]>>();
  const specialRolesByLocation = new Map<string, Role[]>();

  // Group data by location and team
  data.forEach((row, index) => {
    const { Location: location, Team: team, RoleLabel: roleLabel, Status: status } = row;

    // If team is blank/empty, treat as special role for that location
    if (!team || team === '') {
      if (!specialRolesByLocation.has(location)) {
        specialRolesByLocation.set(location, []);
      }
      specialRolesByLocation.get(location)!.push({
        id: `${location}-special-${index}`,
        label: roleLabel,
        status
      });
      return;
    }

    // Regular team role
    if (!dataByLocation.has(location)) {
      dataByLocation.set(location, new Map());
    }

    const locationTeams = dataByLocation.get(location)!;
    if (!locationTeams.has(team)) {
      locationTeams.set(team, []);
    }

    const roles = locationTeams.get(team)!;
    roles.push({
      id: `${location}-${team}-${index}`,
      label: roleLabel,
      status
    });
  });

  // Convert to Location[] format
  const locations: Location[] = [];
  dataByLocation.forEach((teams, locationName) => {
    const teamColumns: TeamColumn[] = [];
    teams.forEach((roles, teamName) => {
      teamColumns.push({ name: teamName, roles });
    });
    locations.push({ name: locationName, teams: teamColumns });
  });

  return { locations, specialRolesByLocation };
}

/**
 * Calculates statistics for a given set of organization data
 *
 * @param data - Array of OrgDataRow objects
 * @returns Object with various statistics
 */
export function calculateOrgDataStats(data: OrgDataRow[]) {
  const locations = new Set<string>();
  const teams = new Set<string>();
  const statusCounts: Record<string, number> = {};

  data.forEach(row => {
    locations.add(row.Location);
    if (row.Team) {
      teams.add(row.Team);
    }
    statusCounts[row.Status] = (statusCounts[row.Status] || 0) + 1;
  });

  return {
    totalRoles: data.length,
    locationCount: locations.size,
    teamCount: teams.size,
    statusCounts,
    locations: Array.from(locations),
    teams: Array.from(teams).filter(t => t !== '')
  };
}
