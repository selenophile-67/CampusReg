import {
  BookOpen,
  Calendar,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldAlert,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { Student } from '../types/student';
import { StatusIndicator } from './StatusIndicator';
import { StudentAvatar } from './StudentAvatar';

interface StudentProfileProps {
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function calculateAge(dob: string): string {
  if (!dob) return '—';
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return '—';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return `${age} yrs`;
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function StudentProfile({
  student,
  onClose,
  onEdit,
  onDelete,
}: StudentProfileProps) {
  useEffect(() => {
    if (!student) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-profile-name"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-5">
          <div className="flex items-center gap-4 min-w-0">
            <StudentAvatar
              name={student.fullName}
              photoUrl={student.profilePhoto}
              size="lg"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  id="student-profile-name"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 truncate"
                >
                  {student.fullName}
                </h2>
                <StatusIndicator status={student.status} />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                  {student.studentId}
                </span>
                <span aria-hidden="true">·</span>
                <span>{student.department}</span>
                <span aria-hidden="true">·</span>
                <span>{student.program}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <section>
            <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Personal & Contact Information</span>
            </h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Email Address</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100 break-all">
                  <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>{student.email}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Mobile Number</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                  <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>{student.mobileNumber}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Date of Birth</dt>
                <dd className="mt-0.5 font-mono text-slate-900 dark:text-slate-100">
                  {student.dateOfBirth} ({calculateAge(student.dateOfBirth)})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Gender</dt>
                <dd className="mt-0.5 text-slate-900 dark:text-slate-100">{student.gender}</dd>
              </div>
            </dl>
          </section>

          <hr className="border-slate-100 dark:border-slate-800" />

          <section>
            <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Academic Enrollment</span>
            </h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Department</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {student.department}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Degree / Program</dt>
                <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                  {student.program}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Current Semester</dt>
                <dd className="mt-0.5 text-slate-900 dark:text-slate-100">{student.semester}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Academic Session</dt>
                <dd className="mt-0.5 font-mono text-slate-900 dark:text-slate-100">
                  {student.academicSession}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Admission Date</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-mono text-slate-900 dark:text-slate-100">
                  <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>{student.admissionDate}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Record Registered</dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {formatTimestamp(student.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          <hr className="border-slate-100 dark:border-slate-800" />

          <section>
            <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Residential Address</span>
            </h3>
            <p className="text-sm text-slate-900 dark:text-slate-100">
              {student.fullAddress}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {student.city}, {student.state} {student.postalCode} · {student.country}
            </p>
          </section>

          <hr className="border-slate-100 dark:border-slate-800" />

          <section>
            <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Guardian & Emergency Contact</span>
            </h3>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Guardian Name</dt>
                <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                  {student.guardianName || 'Not provided'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Guardian Contact</dt>
                <dd className="mt-0.5 font-mono text-slate-900 dark:text-slate-100">
                  {student.guardianContact || 'Not provided'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Emergency Contact</dt>
                <dd className="mt-0.5 font-mono text-slate-900 dark:text-slate-100">
                  {student.emergencyContact || 'Not provided'}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80 px-6 py-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Last updated {formatTimestamp(student.updatedAt)}
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDelete(student)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 px-3.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete</span>
            </button>
            <button
              type="button"
              onClick={() => onEdit(student)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Student</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
