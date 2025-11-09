import { OrgDataRow } from '../types';
import { orgDataArraySchema } from '../schemas/orgData.schema';

/**
 * Result type for CSV parsing operations
 */
export interface ParseResult {
  success: boolean;
  data?: OrgDataRow[];
  errors?: string[];
}

/**
 * Parses a CSV string into an array of OrgDataRow objects with Zod validation
 *
 * Expected CSV format:
 * Location,Team,SubTeam,RoleLabel,Status
 * Oxford,Pantheon,Alpha,1 SEM,hired
 * ...
 *
 * @param csvText - The CSV text to parse
 * @returns ParseResult with validated data or errors
 */
export function parseOrgDataCSV(csvText: string): ParseResult {
  try {
    const lines = csvText.trim().split('\n');

    if (lines.length < 2) {
      return {
        success: false,
        errors: ['CSV must contain at least a header row and one data row']
      };
    }

    // Parse header
    const headers = lines[0].split(',').map(h => h.trim());
    const requiredHeaders = ['Location', 'Team', 'SubTeam', 'RoleLabel', 'Status'];
    const optionalHeaders = ['Name'];

    // Validate required headers
    const hasValidHeaders = requiredHeaders.every(h => headers.includes(h));
    if (!hasValidHeaders) {
      return {
        success: false,
        errors: [`Invalid CSV headers. Required: ${requiredHeaders.join(', ')}. Optional: ${optionalHeaders.join(', ')}. Got: ${headers.join(', ')}`]
      };
    }

    // Parse data rows
    const rawData: Record<string, string>[] = [];
    const parseErrors: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue; // Skip empty lines

      const values = line.split(',').map(v => v.trim());

      if (values.length !== headers.length) {
        parseErrors.push(`Row ${i + 1}: Expected ${headers.length} columns, got ${values.length}`);
        continue;
      }

      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = values[index];
      });

      rawData.push(row);
    }

    if (rawData.length === 0) {
      return {
        success: false,
        errors: ['No valid data rows found in CSV']
      };
    }

    // Validate with Zod
    const validationResult = orgDataArraySchema.safeParse(rawData);

    if (!validationResult.success) {
      const zodErrors = validationResult.error.issues.map((err) =>
        `${err.path.join('.')}: ${err.message}`
      );
      return {
        success: false,
        errors: [...parseErrors, ...zodErrors]
      };
    }

    // Type assertion is safe here because Zod validation succeeded
    const validatedData = validationResult.data as OrgDataRow[];

    return {
      success: true,
      data: validatedData,
      errors: parseErrors.length > 0 ? parseErrors : undefined
    };
  } catch (error) {
    return {
      success: false,
      errors: [error instanceof Error ? error.message : 'Unknown error during CSV parsing']
    };
  }
}

/**
 * Converts OrgDataRow array back to CSV string format
 *
 * @param data - Array of OrgDataRow objects
 * @returns CSV formatted string
 */
export function serializeOrgDataToCSV(data: OrgDataRow[]): string {
  // Check if any row has a Name to determine if we should include the Name column
  const hasNames = data.some(row => row.Name !== undefined && row.Name !== '');

  const headers = hasNames
    ? ['Location', 'Team', 'SubTeam', 'RoleLabel', 'Status', 'Name']
    : ['Location', 'Team', 'SubTeam', 'RoleLabel', 'Status'];

  const headerRow = headers.join(',');

  const dataRows = data.map(row => {
    const baseFields = `${row.Location},${row.Team},${row.SubTeam},${row.RoleLabel},${row.Status}`;
    if (hasNames) {
      return `${baseFields},${row.Name || ''}`;
    }
    return baseFields;
  });

  return [headerRow, ...dataRows].join('\n');
}
