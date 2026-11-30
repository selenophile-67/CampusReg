import { Download, RotateCcw, UserPlus, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { FilterPanel } from '../components/FilterPanel';
import { Pagination } from '../components/Pagination';
import { SearchBar } from '../components/SearchBar';
import { StudentCard } from '../components/StudentCard';
import { StudentTable } from '../components/StudentTable';
import { AppView, Student, StudentFilters } from '../types/student';
import { exportStudentsToCSV } from '../utils/exportCSV';

interface StudentsPageProps {
  students: Student[];
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  onNavigate: (view: AppView) => void;
  onRestoreDemo: () => void;
}

const DEFAULT_FILTERS: StudentFilters = {
  search: '',
  department: 'all',
  gender: 'all',
  semester: 'all',
  academicSession: 'all',
  status: 'all',
  sortBy: 'newest',
};

const PAGE_SIZE = 8;

export function StudentsPage({
  students,
  onView,
  onEdit,
  onDelete,
  onNavigate,
  onRestoreDemo,
}: StudentsPageProps) {
  const [filters, setFilters] = useState<StudentFilters>(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const availableDepartments = useMemo(
    () => Array.from(new Set(students.map((s) => s.department))),
    [students]
  );

  const availableSessions = useMemo(
    () => Array.from(new Set(students.map((s) => s.academicSession))),
    [students]
  );

  const hasActiveFilters = useMemo(() => {
    return (
      filters.search.trim() !== '' ||
      filters.department !== 'all' ||
      filters.gender !== 'all' ||
      filters.semester !== 'all' ||
      filters.academicSession !== 'all' ||
      filters.status !== 'all'
    );
  }, [filters]);

  const filteredStudents = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = students.filter((student) => {
      if (query) {
        const matchesSearch =
          student.fullName.toLowerCase().includes(query) ||
          student.studentId.toLowerCase().includes(query) ||
          student.email.toLowerCase().includes(query) ||
          student.department.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      if (filters.department !== 'all' && student.department !== filters.department) {
        return false;
      }
      if (filters.gender !== 'all' && student.gender !== filters.gender) {
        return false;
      }
      if (filters.semester !== 'all' && student.semester !== filters.semester) {
        return false;
      }
      if (
        filters.academicSession !== 'all' &&
        student.academicSession !== filters.academicSession
      ) {
        return false;
      }
      if (filters.status !== 'all' && student.status !== filters.status) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case 'oldest':
          return a.admissionDate.localeCompare(b.admissionDate);
        case 'nameAsc':
          return a.fullName.localeCompare(b.fullName);
        case 'nameDesc':
          return b.fullName.localeCompare(a.fullName);
        case 'idAsc':
          return a.studentId.localeCompare(b.studentId);
        case 'newest':
        default: {
          const cmp = b.admissionDate.localeCompare(a.admissionDate);
          return cmp !== 0 ? cmp : b.createdAt.localeCompare(a.createdAt);
        }
      }
    });
  }, [students, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredStudents.slice(start, start + PAGE_SIZE);
  }, [filteredStudents, currentPage]);

  const handleFilterChange = <K extends keyof StudentFilters>(
    key: K,
    value: StudentFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  };

  const handleExportCsv = () => {
    if (filteredStudents.length === 0) {
      toast.error('There are no matching student records to export.');
      return;
    }
    const filename = exportStudentsToCSV(filteredStudents);
    toast.success(`Exported ${filteredStudents.length} student records to ${filename}`);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={filters.search}
            onChange={(value) => handleFilterChange('search', value)}
          />
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
              {filteredStudents.length} of {students.length} matching
            </span>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredStudents.length === 0}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <FilterPanel
          filters={filters}
          onChange={handleFilterChange}
          onClearAll={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
          availableDepartments={availableDepartments}
          availableSessions={availableSessions}
        />
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {students.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              No students registered yet
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Start by registering a new student or load the sample institutional dataset to explore
              filtering and analytics.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Register First Student</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onRestoreDemo();
                  toast.success('Sample student dataset restored.');
                }}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Load Sample Data</span>
              </button>
            </div>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              No matching student records
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Adjust your search query or clear active filters to view all {students.length} records.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear All Filters</span>
            </button>
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <StudentTable
                students={paginatedStudents}
                sortBy={filters.sortBy}
                onSortChange={(sortBy) => handleFilterChange('sortBy', sortBy)}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 p-4 md:hidden">
              {paginatedStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredStudents.length}
              pageSize={PAGE_SIZE}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
