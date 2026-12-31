import React, { useMemo } from 'react';
import { Download } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { useEcosystem } from '../../context/EcosystemContext';

const ATTENDANCE_TREND = [
  { month: 'Jul', pct: 92.4 },
  { month: 'Aug', pct: 93.8 },
  { month: 'Sep', pct: 94.1 },
  { month: 'Oct', pct: 91.9 },
  { month: 'Nov', pct: 93.5 },
  { month: 'Dec', pct: 94.6 },
];

export const AnalyticsCenterModule: React.FC = () => {
  const { enquiries, faculty } = useSchool();
  const { students, invoices, results, applications } = useEcosystem();

  const feeStats = useMemo(() => {
    const billed = invoices.reduce((s, i) => s + i.amount, 0);
    const collected = invoices.reduce((s, i) => s + i.paidAmount, 0);
    return { billed, collected, pending: billed - collected };
  }, [invoices]);

  const conversionStages = useMemo(() => {
    const totalEnq = enquiries.length;
    const reviewed = enquiries.filter((e) => e.status !== 'New' && e.status !== 'Archived').length;
    const scheduled = enquiries.filter((e) => e.status === 'Scheduled' || e.status === 'Admitted').length;
    const apps = applications.length;
    const approved = applications.filter((a) => a.status === 'Approved').length + enquiries.filter((e) => e.status === 'Admitted').length;
    return [
      { label: 'Initial Enquiries', count: totalEnq },
      { label: 'Reviewed Enquiries', count: reviewed },
      { label: 'Interaction Scheduled', count: scheduled },
      { label: 'Full Applications', count: apps },
      { label: 'Approved / Admitted', count: approved },
    ];
  }, [enquiries, applications]);

  const maxFunnel = Math.max(1, ...conversionStages.map((s) => s.count));

  const subjectAverages = useMemo(() => {
    const map: Record<string, { sum: number; n: number }> = {};
    results.forEach((r) =>
      r.subjects.forEach((s) => {
        if (!map[s.subject]) map[s.subject] = { sum: 0, n: 0 };
        map[s.subject].sum += (s.marksObtained / s.maxMarks) * 100;
        map[s.subject].n += 1;
      })
    );
    return Object.entries(map).map(([subject, v]) => ({
      subject,
      avg: Math.round(v.sum / v.n),
    }));
  }, [results]);

  const exportAnalyticsCsv = () => {
    const lines = [
      'Metric,Value',
      `Sample Students,${students.length}`,
      `Sample Faculty,${faculty.length}`,
      `Admission Enquiries,${enquiries.length}`,
      `Admission Applications,${applications.length}`,
      `Fee Billed (INR Demo),${feeStats.billed}`,
      `Fee Collected (INR Demo),${feeStats.collected}`,
      `Fee Pending (INR Demo),${feeStats.pending}`,
      '',
      'Subject,Average Percent',
      ...subjectAverages.map((s) => `"${s.subject}",${s.avg}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'school-nexus-demo-analytics.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Build SVG polyline points for Attendance trend (85% to 100% scale)
  const polyPoints = ATTENDANCE_TREND.map((d, i) => {
    const x = 40 + i * 84;
    const y = 160 - ((d.pct - 85) / 15) * 120;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
            Analytics & Reporting Center (Demo Data)
          </h2>
          <p className="text-xs text-[#64748B]">
            Interactive visualizations built from current local demo records.
          </p>
        </div>
        <button
          onClick={exportAnalyticsCsv}
          className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export CSV Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Attendance Trend SVG Line Chart */}
        <div className="border border-[#E4DFD4] bg-white p-6 lg:col-span-7">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Monthly Attendance Trend (Illustrative Demo %)
          </h3>
          <svg viewBox="0 0 500 190" className="mt-4 w-full h-auto" role="img" aria-label="Monthly attendance trend line chart">
            {[100, 95, 90, 85].map((tick) => {
              const y = 160 - ((tick - 85) / 15) * 120;
              return (
                <g key={tick}>
                  <line x1="36" y1={y} x2="480" y2={y} stroke="#EAE6DC" strokeWidth="1" />
                  <text x="4" y={y + 4} fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                    {tick}%
                  </text>
                </g>
              );
            })}
            <polyline
              points={polyPoints}
              fill="none"
              stroke="#0B1F3A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {ATTENDANCE_TREND.map((d, i) => {
              const x = 40 + i * 84;
              const y = 160 - ((d.pct - 85) / 15) * 120;
              return (
                <g key={d.month}>
                  <circle cx={x} cy={y} r="4" fill="#C6A048" stroke="#0B1F3A" strokeWidth="1.5" />
                  <text x={x} y={y - 10} textAnchor="middle" fontSize="10" fill="#0B1F3A" fontFamily="IBM Plex Mono, monospace">
                    {d.pct}%
                  </text>
                  <text x={x} y="182" textAnchor="middle" fontSize="11" fill="#526071">
                    {d.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Admission Conversion Overview */}
        <div className="border border-[#E4DFD4] bg-white p-6 lg:col-span-5">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Admission Conversion Funnel
          </h3>
          <div className="mt-5 space-y-3.5">
            {conversionStages.map((st) => (
              <div key={st.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-[#334155]">{st.label}</span>
                  <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                    {st.count}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full bg-[#F3F0E9]">
                  <div
                    className="h-full bg-[#C6A048]"
                    style={{ width: `${Math.round((st.count / maxFunnel) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Analytics & Academic Performance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Fee Collection Analytics (INR Demo)
          </h3>
          <div className="mt-5 space-y-4">
            {[
              { label: 'Total Billed', amount: feeStats.billed, color: 'bg-[#0B1F3A]' },
              { label: 'Total Collected', amount: feeStats.collected, color: 'bg-[#166534]' },
              { label: 'Pending Dues', amount: feeStats.pending, color: 'bg-[#B45309]' },
            ].map((row) => {
              const pct = feeStats.billed ? Math.round((row.amount / feeStats.billed) * 100) : 0;
              return (
                <div key={row.label}>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#172233]">{row.label}</span>
                    <span className="font-mono tabular-nums text-[#0B1F3A]">
                      ₹{row.amount.toLocaleString('en-IN')} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full bg-[#F3F0E9]">
                    <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Subject-Wise Academic Averages
          </h3>
          <div className="mt-5 space-y-3">
            {subjectAverages.map((s) => (
              <div key={s.subject} className="flex items-center gap-3 text-xs">
                <span className="w-36 truncate text-[#334155]">{s.subject}</span>
                <div className="h-2.5 flex-1 bg-[#F3F0E9]">
                  <div className="h-full bg-[#0B1F3A]" style={{ width: `${s.avg}%` }} />
                </div>
                <span className="w-10 text-right font-mono font-semibold text-[#0B1F3A] tabular-nums">
                  {s.avg}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
