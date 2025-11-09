import { z } from 'zod';
import { Status } from '../types';

/**
 * Zod schema for validating organization data rows from CSV
 */
export const orgDataRowSchema = z.object({
  Location: z.string().min(1, 'Location is required'),
  Team: z.string(), // Can be empty for special roles
  SubTeam: z.string(), // Can be empty for roles without sub-teams
  RoleLabel: z.string().min(1, 'RoleLabel is required'),
  Status: z.enum(Status),
  Name: z.string().optional()
});

/**
 * Schema for validating an array of organization data rows
 */
export const orgDataArraySchema = z.array(orgDataRowSchema);

/**
 * Type inference from the schema
 */
export type OrgDataRowValidated = z.infer<typeof orgDataRowSchema>;
