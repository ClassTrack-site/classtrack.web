import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Badge,
  Button,
  InsetGroup,
  InsetItem,
  SegmentedControl,
} from '@/shared/components/ui';
import {
  GraduationCap,
  Download,
  Calendar,
  ChevronRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useMyGroupDirector } from '../hooks/useMyGroupDirector';
import { StudentGuardianSheet } from '../components/StudentGuardianSheet';

export const MyGroupDirectorPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    group,
    students,
    groupSessions,
    selectedStudent,
    setSelectedStudent,
    studentProfile,
    isLoadingStudentProfile,
    activeTab,
    setActiveTab,
    isLoading,
    isDownloading,
    isDownloadingStudent,
    error,
    fetchGroupData,
    handleOpenStudentDetail,
    downloadGroupReport,
    downloadStudentBoletin,
  } = useMyGroupDirector();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-2">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-xs text-slate-500 font-medium">Cargando directorio de tu grupo...</p>
      </div>
    );
  }

  if (!group) {
    return (
      <Card className="p-6 text-center space-y-2 max-w-md mx-auto">
        <p className="text-sm text-slate-700 font-medium">
          {error || 'No tienes un grupo asignado como director.'}
        </p>
        <Button size="sm" variant="secondary" onClick={() => void fetchGroupData()}>
          Reintentar
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-5 max-w-2xl md:max-w-4xl mx-auto pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Monitoreo: {group.name}
            </h1>
            <Badge variant="sky" size="sm">
              Año {group.schoolYear}
            </Badge>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Director:{' '}
            {group.directorFirstName
              ? `${group.directorFirstName} ${group.directorLastName}`
              : 'Asignado'}{' '}
            • {students.length} Estudiantes Matriculados
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className="font-bold self-start md:self-auto"
          leftIcon={
            isDownloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )
          }
          disabled={isDownloading}
          onClick={() => void downloadGroupReport()}
        >
          {isDownloading ? 'Generando Excel...' : 'Descargar Consolidado (Excel)'}
        </Button>
      </div>

      {error && (
        <Card className="p-4 bg-rose-50 border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </Card>
      )}

      <SegmentedControl
        options={[
          { value: 'students', label: `Estudiantes (${students.length})` },
          { value: 'sessions', label: `Sesiones Recientes (${groupSessions.length})` },
        ]}
        value={activeTab}
        onChange={(val) => setActiveTab(val as 'students' | 'sessions')}
      />

      {activeTab === 'students' && (
        <InsetGroup
          title="Listado Oficial de Alumnos"
          footer="Toca un estudiante para consultar el contacto de su acudiente o exportar su boletín individual consolidado."
        >
          {students.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No hay estudiantes matriculados en este grupo.
            </div>
          ) : (
            students.map((st) => (
              <InsetItem
                key={st.id}
                clickable
                onClick={() => void handleOpenStudentDetail(st)}
                title={`${st.firstName} ${st.lastName}`}
                subtitle={`Doc: ${st.documentType} ${st.documentNumber} • ${st.email}`}
                icon={<GraduationCap className="h-4 w-4" />}
                iconBg="bg-sky-100 text-primary"
                trailing={
                  <div className="flex items-center gap-2">
                    <Badge variant="present" size="sm">
                      Matriculado
                    </Badge>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                }
              />
            ))
          )}
        </InsetGroup>
      )}

      {activeTab === 'sessions' && (
        <InsetGroup
          title="Sesiones del Grupo (Últimos 7 días)"
          footer="Como Director de Grupo puedes justificar excusas médicas/familiares dentro de las 72 horas."
        >
          {groupSessions.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No hay sesiones registradas para este grupo en los últimos 7 días.
            </div>
          ) : (
            groupSessions.map((ses) => (
              <InsetItem
                key={ses.id}
                clickable={ses.status !== 'cancelled' && ses.status !== 'rescheduled'}
                onClick={() => navigate(`/sessions/${ses.id}/attendance`)}
                title={`${ses.subjectName} • ${String(ses.date).slice(0, 10)}`}
                subtitle={`${ses.startTime.slice(0, 5)}-${ses.endTime.slice(0, 5)} • ${ses.classroomName} • Prof. ${ses.teacherFirstName} ${ses.teacherLastName}`}
                icon={<Calendar className="h-4 w-4" />}
                trailing={
                  <Badge
                    variant={
                      ses.status === 'completed'
                        ? 'present'
                        : ses.status === 'cancelled'
                          ? 'absent'
                          : ses.status === 'rescheduled'
                            ? 'warning'
                            : 'sky'
                    }
                    size="sm"
                  >
                    {ses.status === 'completed'
                      ? 'Completada'
                      : ses.status === 'cancelled'
                        ? 'Cancelada'
                        : ses.status === 'rescheduled'
                          ? 'Reprogramada'
                          : 'Programada'}
                  </Badge>
                }
              />
            ))
          )}
        </InsetGroup>
      )}

      <StudentGuardianSheet
        selectedStudent={selectedStudent}
        studentProfile={studentProfile}
        isLoadingStudentProfile={isLoadingStudentProfile}
        isDownloadingStudent={isDownloadingStudent}
        onDownloadBoletin={(st) => void downloadStudentBoletin(st)}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
};
