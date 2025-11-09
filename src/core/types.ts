/**
 * Core type definitions for the organization chart application
 */

/**
 * Status enum for roles in the organization
 */
export enum Status {
  Hired = 'hired',
  Incremental = 'incremental',
  Backfill = 'backfill',
  Proposed = 'proposed'
}

/**
 * Represents a single row from the CSV data
 */
export interface OrgDataRow {
  Location: string;
  Team: string;
  SubTeam?: string;
  RoleLabel: string;
  Status: Status;
  Name?: string;
}

/**
 * Represents a role/position in the organization
 */
export interface Role {
  id: string;
  label: string;
  status: Status;
  names: string[];
}

/**
 * Represents a team column containing multiple roles
 */
export interface TeamColumn {
  name: string;
  roles: Role[];
}

/**
 * Represents a location/office with multiple teams
 */
export interface Location {
  name: string;
  teams: TeamColumn[];
}
