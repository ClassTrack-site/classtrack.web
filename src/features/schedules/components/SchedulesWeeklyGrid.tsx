import React, { useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import type { CalendarEventItem } from '@/features/academic';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import type { ScheduleItem } from '../interfaces/schedules.types';
import { MobileScheduleDayList } from './MobileScheduleDayList';

interface SchedulesWeeklyGridProps {
  schedules: ScheduleItem[];
  calendarEvents: CalendarEventItem[];
  dayNumber: number;
  onSelectDay: (day: number) => void;
  title: string;
  isSchoolAdmin: boolean;
  onDeleteSchedule: (schedule: ScheduleItem) => void;
}

interface WeekDayInfo {
  dayOfWeek: number;
  label: string;
  shortLabel: string;
  dateIso: string;
  isToday: boolean;
  nonTeachingEvent?: CalendarEventItem;
}

function getCurrentWeekDays(calendarEvents: CalendarEventItem[]): WeekDayInfo[] {
  const now = new Date();
  const jsDay = now.getDay();
  const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);
  const todayIso = now.toISOString().slice(0, 10);
  const fullNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const shortNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];

  return fullNames.map((name, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const iso = d.toISOString().slice(0, 10);
    const nonTeaching = calendarEvents.find(
      (ev) => ev.isNonTeachingDay && iso >= String(ev.startDate).slice(0, 10) && iso <= String(ev.endDate).slice(0, 10),
    );
    return {
      dayOfWeek: idx + 1,
      label: `${name} ${d.getDate()}`,
      shortLabel: `${shortNames[idx]} ${d.getDate()}`,
      dateIso: iso,
      isToday: iso === todayIso,
      nonTeachingEvent: nonTeaching,
    };
  });
}

export const SchedulesWeeklyGrid: React.FC<SchedulesWeeklyGridProps> = ({
  schedules,
  calendarEvents,
  dayNumber,
  onSelectDay,
  title,
  isSchoolAdmin,
  onDeleteSchedule,
}) => {
  const weekDays = useMemo(() => getCurrentWeekDays(calendarEvents), [calendarEvents]);

  const timeSlots = useMemo(() => {
    const set = new Set<string>();
    schedules.forEach((s) => set.add(s.startTime.slice(0, 5)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [schedules]);

  const mobileDaySchedules = useMemo(
    () =>
      schedules
        .filter((s) => s.dayOfWeek === dayNumber)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [schedules, dayNumber],
  );

  const weekRangeLabel = `${weekDays[0]?.dateIso || ''} – ${weekDays[weekDays.length - 1]?.dateIso || ''}`;

  return (
    <div className="bg-surface rounded-[18px] border border-border/80 p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-[19px] font-semibold text-text-primary tracking-tight">{title}</h2>
          <p className="text-[12px] text-text-secondary mt-1">{weekRangeLabel}</p>
        </div>
        <p className="text-[11px] text-text-secondary">Horario semanal institucional</p>
      </div>

      {/* Selector y tarjetas apiladas en móvil */}
      <MobileScheduleDayList
        schedules={mobileDaySchedules}
        weekDays={weekDays}
        dayNumber={dayNumber}
        onSelectDay={onSelectDay}
        isSchoolAdmin={isSchoolAdmin}
        onDeleteSchedule={onDeleteSchedule}
      />

      {/* Matriz semanal de 5 columnas en escritorio (Figma 09 · Horarios semanales) */}
      <div className="hidden lg:block overflow-x-auto">
        <div className="min-w-[820px] space-y-3">
          <div className="grid grid-cols-[76px_repeat(5,1fr)] gap-2.5 items-center">
            <div />
            {weekDays.map((day) => (
              <div
                key={day.dayOfWeek}
                className={`h-[40px] rounded-[9px] px-4 flex items-center text-[12px] font-semibold ${
                  day.isToday || day.dayOfWeek === dayNumber
                    ? 'bg-primary-soft text-primary-hover'
                    : 'bg-surface-subtle text-text-secondary'
                }`}
              >
                {day.label}
              </div>
            ))}
          </div>

          {timeSlots.length === 0 ? (
            <div className="py-12 text-center text-[13px] text-text-secondary border-t border-border-subtle">
              No hay franjas horarias configuradas con los filtros actuales.
            </div>
          ) : (
            <div className="divide-y divide-border-subtle border-t border-border-subtle">
              {timeSlots.map((slotStart) => (
                <div
                  key={slotStart}
                  className="grid grid-cols-[76px_repeat(5,1fr)] gap-2.5 py-2.5 items-stretch"
                >
                  <div className="pt-2 text-[11px] font-medium text-text-secondary tabular-nums">
                    {slotStart}
                  </div>
                  {weekDays.map((day) => {
                    if (day.nonTeachingEvent) {
                      return (
                        <div
                          key={day.dayOfWeek}
                          className="rounded-[10px] bg-surface-subtle p-3 flex flex-col justify-center text-left min-h-[84px]"
                        >
                          <p className="text-[10px] font-semibold text-text-secondary uppercase">
                            No lectivo
                          </p>
                          <p className="text-[12px] font-medium text-text-primary truncate mt-1">
                            {day.nonTeachingEvent.name}
                          </p>
                        </div>
                      );
                    }

                    const matches = schedules.filter(
                      (s) => s.dayOfWeek === day.dayOfWeek && s.startTime.slice(0, 5) === slotStart,
                    );

                    if (matches.length === 0) {
                      return (
                        <div
                          key={day.dayOfWeek}
                          className="rounded-[10px] border border-dashed border-border/70 min-h-[84px]"
                        />
                      );
                    }

                    return (
                      <div key={day.dayOfWeek} className="space-y-1.5">
                        {matches.map((item) => {
                          const palette = getSubjectColorStyle(item.subjectName);
                          return (
                            <div
                              key={item.id}
                              className={`group relative rounded-[10px] p-3 pl-3.5 min-h-[84px] flex flex-col justify-between ${palette.bg}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-[2px] ${palette.bar}`}
                              />
                              <div className="flex items-start justify-between gap-1">
                                <p className={`text-[12px] font-semibold leading-snug truncate ${palette.title}`}>
                                  {item.subjectName}
                                </p>
                                {isSchoolAdmin && (
                                  <button
                                    type="button"
                                    title="Desactivar franja"
                                    aria-label={`Desactivar franja de ${item.subjectName}`}
                                    onClick={() => onDeleteSchedule(item)}
                                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 h-6 w-6 rounded-[6px] hover:bg-surface text-danger flex items-center justify-center shrink-0 transition-opacity cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                              <div className="space-y-0.5 mt-1">
                                <p className="text-[10px] text-text-body truncate">
                                  {item.teacherFirstName} {item.teacherLastName}
                                </p>
                                <p className="text-[10px] text-text-secondary truncate">
                                  {item.groupName} · {item.classroomName}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="text-[11px] text-text-secondary pt-1">
        Cada franja conserva su vigencia, docente y aula asignados.
      </p>
    </div>
  );
};
