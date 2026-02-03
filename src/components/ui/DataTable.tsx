import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Search, Filter } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { cn } from '../../lib/utils';
interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
}
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  searchKey?: keyof T;
  onRowClick?: (item: T) => void;
  actions?: React.ReactNode;
}
export function DataTable<
  T extends {
    id: string | number;
  }>(
{
  data,
  columns,
  searchable = true,
  searchKey,
  onRowClick,
  actions
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);
  // Filter data
  const filteredData = useMemo(() => {
    if (!searchTerm || !searchKey) return data;
    return data.filter((item) => {
      const value = item[searchKey];
      return String(value).toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [data, searchTerm, searchKey]);
  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a: any, b: any) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);
  const handleSort = (key: string) => {
    setSortConfig((current) => {
      if (current?.key === key) {
        return {
          key,
          direction: current.direction === 'asc' ? 'desc' : 'asc'
        };
      }
      return {
        key,
        direction: 'asc'
      };
    });
  };
  return (
    <div className="space-y-4">
      {/* Toolbar */}
      {(searchable || actions) &&
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          {searchable &&
        <div className="w-full sm:w-72">
              <Input
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="bg-white" />

            </div>
        }
          {actions &&
        <div className="flex gap-2 w-full sm:w-auto">{actions}</div>
        }
        </div>
      }

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                {columns.map((column) =>
                <th
                  key={String(column.key)}
                  className={cn(
                    'px-6 py-4 whitespace-nowrap',
                    column.sortable &&
                    'cursor-pointer hover:bg-slate-100 transition-colors'
                  )}
                  onClick={() =>
                  column.sortable && handleSort(String(column.key))
                  }>

                    <div className="flex items-center gap-2">
                      {column.header}
                      {column.sortable &&
                    <div className="flex flex-col">
                          <ChevronUp
                        className={cn(
                          'h-3 w-3 -mb-1',
                          sortConfig?.key === column.key &&
                          sortConfig.direction === 'asc' ?
                          'text-primary-600' :
                          'text-slate-300'
                        )} />

                          <ChevronDown
                        className={cn(
                          'h-3 w-3',
                          sortConfig?.key === column.key &&
                          sortConfig.direction === 'desc' ?
                          'text-primary-600' :
                          'text-slate-300'
                        )} />

                        </div>
                    }
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedData.length > 0 ?
              sortedData.map((item, index) =>
              <motion.tr
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.05
                }}
                onClick={() => onRowClick?.(item)}
                className={cn(
                  'group transition-colors hover:bg-slate-50/80',
                  onRowClick && 'cursor-pointer'
                )}>

                    {columns.map((column) =>
                <td key={String(column.key)} className="px-6 py-4">
                        {column.render ?
                  column.render(item) :
                  (item as any)[column.key]}
                      </td>
                )}
                  </motion.tr>
              ) :

              <tr>
                  <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-slate-500">

                    No results found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}