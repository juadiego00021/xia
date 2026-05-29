'use client';

import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface Column<T> {
  header: string;
  accessor: keyof T | string;
  cell?: (row: T) => React.ReactNode;
  sortable?: boolean;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  isLoading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export default function Table<T>({
  data,
  columns,
  isLoading,
  emptyMessage = 'No se encontraron resultados',
  onRowClick,
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (accessor: string) => {
    if (sortKey === accessor) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(accessor);
      setSortDir('asc');
    }
  };

  const sorted = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const recordA = a as unknown as Record<string, unknown>;
    const recordB = b as unknown as Record<string, unknown>;
    const aVal = recordA[sortKey];
    const bVal = recordB[sortKey];
    if (aVal == null) return 1;
    if (bVal == null) return -1;
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return 0;
  });

  if (isLoading) {
    return (
      <div className="p-8 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-4 animate-pulse">
            {columns.map((_, j) => (
              <div key={j} className="h-4 bg-gray-100 rounded-lg flex-1" style={{ maxWidth: j === 0 ? '30%' : '20%' }} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="px-6 py-16 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 mb-3">
          <ChevronsUpDown className="h-5 w-5 text-gray-300" />
        </div>
        <p className="text-gray-400 text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            {columns.map((col) => (
              <th
                key={String(col.accessor)}
                onClick={() => col.sortable !== false && handleSort(String(col.accessor))}
                className={cn(
                  'px-6 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider',
                  col.sortable !== false && 'cursor-pointer hover:text-gray-600 select-none'
                )}
              >
                <div className="flex items-center gap-1.5">
                  {col.header}
                  {col.sortable !== false && (
                    <span className="text-gray-300">
                      {sortKey === String(col.accessor) ? (
                        sortDir === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                      ) : (
                        <ChevronsUpDown className="h-3 w-3 opacity-50" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {sorted.map((row, idx) => (
            <tr
              key={idx}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'transition-colors duration-150',
                onRowClick ? 'cursor-pointer' : '',
                'hover:bg-gray-50/60'
              )}
            >
              {columns.map((col) => (
                <td key={String(col.accessor)} className="px-6 py-3.5 text-sm text-gray-700 whitespace-nowrap">
                  {col.cell ? col.cell(row) : (row[col.accessor as keyof T] as React.ReactNode) ?? '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}