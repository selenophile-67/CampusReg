import {
  ArrowRight,
  CalendarPlus,
  Eye,
  UserCheck,
  UserRound,
  Users,
} from 'lucide-react';
import { useMemo } from 'react';
import { DashboardCharts } from '../components/DashboardCharts';
import { StatCard } from '../components/StatCard';
import { StatusIndicator } from '../components/StatusIndicator';
import { StudentAvatar } from '../components/StudentAvatar';
import { StudentStatistics } from '../hooks/useStudents';
import { AppView, Student } from '../types/student';
import { ThemeMode } from '../utils/storage';

interface DashboardProps {
  students: Student[];
  statistics: StudentStatistics;
  theme: ThemeMode;
  onNavigate: (view: AppView) => void;
  onViewStudent: (student: Student) => void;
}

export function Dashboard({
  students,
  statistics,
  theme,
  onNavigate,
  onViewStudent,
}: DashboardProps) {
  const recentStudents = useMemo(() => {
    return [...students]
      .sort((a, b) => {
        const dateA = b.admissionDate || b.createdAt.slice(0, 10);
        const dateB = a.admissionDate || a.createdAt.slice(0, 10);
        const cmp = dateA.localeCompare(dateB);
        if (cmp !== 0) return cmp;
        return b.createdAt.localeCompare(a.createdAt);
      })
      .slice(0, 5);
  }, [students]);

  const malePct =
    statistics.total > 0 ? Math.round((statistics.male / statistics.total) * 100) : 0;
  const femalePct =
    statistics.total > 0 ? Math.round((statistics.female / statistics.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total Students"
          value={statistics.total}
          indicator={`Across ${statistics.departmentCount} ${
            statistics.departmentCount === 1 ? 'department' : 'departments'
          }`}
          icon={Users}
          tone="navy"
        />
        <StatCard
          label="Active Students"
          value={statistics.active}
          indicator={`${statistics.activeRate}% currently enrolled`}
          icon={UserCheck}
          tone="emerald"
        />
        <StatCard
          label="Recently Registered"
          value={statistics.recent}
          indicator="Admitted in last 30 days"
          icon={CalendarPlus}
          tone="indigo"
        />
        <StatCard
          label="Male Students"
          value={statistics.male}
          indicator={`${malePct}% of student body`}
          icon={UserRound}
          tone="sky"
        />
        <StatCard
          label="Female Students"
          value={statistics.female}
          indicator={`${femalePct}% of student body`}
          icon={UserRound}
          tone="slate"
        />
      </div>

      <DashboardCharts students={students} theme={theme} />

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Recent Registrations
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest student records added to the institution directory
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('students')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors whitespace-nowrap"
          >
            <span>View All Records</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {recentStudents.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No student records found
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Register your first student to populate recent activity and analytics.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="mt-4 inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              Register Student
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {recentStudents.map((student) => (
              <div
                key={student.id}
                className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <StudentAvatar
                    name={student.fullName}
                    photoUrl={student.profilePhoto}
                    size="md"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onViewStudent(student)}
                        className="font-medium text-sm text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 truncate text-left transition-colors"
                      >
                        {student.fullName}
                      </button>
                      <span className="font-mono text-xs text-slate-400 dark:text-slate-500 hidden sm:inline">
                        {student.studentId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {student.department} · {student.program} · {student.semester}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 pl-12 sm:pl-0">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {student.admissionDate}
                  </span>
                  <StatusIndicator status={student.status} />
                  <button
                    type="button"
                    onClick={() => onViewStudent(student)}
                    aria-label={`View profile of ${student.fullName}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
