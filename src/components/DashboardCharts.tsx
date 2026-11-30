import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Pie,
  PieChart,
} from 'recharts';
import { Student } from '../types/student';
import { ThemeMode } from '../utils/storage';

interface DashboardChartsProps {
  students: Student[];
  theme: ThemeMode;
}

const GENDER_COLORS = ['#1E293B', '#4F46E5', '#64748B'];
const GENDER_COLORS_DARK = ['#38BDF8', '#818CF8', '#94A3B8'];

export function DashboardCharts({ students, theme }: DashboardChartsProps) {
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F1F5F9' : '#0F172A';

  const departmentData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const student of students) {
      counts.set(student.department, (counts.get(student.department) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([department, count]) => ({
        department:
          department.length > 16 ? `${department.slice(0, 14)}…` : department,
        fullDepartment: department,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [students]);

  const genderData = useMemo(() => {
    const male = students.filter((s) => s.gender === 'Male').length;
    const female = students.filter((s) => s.gender === 'Female').length;
    const other = students.filter((s) => s.gender === 'Other').length;
    return [
      { name: 'Male', value: male },
      { name: 'Female', value: female },
      ...(other > 0 ? [{ name: 'Other', value: other }] : []),
    ].filter((item) => item.value > 0);
  }, [students]);

  const monthlyData = useMemo(() => {
    const monthCounts = new Map<string, number>();
    for (const student of students) {
      const dateSource = student.admissionDate || student.createdAt.slice(0, 10);
      const monthKey = dateSource.slice(0, 7);
      if (/^\d{4}-\d{2}$/.test(monthKey)) {
        monthCounts.set(monthKey, (monthCounts.get(monthKey) ?? 0) + 1);
      }
    }

    return Array.from(monthCounts.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-8)
      .map(([monthKey, count]) => {
        const [year, month] = monthKey.split('-').map(Number);
        const label = new Date(year, month - 1, 1).toLocaleDateString('en-US', {
          month: 'short',
          year: '2-digit',
        });
        return { month: label, count };
      });
  }, [students]);

  const palette = isDark ? GENDER_COLORS_DARK : GENDER_COLORS;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="xl:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Students by Department
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Distribution across active academic programs
            </p>
          </div>
        </div>

        {departmentData.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-slate-400">
            No department data available
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={departmentData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="department"
                  width={122}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(99,102,241,0.08)' : 'rgba(79,70,229,0.06)' }}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    borderRadius: '0.5rem',
                    color: tooltipText,
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`${value ?? 0} students`, 'Enrolled']}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.fullDepartment ?? ''
                  }
                />
                <Bar
                  dataKey="count"
                  fill={isDark ? '#818CF8' : '#4F46E5'}
                  radius={[0, 6, 6, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="xl:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div className="mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Monthly Registration Trend
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Admissions recorded per month
          </p>
        </div>

        {monthlyData.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-slate-400">
            No registration trend data available
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyData}
                margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="regTrendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={isDark ? '#818CF8' : '#4F46E5'}
                      stopOpacity={0.28}
                    />
                    <stop
                      offset="95%"
                      stopColor={isDark ? '#818CF8' : '#4F46E5'}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    borderRadius: '0.5rem',
                    color: tooltipText,
                    fontSize: '12px',
                  }}
                  formatter={(value) => [`${value ?? 0} registrations`, 'Count']}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke={isDark ? '#818CF8' : '#4F46E5'}
                  strokeWidth={2}
                  fill="url(#regTrendGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="xl:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col">
        <div className="mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Gender Distribution
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enrollment demographic split
          </p>
        </div>

        {genderData.length === 0 ? (
          <div className="flex flex-1 min-h-56 items-center justify-center text-sm text-slate-400">
            No demographic data available
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-between">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={74}
                    paddingAngle={3}
                  >
                    {genderData.map((entry, idx) => (
                      <Cell key={entry.name} fill={palette[idx % palette.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderColor: tooltipBorder,
                      borderRadius: '0.5rem',
                      color: tooltipText,
                      fontSize: '12px',
                    }}
                    formatter={(value, name) => [`${value ?? 0} students`, String(name ?? '')]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
              {genderData.map((item, idx) => {
                const pct =
                  students.length > 0 ? Math.round((item.value / students.length) * 100) : 0;
                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <span
                        className="h-2.5 w-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: palette[idx % palette.length] }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono text-slate-900 dark:text-slate-100 tabular-nums">
                      {item.value} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
