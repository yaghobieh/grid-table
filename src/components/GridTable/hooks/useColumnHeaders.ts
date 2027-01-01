import { useCallback, useMemo, useState } from 'react';
import type { ColumnDefinition, RowData } from '@/types';

/** Applies user renames on top of the column definitions, so exports use them too. */
export function useColumnHeaders<T extends RowData>(
  columns: ColumnDefinition<T>[],
  controlled: Record<string, string> | undefined,
  onRename: ((columnId: string, header: string) => void) | undefined,
) {
  const [local, setLocal] = useState<Record<string, string>>({});
  const renames = controlled ?? local;

  const renamed = useMemo(
    () =>
      Object.keys(renames).length === 0
        ? columns
        : columns.map((column) => (renames[column.id] ? { ...column, header: renames[column.id] } : column)),
    [columns, renames],
  );

  const renameColumn = useCallback(
    (columnId: string, header: string) => {
      setLocal((current) => ({ ...current, [columnId]: header }));
      onRename?.(columnId, header);
    },
    [onRename],
  );

  return { columns: renamed, renameColumn };
}
