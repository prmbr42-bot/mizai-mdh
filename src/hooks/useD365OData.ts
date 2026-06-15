import { useState, useCallback, useRef } from 'react';
import type { D365ODataResponse } from '../types';

// ─── Config ───────────────────────────────────────────────────────────────── //
// Set via environment variable or Power Platform SDK context
const D365_BASE_URL = (import.meta as unknown as Record<string, Record<string, string>>).env?.VITE_D365_BASE_URL ?? '';

// ─── Types ────────────────────────────────────────────────────────────────── //
interface ODataQueryOptions {
  select?: string[];
  filter?: string;
  search?: string;
  orderby?: string;
  top?: number;
  skip?: number;
  count?: boolean;
  expand?: string[];
}

interface UseD365ODataResult<T> {
  data: T[];
  totalCount: number | null;
  loading: boolean;
  error: string | null;
  fetch: (entity: string, options?: ODataQueryOptions) => Promise<T[]>;
  fetchOne: (entity: string, key: string, options?: ODataQueryOptions) => Promise<T | null>;
  reset: () => void;
}

// ─── Build OData Query String ─────────────────────────────────────────────── //
function buildQuery(options: ODataQueryOptions): string {
  const params: string[] = [];

  if (options.select?.length) {
    params.push(`$select=${options.select.join(',')}`);
  }
  if (options.filter) {
    params.push(`$filter=${encodeURIComponent(options.filter)}`);
  }
  if (options.search) {
    params.push(`$search=${encodeURIComponent(options.search)}`);
  }
  if (options.orderby) {
    params.push(`$orderby=${encodeURIComponent(options.orderby)}`);
  }
  if (options.top !== undefined) {
    params.push(`$top=${options.top}`);
  }
  if (options.skip !== undefined) {
    params.push(`$skip=${options.skip}`);
  }
  if (options.count) {
    params.push('$count=true');
  }
  if (options.expand?.length) {
    params.push(`$expand=${options.expand.join(',')}`);
  }

  return params.length ? `?${params.join('&')}` : '';
}

// ─── Auth Token ───────────────────────────────────────────────────────────── //
// In a Power Apps Code App, the Platform SDK provides the token.
// Fallback to window.__powerPlatformSDK if available.
async function getAuthToken(): Promise<string> {
  try {
    // Power Platform SDK token retrieval
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sdk = (window as any).__powerPlatformSDK;
    if (sdk?.getAccessToken) {
      const token = await sdk.getAccessToken({ resource: D365_BASE_URL });
      return token;
    }
  } catch {
    // Fallback or dev mode
  }
  return '';
}

// ─── Hook ─────────────────────────────────────────────────────────────────── //
export function useD365OData<T>(): UseD365ODataResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(
    async (entity: string, options: ODataQueryOptions = {}): Promise<T[]> => {
      // Cancel previous in-flight request
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const token = await getAuthToken();
        const url = `${D365_BASE_URL}/data/${entity}${buildQuery(options)}`;

        const response = await fetch(url, {
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
            'Content-Type': 'application/json',
            'OData-MaxVersion': '4.0',
            'OData-Version': '4.0',
          },
          signal: abortRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`D365 OData error ${response.status}: ${response.statusText}`);
        }

        const json: D365ODataResponse<T> = await response.json();
        const records = json.value ?? [];

        setData(records);
        if (json['@odata.count'] !== undefined) {
          setTotalCount(json['@odata.count']!);
        }

        return records;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return [];
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setError(msg);
        return [];
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchOne = useCallback(
    async (entity: string, key: string, options: ODataQueryOptions = {}): Promise<T | null> => {
      setLoading(true);
      setError(null);
      try {
        const token = await getAuthToken();
        const url = `${D365_BASE_URL}/data/${entity}('${key}')${buildQuery(options)}`;

        const response = await fetch(url, {
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
            'Content-Type': 'application/json',
            'OData-MaxVersion': '4.0',
            'OData-Version': '4.0',
          },
        });

        if (!response.ok) throw new Error(`D365 OData error ${response.status}`);
        const json = await response.json();
        return json as T;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setError(msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setData([]);
    setTotalCount(null);
    setLoading(false);
    setError(null);
  }, []);

  return { data, totalCount, loading, error, fetch: fetchData, fetchOne, reset };
}
