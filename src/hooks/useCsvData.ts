import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import Papa from 'papaparse';

interface UseCsvDataOptions<T = Record<string, unknown>> extends Omit<UseQueryOptions<T[], Error>, 'queryKey' | 'queryFn'> {
  /**
   * Whether to parse the first row as headers
   */
  header?: boolean;
  /**
   * Custom transform function to apply to each row
   */
  transform?: (row: Record<string, unknown>) => T;
}

/**
 * Custom hook to load and parse CSV data using TanStack Query
 *
 * @param csvUrl - URL or file path to the CSV file
 * @param options - Configuration options for the query and CSV parsing
 * @returns TanStack Query result with parsed CSV data
 *
 * @example
 * ```tsx
 * const { data, isLoading, error } = useCsvData('/data/sample.csv', {
 *   header: true,
 *   transform: (row) => ({
 *     id: Number(row.id),
 *     name: row.name,
 *     value: Number(row.value)
 *   })
 * });
 * ```
 */
export function useCsvData<T = Record<string, unknown>>(
  csvUrl: string,
  options: UseCsvDataOptions<T> = {}
) {
  const { header = true, transform, ...queryOptions } = options;

  return useQuery<T[], Error>({
    queryKey: ['csv', csvUrl],
    queryFn: async () => {
      const response = await fetch(csvUrl);

      if (!response.ok) {
        throw new Error(`Failed to fetch CSV: ${response.statusText}`);
      }

      const csvText = await response.text();

      return new Promise<T[]>((resolve, reject) => {
        Papa.parse(csvText, {
          header,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.errors.length > 0) {
              reject(new Error(`CSV parsing error: ${results.errors[0].message}`));
              return;
            }

            const data = transform
              ? (results.data as Record<string, unknown>[]).map(transform)
              : results.data as T[];

            resolve(data);
          },
          error: (error: Error) => {
            reject(new Error(`CSV parsing error: ${error.message}`));
          },
        });
      });
    },
    ...queryOptions,
  });
}
