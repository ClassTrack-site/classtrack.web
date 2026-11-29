import React from 'react';
import { Card, Badge, Button, InsetGroup } from '@/shared/components/ui';
import { History, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationMeta } from '@/shared/types/api.types';
import type { AttendanceAuditLog } from '../interfaces/attendance.types';

interface AttendanceAuditTabProps {
  auditLogs: AttendanceAuditLog[];
  auditMeta: PaginationMeta | null;
  onPageChange: React.Dispatch<React.SetStateAction<number>>;
}

export const AttendanceAuditTab: React.FC<AttendanceAuditTabProps> = ({
  auditLogs,
  auditMeta,
  onPageChange,
}) => {
  if (auditLogs.length === 0) {
    return (
      <Card className="p-8 text-center space-y-2">
        <History className="h-8 w-8 text-slate-300 mx-auto" />
        <p className="text-sm font-semibold text-slate-700">
          No existen modificaciones registradas para esta sesión
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <InsetGroup title={`Historial Inmutable de Auditoría (${auditMeta?.total ?? auditLogs.length})`}>
        {auditLogs.map((log) => (
          <div key={log.id} className="p-4 text-xs space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900">
                {log.studentFirstName} {log.studentLastName} ({log.studentDocument})
              </span>
              <span className="text-slate-400">
                {new Date(log.modifiedAt).toLocaleString('es-CO')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="neutral" size="sm">{log.previousStatus}</Badge>
              <span className="text-slate-400">→</span>
              <Badge variant="sky" size="sm">{log.newStatus}</Badge>
            </div>
            <p className="text-slate-600">
              <span className="font-semibold">Motivo:</span> {log.reason}
            </p>
            <p className="text-slate-400">
              Modificado por {log.modifiedByFirstName} {log.modifiedByLastName} ({log.modifiedByRole})
            </p>
          </div>
        ))}
      </InsetGroup>

      {auditMeta && auditMeta.totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <Button
            size="sm"
            variant="outline"
            disabled={!auditMeta.hasPrevPage}
            onClick={() => onPageChange((p) => Math.max(1, p - 1))}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Anterior
          </Button>
          <span className="text-xs font-semibold text-slate-500">
            Página {auditMeta.page} de {auditMeta.totalPages}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={!auditMeta.hasNextPage}
            onClick={() => onPageChange((p) => p + 1)}
            rightIcon={<ChevronRight className="h-4 w-4" />}
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  );
};
