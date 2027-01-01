import type { CSSProperties, ReactNode } from 'react';
import { Pagination as BearPagination, Select, Typography } from '@forgedevstack/bear';
import type { PaginationConfig, RowData } from '@/types';
import { useTableContext } from '@/context';
import { formatPaginationInfo } from '@/utils/paginationInfo.utils';
import { ONE } from '@constants/numbers.const';

interface Props {
  config?: PaginationConfig;
  className?: string;
  style?: CSSProperties;
  onPageChange?: (page: number, pageSize: number) => void;
}

export function GridPaginationBar<T extends RowData>({ config, className, style, onPageChange }: Props): ReactNode {
  const { state, actions, computed } = useTableContext<T>();

  return (
        <div className={`grid-pagination ${className ?? ''}`} style={style} role="navigation" aria-label="Pagination">
          <div className="grid-pagination-info">
            <Typography component="span" variant="body2" color="secondary">
              {formatPaginationInfo(
                config?.info ?? state.translations.info,
                (state.page - ONE) * state.pageSize + ONE,
                Math.min(state.page * state.pageSize, computed.effectiveTotalItems),
                computed.effectiveTotalItems,
              )}
            </Typography>
            <Typography component="span" variant="caption" color="secondary" className="bear-sr-only">{state.translations.rowsPerPage}</Typography>
            <Select
              value={String(state.pageSize)}
              onChange={(value) => {
                const pageSize = Number(value);
                actions.setPageSize(pageSize);
                onPageChange?.(1, pageSize);
              }}
              options={(config?.pageSizeOptions ?? [10, 20, 50, 100]).map((size) => ({ value: String(size), label: String(size) }))}
              size="sm"
            />
          </div>
          <div className="grid-pagination-controls">
            <BearPagination
              count={Math.max(1, computed.totalPages)}
              page={state.page}
              onChange={(page) => {
                actions.setPage(page);
                onPageChange?.(page, state.pageSize);
              }}
              showFirstLast
              showPrevNext
              size="sm"
              variant="outlined"
            />
          </div>
        </div>
  );
}
