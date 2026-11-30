import React from 'react';
import { Search } from 'lucide-react';
import { Badge, Card, Input, PaginationBar } from '@/shared/components/ui';
import type { PaginationMeta } from '@/shared/types/api.types';
import type { SchoolItem } from '../interfaces/schools.types';

interface SchoolsDirectoryTableProps {
  schools: SchoolItem[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  meta: PaginationMeta | null;
  totalSchools: number;
  onSelectSchool: (id: string) => void;
  onPageChange: (page: number) => void;
}

export const SchoolsDirectoryTable: React.FC<SchoolsDirectoryTableProps> = ({
  schools,
  searchQuery,
  onSearchChange,
  meta,
  totalSchools,
  onSelectSchool,
  onPageChange,
}) => {
  return (
    <Card className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">
            Directorio de colegios
          </h2>
          <p className="text-[12px] text-text-secondary mt-1">
            Instituciones con espacios de trabajo independientes.
          </p>
        </div>
        <div className="w-full sm:w-[320px]">
          <Input
            compact
            aria-label="Buscar colegio por nombre o código"
            placeholder="Buscar por nombre o código"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            leftIcon={<Search className="h-3.5 w-3.5" />}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[680px]">
          <div className="bg-surface-subtle rounded-[8px] px-3.5 py-2.5 grid grid-cols-12 text-[9px] font-semibold uppercase tracking-wider text-text-secondary">
            <span className="col-span-5">INSTITUCIÓN</span>
            <span className="col-span-2">CÓDIGO</span>
            <span className="col-span-2">ZONA HORARIA</span>
            <span className="col-span-2">ESTADO</span>
            <span className="col-span-1 text-right" />
          </div>

          {schools.length === 0 ? (
            <div className="py-10 text-center text-[13px] text-text-secondary">
              No se encontraron colegios para el criterio ingresado.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {schools.map((school) => (
                <div
                  key={school.id}
                  className="px-3.5 py-4 grid grid-cols-12 items-center gap-3 text-[13px]"
                >
                  <div className="col-span-5 min-w-0">
                    <p className="font-medium text-text-primary truncate">{school.name}</p>
                    <p className="text-[11px] text-text-secondary truncate mt-0.5">
                      {school.schemaName}
                      {school.contactEmail ? ` · ${school.contactEmail}` : ''}
                    </p>
                  </div>
                  <span className="col-span-2 text-text-body font-medium tabular-nums">
                    {school.code}
                  </span>
                  <span className="col-span-2 text-text-body truncate">{school.timezone}</span>
                  <div className="col-span-2">
                    <Badge variant={school.isActive ? 'present' : 'neutral'} size="sm">
                      {school.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectSchool(school.id)}
                      className="text-[12px] font-medium text-primary hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Ver detalle →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <PaginationBar
        variant="buttons"
        page={meta?.page ?? 1}
        totalPages={meta?.totalPages ?? 1}
        total={totalSchools}
        pageSize={meta?.limit ?? 20}
        itemLabel="instituciones"
        onPageChange={onPageChange}
      />
    </Card>
  );
};
