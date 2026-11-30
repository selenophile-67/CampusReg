import { CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { StudentStatus } from '../types/student';

interface StatusIndicatorProps {
  status: StudentStatus;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  if (status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Active</span>
      </span>
    );
  }

  if (status === 'Inactive') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Inactive</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
      <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Graduated</span>
    </span>
  );
}
