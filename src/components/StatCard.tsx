import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  indicator: string;
  icon: LucideIcon;
  tone?: 'navy' | 'emerald' | 'indigo' | 'sky' | 'slate';
}

const TONE_MAP = {
  navy: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
  indigo: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400',
  sky: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-400',
  slate: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export function StatCard({
  label,
  value,
  indicator,
  icon: Icon,
  tone = 'navy',
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
            {label}
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${TONE_MAP[tone]}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 truncate">{indicator}</p>
    </div>
  );
}
