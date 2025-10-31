# Core Module

This directory contains all non-React business logic for the organization chart application.

## Structure

```
core/
├── types.ts                    # Core TypeScript interfaces and enums
├── schemas/                    # Zod validation schemas
│   └── orgData.schema.ts      # OrgDataRow validation schema
├── parsers/                    # Data parsing utilities
│   └── csvParser.ts           # CSV parsing with Zod validation
├── transformers/               # Data transformation utilities
│   └── orgDataTransformer.ts  # OrgDataRow[] to Location[] transformation
└── index.ts                    # Central exports
```

## Key Types

### OrgDataRow
Represents a single row from the CSV data:
```typescript
interface OrgDataRow {
  Location: string;
  Team: string;
  RoleLabel: string;
  Status: Status;
}
```

### Status Enum
```typescript
enum Status {
  Hired = 'hired',
  Incremental = 'incremental',
  Backfill = 'backfill',
  Proposed = 'proposed'
}
```

## Modules

### schemas/orgData.schema.ts
- Zod schemas for validating CSV data
- Enforces type safety at runtime
- Provides detailed validation errors

### parsers/csvParser.ts
- `parseOrgDataCSV(csvText: string): ParseResult` - Parses and validates CSV strings
- `serializeOrgDataToCSV(data: OrgDataRow[]): string` - Converts data back to CSV


### transformers/orgDataTransformer.ts
- `transformOrgDataToLocations(data: OrgDataRow[]): TransformResult` - Transforms flat data into hierarchical structure
- `calculateOrgDataStats(data: OrgDataRow[])` - Calculates statistics from organization data

## Usage

```typescript
import { parseOrgDataCSV, transformOrgDataToLocations, OrgDataRow } from '@/core';

// Parse CSV
const parseResult = parseOrgDataCSV(csvText);
if (parseResult.success && parseResult.data) {
  // Transform for visualization
  const { locations, specialRolesByLocation } = transformOrgDataToLocations(parseResult.data);
}
```

## Validation

All CSV data is validated using Zod schemas:
- Location must be a non-empty string
- Team can be empty (for special roles)
- RoleLabel must be a non-empty string
- Status must be one of the defined Status enum values

Invalid data will be rejected with detailed error messages.
