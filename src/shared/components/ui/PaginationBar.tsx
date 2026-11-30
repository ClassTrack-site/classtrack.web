import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface PaginationBarProps {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  variant?: 'compact' | 'buttons';
  className?: string;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  page,
  totalPages,
  total,
  pageSize,
  itemLabel = 'registros',
  onPageChange,
  variant = 'compact',
  className,
}) => {
  const safeTotalPages = Math.max(1, totalPages);
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-border-subtle text-[11px] text-text-secondary',
        className,
      )}
    >
      <span>
        Mostrando {start}–{end} de {total} {itemLabel}
      </span>

      {variant === 'buttons' ? (
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="h-9 px-3.5 rounded-[10px] bg-surface-subtle hover:bg-surface-muted text-text-body text-xs font-medium disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Anterior
          </button>
          <span className="px-2 text-xs text-text-secondary tabular-nums">
            {page} / {safeTotalPages}
          </span>
          <button
            type="button"
            disabled={page >= safeTotalPages}
            onClick={() => onPageChange(page + 1)}
            className="h-9 px-3.5 rounded-[10px] bg-surface-subtle hover:bg-surface-muted text-text-body text-xs font-medium disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Siguiente
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-text-secondary tabular-nums">
            Página {page} de {safeTotalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Página anterior"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="h-8 w-8 rounded-[8px] flex items-center justify-center text-primary hover:bg-primary-soft disabled:text-text-muted disabled:hover:bg-transparent disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Página siguiente"
              disabled={page >= safeTotalPages}
              onClick={() => onPageChange(page + 1)}
              className="h-8 w-8 rounded-[8px] flex items-center justify-center text-primary hover:bg-primary-soft disabled:text-text-muted disabled:hover:bg-transparent disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
