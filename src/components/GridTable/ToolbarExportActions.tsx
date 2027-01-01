import type { ReactNode } from 'react';
import type { ColumnDefinition, RowData } from '@/types';
import { exportToCSV, exportToExcel, exportToJSON, exportToPDF } from '@/utils/export.utils';
import type { GridTableComponentProps } from './GridTable.types';

interface Props<T extends RowData> {
  enableExport: NonNullable<GridTableComponentProps<T>['enableExport']>;
  rows: T[];
  columns: ColumnDefinition<T>[];
  fileName?: string;
  title?: string;
}

export function ToolbarExportActions<T extends RowData>({ enableExport, rows, columns, fileName, title }: Props<T>): ReactNode {
  const shouldShowExport = (format: 'csv' | 'json' | 'excel' | 'pdf') =>
    enableExport === true ||
    enableExport === format ||
    (Array.isArray(enableExport) && enableExport.includes(format));

  return (
            <div className="toolbar-export-actions" style={{ display: 'flex', gap: '0.25rem' }}>
              {shouldShowExport('csv') && (
                <button
                  onClick={() => exportToCSV(rows, columns, fileName)}
                  className="toolbar-action-button"
                  aria-label="Export CSV"
                  title="Export CSV"
                >
                  <svg className="icon-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              )}
              {shouldShowExport('json') && (
                <button
                  onClick={() => exportToJSON(rows, columns, fileName)}
                  className="toolbar-action-button"
                  aria-label="Export JSON"
                  title="Export JSON"
                >
                  <svg className="icon-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </button>
              )}
              {shouldShowExport('excel') && (
                <button
                  onClick={() => exportToExcel(rows, columns, fileName)}
                  className="toolbar-action-button"
                  aria-label="Export Excel"
                  title="Export Excel"
                >
                  <svg className="icon-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              )}
              {shouldShowExport('pdf') && (
                <button
                  onClick={() => exportToPDF(rows, columns, fileName, title)}
                  className="toolbar-action-button"
                  aria-label="Export PDF"
                  title="Export PDF"
                >
                  <svg className="icon-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </button>
              )}
            </div>
  );
}
