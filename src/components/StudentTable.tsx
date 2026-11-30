import { ArrowUpDown, Eye, Pencil, Trash2 } from 'lucide-react';
import { Student, StudentFilters } from '../types/student';
import { StatusIndicator } from './StatusIndicator';
import { StudentAvatar } from './StudentAvatar';

interface StudentTableProps {
  students: Student[];
  sortBy: StudentFilters['sortBy'];
  onSortChange: (sortBy: StudentFilters['sortBy']) => void;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentTable({
  students,
  sortBy,
  onSortChange,
  onView,
  onEdit,
  onDelete,
}: StudentTableProps) {
  const toggleNameSort = () => {
    onSortChange(sortBy === 'nameAsc' ? 'nameDesc' : 'nameAsc');
  };

  const toggleDateSort = () => {
    onSortChange(sortBy === 'newest' ? 'oldest' : 'newest');
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <th className="py-3 pl-4 pr-3 whitespace-nowrap">Student ID</th>
            <th className="px-3 py-3 whitespace-nowrap">Avatar</th>
            <th className="px-3 py-3 whitespace-nowrap">
              <button
                type="button"
                onClick={toggleNameSort}
                className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Student Name</span>
                <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </button>
            </th>
            <th className="px-3 py-3 whitespace-nowrap">Email</th>
            <th className="px-3 py-3 whitespace-nowrap">Phone Number</th>
            <th className="px-3 py-3 whitespace-nowrap">Department</th>
            <th className="px-3 py-3 whitespace-nowrap">Course</th>
            <th className="px-3 py-3 whitespace-nowrap">
              <button
                type="button"
                onClick={toggleDateSort}
                className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Admission Date</span>
                <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </button>
            </th>
            <th className="px-3 py-3 whitespace-nowrap">Status</th>
            <th className="py-3 pl-3 pr-4 text-right whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {students.map((student) => (
            <tr
              key={student.id}
              className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
            >
              <td className="py-3 pl-4 pr-3 font-mono text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                {student.studentId}
              </td>
              <td className="px-3 py-3 whitespace-nowrap">
                <StudentAvatar
                  name={student.fullName}
                  photoUrl={student.profilePhoto}
                  size="sm"
                />
              </td>
              <td className="px-3 py-3">
                <button
                  type="button"
                  onClick={() => onView(student)}
                  className="font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 text-left transition-colors whitespace-nowrap"
                >
                  {student.fullName}
                </button>
              </td>
              <td className="px-3 py-3 text-xs text-slate-600 dark:text-slate-300 max-w-[210px] truncate">
                {student.email}
              </td>
              <td className="px-3 py-3 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {student.mobileNumber}
              </td>
              <td className="px-3 py-3 text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap">
                {student.department}
              </td>
              <td className="px-3 py-3 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {student.program} · {student.semester}
              </td>
              <td className="px-3 py-3 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {student.admissionDate}
              </td>
              <td className="px-3 py-3 whitespace-nowrap">
                <StatusIndicator status={student.status} />
              </td>
              <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                <div className="inline-flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => onView(student)}
                    aria-label={`View ${student.fullName}`}
                    title="View profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(student)}
                    aria-label={`Edit ${student.fullName}`}
                    title="Edit record"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-400 transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(student)}
                    aria-label={`Delete ${student.fullName}`}
                    title="Delete record"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/60 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
