import { Eye, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import { Student } from '../types/student';
import { StatusIndicator } from './StatusIndicator';
import { StudentAvatar } from './StudentAvatar';

interface StudentCardProps {
  student: Student;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentCard({ student, onView, onEdit, onDelete }: StudentCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <StudentAvatar name={student.fullName} photoUrl={student.profilePhoto} size="md" />
          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {student.fullName}
            </h3>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
              {student.studentId}
            </p>
          </div>
        </div>
        <StatusIndicator status={student.status} />
      </div>

      <div className="mt-3.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-medium">
          <span className="truncate">{student.department}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="shrink-0">{student.program}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="shrink-0">{student.semester}</span>
        </div>

        <div className="flex items-center gap-2 truncate text-slate-500 dark:text-slate-400">
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{student.email}</span>
        </div>

        <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2 truncate">
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono truncate">{student.mobileNumber}</span>
          </span>
          <span className="font-mono shrink-0">{student.admissionDate}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
        <button
          type="button"
          onClick={() => onView(student)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View</span>
        </button>
        <button
          type="button"
          onClick={() => onEdit(student)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>
        <button
          type="button"
          onClick={() => onDelete(student)}
          aria-label={`Delete ${student.fullName}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-900/60 px-3 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </article>
  );
}
