import { useMemo, useCallback, useRef, useState } from 'react';
import type { RowData } from '../types';
import type { TreeConfig, FlatTreeRow } from '../types/features.types';
import type { UseTreeDataReturn } from '../types/hooks.types';
import { TREE_DEFAULT_CHILDREN_FIELD, TREE_DEFAULT_ID_FIELD, TREE_DEFAULT_INDENT_PX } from '../constants';

/**
 * Flattens hierarchical rows with expand/collapse and indent for tree columns.
 */
export function useTreeData<T extends RowData>(
  data: T[],
  config?: TreeConfig,
): UseTreeDataReturn<T> {
  const enabled = config?.enabled ?? false;
  const childrenField = config?.childrenField ?? TREE_DEFAULT_CHILDREN_FIELD;
  const idField = config?.idField ?? TREE_DEFAULT_ID_FIELD;
  const indentSize = config?.indentSize ?? TREE_DEFAULT_INDENT_PX;

  const [expandedIds, setExpandedIds] = useState<Set<string | number>>(() => {
    if (!config?.expandAll) return new Set();
    const ids = new Set<string | number>();
    const collectIds = (items: T[]) => {
      items.forEach(item => {
        const children = (item as Record<string, unknown>)[childrenField] as T[] | undefined;
        if (children?.length) {
          ids.add((item as Record<string, unknown>)[idField] as string | number);
          collectIds(children);
        }
      });
    };
    collectIds(data);
    return ids;
  });

  const loadChildren = config?.loadChildren;
  const canExpand = config?.hasChildren;
  const [loaded, setLoaded] = useState<Map<string | number, T[]>>(() => new Map());
  const pending = useRef(new Set<string | number>());

  const load = useCallback(
    (id: string | number) => {
      if (!loadChildren || loaded.has(id) || pending.current.has(id)) return;
      const find = (items: T[]): T | undefined => {
        for (const item of items) {
          const record = item as Record<string, unknown>;
          if (record[idField] === id) return item;
          const nested = loaded.get(record[idField] as string | number) ?? (record[childrenField] as T[] | undefined);
          const found = nested ? find(nested) : undefined;
          if (found) return found;
        }
        return undefined;
      };
      const row = find(data);
      if (!row || (row as Record<string, unknown>)[childrenField]) return;
      pending.current.add(id);
      loadChildren(row)
        .then((children) => setLoaded((prev) => new Map(prev).set(id, children as T[])))
        .catch(() => {
          setExpandedIds((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
        })
        .finally(() => pending.current.delete(id));
    },
    [loadChildren, loaded, data, idField, childrenField],
  );

  const flatRows = useMemo<FlatTreeRow<T>[]>(() => {
    if (!enabled) return data.map(d => ({ data: d, depth: 0, hasChildren: false, isExpanded: false, parentId: null }));

    const result: FlatTreeRow<T>[] = [];

    const flatten = (items: T[], depth: number, parentId: string | number | null) => {
      items.forEach(item => {
        const id = (item as Record<string, unknown>)[idField] as string | number;
        const children = ((item as Record<string, unknown>)[childrenField] as T[] | undefined) ?? loaded.get(id);
        const hasChildren = children ? children.length > 0 : Boolean(loadChildren && canExpand?.(item));
        const isExpanded = expandedIds.has(id);

        result.push({ data: item, depth, hasChildren, isExpanded, parentId });

        if (children?.length && isExpanded) {
          flatten(children, depth + 1, id);
        }
      });
    };

    flatten(data, 0, null);
    return result;
  }, [enabled, data, childrenField, idField, expandedIds, loaded, loadChildren, canExpand]);

  const toggleExpand = useCallback((id: string | number) => {
    if (!expandedIds.has(id)) load(id);
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, [expandedIds, load]);

  const expandAll = useCallback(() => {
    const ids = new Set<string | number>();
    const collect = (items: T[]) => {
      items.forEach(item => {
        const children = (item as Record<string, unknown>)[childrenField] as T[] | undefined;
        if (children?.length) {
          ids.add((item as Record<string, unknown>)[idField] as string | number);
          collect(children);
        }
      });
    };
    collect(data);
    setExpandedIds(ids);
  }, [data, childrenField, idField]);

  const collapseAll = useCallback(() => setExpandedIds(new Set()), []);

  const isExpanded = useCallback((id: string | number) => expandedIds.has(id), [expandedIds]);

  const getIndent = useCallback((depth: number) => depth * indentSize, [indentSize]);

  return { flatRows, toggleExpand, expandAll, collapseAll, isExpanded, getIndent };
}
