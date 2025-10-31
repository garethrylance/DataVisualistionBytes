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
  const dataByLocation = new Map<string, Map<string, Map<string, Role>>>();
  const specialRolesByLocation = new Map<string, Map<string, Role>>();

  // Group data by location, team, role, and status
  data.forEach((row) => {
    const { Location: location, Team: team, RoleLabel: roleLabel, Status: status, Name: name } = row;
    const roleKey = `${roleLabel}-${status}`;

    // If team is blank/empty, treat as special role for that location
    if (!team || team === '') {
      if (!specialRolesByLocation.has(location)) {
        specialRolesByLocation.set(location, new Map());
      }

      const specialRoles = specialRolesByLocation.get(location)!;
      if (!specialRoles.has(roleKey)) {
        specialRoles.set(roleKey, {
          id: `${location}-special-${roleKey}`,
          label: roleLabel,
          status,
          names: []
        });
      }

      if (name) {
        specialRoles.get(roleKey)!.names.push(name);
      }
      return;
    }

    // Regular team role
    if (!dataByLocation.has(location)) {
      dataByLocation.set(location, new Map());
    }

    const locationTeams = dataByLocation.get(location)!;
    if (!locationTeams.has(team)) {
      locationTeams.set(team, new Map());
    }

    const teamRoles = locationTeams.get(team)!;
    if (!teamRoles.has(roleKey)) {
      teamRoles.set(roleKey, {
        id: `${location}-${team}-${roleKey}`,
        label: roleLabel,
        status,
        names: []
      });
    }

    if (name) {
      teamRoles.get(roleKey)!.names.push(name);
    }
  });

  // Convert to Location[] format
  const locations: Location[] = [];
  dataByLocation.forEach((teams, locationName) => {
    const teamColumns: TeamColumn[] = [];
    teams.forEach((roleMap, teamName) => {
      const roles = Array.from(roleMap.values());
      teamColumns.push({ name: teamName, roles });
    });
    locations.push({ name: locationName, teams: teamColumns });
  });

  // Convert special roles to array format
  const specialRolesResult = new Map<string, Role[]>();
  specialRolesByLocation.forEach((roleMap, location) => {
    specialRolesResult.set(location, Array.from(roleMap.values()));
  });

  return { locations, specialRolesByLocation: specialRolesResult };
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
