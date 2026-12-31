import React, { useMemo } from 'react';
import { Calendar, GraduationCap, IndianRupee, Users } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { useEcosystem } from '../../context/EcosystemContext';
import { formatDisplayDate } from '../../services/schoolRepository';

export const PrincipalDashboardView: React.FC = () => {
  const { settings, enquiries, events, faculty, notices } = useSchool();
  const { students, invoices, results, applications } = useEcosystem();

  const feeStats = useMemo(() => {
    const billed = invoices.reduce((s, i) => s + i.amount, 0);
    const collected = invoices.reduce((s, i) => s + i.paidAmount, 0);
    return { billed, collected, pending: billed - collected };
  }, [invoices]);

  const avgAttendance = useMemo(() => {
    if (!students.length) return 0;
    return (
      students.reduce((acc, s) => acc + s.attendancePercent, 0) / students.length
    ).toFixed(1);
  }, [students]);

  const subjectAverages = useMemo(() => {
    const map: Record<string, { sum: number; count: number }> = {};
    results.forEach((r) =>
      r.subjects.forEach((s) => {
        if (!map[s.subject]) map[s.subject] = { sum: 0, count: 0 };
        map[s.subject].sum += (s.marksObtained / s.maxMarks) * 100;
        map[s.subject].count += 1;
      })
    );
    return Object.entries(map).map(([subject, v]) => ({
      subject,
      avg: Math.round(v.sum / v.count),
    }));
  }, [results]);

  const collectionPct = feeStats.billed
    ? Math.round((feeStats.collected / feeStats.billed) * 100)
    : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex justify-between text-xs text-[#64748B]">
            <span>Total Students (Demo)</span>
            <GraduationCap className="h-4 w-4 text-[#8C6B21]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            {settings.demoStats.students.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#526071] tabular-nums">Avg Attendance: {avgAttendance}%</p>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex justify-between text-xs text-[#64748B]">
            <span>Faculty Strength (Demo)</span>
            <Users className="h-4 w-4 text-[#8C6B21]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            {faculty.length}
          </p>
          <p className="mt-1 text-xs text-[#526071]">Directory demo records</p>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex justify-between text-xs text-[#64748B]">
            <span>Admissions Pipeline</span>
            <Calendar className="h-4 w-4 text-[#8C6B21]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            {enquiries.length + applications.length}
          </p>
          <p className="mt-1 text-xs text-[#526071] tabular-nums">
            {enquiries.length} enquiries · {applications.length} applications
          </p>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex justify-between text-xs text-[#64748B]">
            <span>Fee Collection (Demo)</span>
            <IndianRupee className="h-4 w-4 text-[#8C6B21]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            ₹{feeStats.collected.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-[#9A3412] tabular-nums">
            Pending: ₹{feeStats.pending.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Analytics Visuals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Academic Performance Bar Chart */}
        <div className="border border-[#E4DFD4] bg-white p-6 lg:col-span-7">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Subject-Wise Academic Performance (Demo Averages)
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B]">Calculated live from recorded student marks</p>

          <div className="mt-6 space-y-4">
            {subjectAverages.map((item) => (
              <div key={item.subject}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#172233]">{item.subject}</span>
                  <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                    {item.avg}%
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full bg-[#F3F0E9]">
                  <div
                    className="h-full bg-[#0B1F3A] transition-all duration-300"
                    style={{ width: `${item.avg}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Collection Donut SVG */}
        <div className="flex flex-col items-center justify-center border border-[#E4DFD4] bg-white p-6 text-center lg:col-span-5">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Fee Collection Ratio (Demo)
          </h2>
          <svg viewBox="0 0 120 120" className="my-5 h-36 w-36" role="img" aria-label={`${collectionPct}% collected`}>
            <circle cx="60" cy="60" r="46" fill="none" stroke="#F3F0E9" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#0B1F3A"
              strokeWidth="12"
              strokeDasharray={`${(collectionPct / 100) * 289} 289`}
              strokeLinecap="butt"
              transform="rotate(-90 60 60)"
            />
            <text
              x="60"
              y="65"
              textAnchor="middle"
              fill="#0B1F3A"
              fontSize="22"
              fontWeight="700"
              fontFamily="Playfair Display, Georgia, serif"
            >
              {collectionPct}%
            </text>
          </svg>
          <div className="flex w-full justify-between border-t border-[#F0ECE2] pt-4 text-xs">
            <span className="text-[#526071] tabular-nums">
              Collected: <strong>₹{feeStats.collected.toLocaleString('en-IN')}</strong>
            </span>
            <span className="text-[#9A3412] tabular-nums">
              Pending: <strong>₹{feeStats.pending.toLocaleString('en-IN')}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Events & Announcements */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Upcoming School Events</h3>
          <div className="mt-3 divide-y divide-[#F0ECE2]">
            {events.filter((e) => e.published).slice(0, 4).map((ev) => (
              <div key={ev.id} className="flex justify-between gap-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-[#0B1F3A]">{ev.title}</p>
                  <p className="text-xs text-[#64748B]">{ev.venue}</p>
                </div>
                <span className="font-mono text-xs text-[#8C6B21] tabular-nums shrink-0">
                  {formatDisplayDate(ev.date)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Recent Published Notices</h3>
          <div className="mt-3 divide-y divide-[#F0ECE2]">
            {notices.filter((n) => n.published).slice(0, 4).map((n) => (
              <div key={n.id} className="py-3">
                <p className="text-xs text-[#8C6B21] tabular-nums">{n.category} · {formatDisplayDate(n.date)}</p>
                <p className="text-sm font-medium text-[#0B1F3A]">{n.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
