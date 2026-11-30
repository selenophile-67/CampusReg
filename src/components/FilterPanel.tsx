import { RotateCcw } from 'lucide-react';
import {
  ACADEMIC_SESSIONS,
  DEPARTMENTS,
  GENDERS,
  SEMESTERS,
  STUDENT_STATUSES,
} from '../data/demoStudents';
import { StudentFilters } from '../types/student';

interface FilterPanelProps {
  filters: StudentFilters;
  onChange: <K extends keyof StudentFilters>(key: K, value: StudentFilters[K]) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
  availableDepartments?: string[];
  availableSessions?: string[];
}

export function FilterPanel({
  filters,
  onChange,
  onClearAll,
  hasActiveFilters,
  availableDepartments,
  availableSessions,
}: FilterPanelProps) {
  const departments = Array.from(
    new Set([...DEPARTMENTS, ...(availableDepartments ?? [])])
  ).sort();
  const sessions = Array.from(
    new Set([...ACADEMIC_SESSIONS, ...(availableSessions ?? [])])
  ).sort((a, b) => b.localeCompare(a));

  const selectClass =
    'h-9 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-colors';

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      <div>
        <label htmlFor="filter-department" className="sr-only">
          Filter by department
        </label>
        <select
          id="filter-department"
          value={filters.department}
          onChange={(e) => onChange('department', e.target.value)}
          className={selectClass}
        >
          <option value="all">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-gender" className="sr-only">
          Filter by gender
        </label>
        <select
          id="filter-gender"
          value={filters.gender}
          onChange={(e) => onChange('gender', e.target.value)}
          className={selectClass}
        >
          <option value="all">All Genders</option>
          {GENDERS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-semester" className="sr-only">
          Filter by semester
        </label>
        <select
          id="filter-semester"
          value={filters.semester}
          onChange={(e) => onChange('semester', e.target.value)}
          className={selectClass}
        >
          <option value="all">All Semesters</option>
          {SEMESTERS.map((sem) => (
            <option key={sem} value={sem}>
              {sem}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-session" className="sr-only">
          Filter by academic session
        </label>
        <select
          id="filter-session"
          value={filters.academicSession}
          onChange={(e) => onChange('academicSession', e.target.value)}
          className={selectClass}
        >
          <option value="all">All Academic Years</option>
          {sessions.map((session) => (
            <option key={session} value={session}>
              {session}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-status" className="sr-only">
          Filter by status
        </label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) => onChange('status', e.target.value)}
          className={selectClass}
        >
          <option value="all">All Statuses</option>
          {STUDENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="sort-students" className="sr-only">
          Sort students
        </label>
        <select
          id="sort-students"
          value={filters.sortBy}
          onChange={(e) =>
            onChange('sortBy', e.target.value as StudentFilters['sortBy'])
          }
          className={selectClass}
        >
          <option value="newest">Newest Admission</option>
          <option value="oldest">Oldest Admission</option>
          <option value="nameAsc">Name (A–Z)</option>
          <option value="nameDesc">Name (Z–A)</option>
          <option value="idAsc">Student ID</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            title="Clear all filters"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>
    </div>
  );
}
