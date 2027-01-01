import { useCallback, useEffect, useRef, useState } from 'react';
import type { DataSourceQuery, DataSourceResult, GridDataSource, RowData } from '@/types';
import { DATA_SOURCE_CACHE_SIZE, DATA_SOURCE_DEBOUNCE_MS } from '@constants/dataSource.const';

/**
 * Server-side rows: refetches when the query changes, cancels stale requests,
 * and keeps recently visited pages in memory.
 */
export function useDataSource<T extends RowData>(source: GridDataSource<T> | undefined) {
  const [query, setQuery] = useState<DataSourceQuery | null>(null);
  const [result, setResult] = useState<DataSourceResult<T> | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [version, setVersion] = useState(0);
  const cacheRef = useRef(new Map<string, DataSourceResult<T>>());
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const enabled = Boolean(source);
  const key = query ? JSON.stringify(query) : null;

  const onQueryChange = useCallback((next: DataSourceQuery) => {
    setQuery((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
  }, []);

  const refresh = useCallback(() => {
    cacheRef.current.clear();
    setVersion((value) => value + 1);
  }, []);

  useEffect(() => {
    if (!enabled || !key) return undefined;
    const cached = cacheRef.current.get(key);
    if (cached) {
      setResult(cached);
      setError(null);
      return undefined;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      const current = sourceRef.current;
      if (!current) return;
      current
        .getRows(JSON.parse(key) as DataSourceQuery, controller.signal)
        .then((next) => {
          if (controller.signal.aborted) return;
          const size = current.cacheSize ?? DATA_SOURCE_CACHE_SIZE;
          if (size > 0) {
            cacheRef.current.set(key, next);
            const oldest = cacheRef.current.keys().next().value;
            if (cacheRef.current.size > size && oldest !== undefined) cacheRef.current.delete(oldest);
          }
          setError(null);
          setResult(next);
        })
        .catch((reason: unknown) => {
          if (controller.signal.aborted) return;
          const failure = reason instanceof Error ? reason : new Error(String(reason));
          current.onError?.(failure);
          setError(failure);
        });
    }, DATA_SOURCE_DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [enabled, key, version]);

  return {
    rows: result?.rows ?? [],
    total: result?.total ?? 0,
    loading: enabled && result === null && error === null,
    error,
    onQueryChange,
    refresh,
  };
}
