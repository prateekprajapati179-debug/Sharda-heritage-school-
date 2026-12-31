import React, { useMemo } from 'react';
import { ArrowRight, Calendar, FileText, GraduationCap, Users } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDisplayDate } from '../../services/schoolRepository';

export type AdminTab =
  | 'overview'
  | 'admissions'
  | 'notices'
  | 'events'
  | 'gallery'
  | 'faculty'
  | 'settings';

interface AdminOverviewProps {
  onOpenTab: (tab: AdminTab) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onOpenTab }) => {
  const { settings, enquiries, notices, events, faculty, contactMessages } = useSchool();

  const publishedNotices = notices.filter((n) => n.published).length;
  const publishedEvents = events.filter((e) => e.published).length;
  const newEnquiries = enquiries.filter((e) => e.status === 'New').length;

  const classDistribution = useMemo(() => {
    const map: Record<string, number> = {};
    enquiries.forEach((e) => {
      map[e.classApplyingFor] = (map[e.classApplyingFor] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [enquiries]);

  const maxCount = Math.max(1, ...classDistribution.map(([, c]) => c));

  return (
    <div className="space-y-8">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { label: 'Total Students (Demo)', value: settings.demoStats.students.toLocaleString('en-IN'), icon: GraduationCap, tab: 'settings' as AdminTab },
          { label: 'Faculty Profiles (Demo)', value: String(faculty.length), icon: Users, tab: 'faculty' as AdminTab },
          { label: 'Admission Enquiries', value: String(enquiries.length), sub: `${newEnquiries} new`, icon: FileText, tab: 'admissions' as AdminTab },
          { label: 'Published Notices', value: String(publishedNotices), sub: `${notices.length} total`, icon: FileText, tab: 'notices' as AdminTab },
          { label: 'Upcoming Events', value: String(publishedEvents), sub: `${events.length} total`, icon: Calendar, tab: 'events' as AdminTab },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => onOpenTab(kpi.tab)}
              className="border border-[#E4DFD4] bg-white p-5 text-left transition-colors hover:border-[#C6A048]"
            >
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="text-xs font-medium">{kpi.label}</span>
                <Icon className="h-4 w-4 text-[#8C6B21]" aria-hidden="true" />
              </div>
              <p className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                {kpi.value}
              </p>
              {kpi.sub && (
                <p className="mt-1 text-xs text-[#64748B] tabular-nums">{kpi.sub}</p>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Recent Admission Enquiries */}
        <div className="border border-[#E4DFD4] bg-white xl:col-span-8">
          <div className="flex items-center justify-between border-b border-[#E4DFD4] px-6 py-4">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                Recent Admission Enquiries
              </h2>
              <p className="text-xs text-[#64748B]">
                Live demo records stored in browser localStorage
              </p>
            </div>
            <button
              onClick={() => onOpenTab('admissions')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21]"
            >
              <span>Manage All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs text-[#526071]">
                <tr>
                  <th className="px-6 py-3 font-medium">Reference</th>
                  <th className="px-4 py-3 font-medium">Student</th>
                  <th className="px-4 py-3 font-medium">Class</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE2]">
                {enquiries.slice(0, 5).map((e) => (
                  <tr key={e.id} className="hover:bg-[#FAF9F6]">
                    <td className="px-6 py-3 font-mono text-xs text-[#526071] tabular-nums">
                      {e.referenceNo}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#0B1F3A]">{e.studentName}</td>
                    <td className="px-4 py-3 text-xs text-[#42526B]">{e.classApplyingFor}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#64748B] tabular-nums">
                      {formatDisplayDate(e.submittedAt)}
                    </td>
                    <td className="px-6 py-3 text-right text-xs font-medium text-[#8C6B21]">
                      {e.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enquiries by Class Mini Bar Breakdown */}
        <div className="border border-[#E4DFD4] bg-white p-6 xl:col-span-4">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Enquiries by Class
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Distribution across demo records
          </p>
          <div className="mt-6 space-y-4">
            {classDistribution.map(([cls, count]) => (
              <div key={cls}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#172233]">{cls}</span>
                  <span className="font-mono text-[#64748B] tabular-nums">{count}</span>
                </div>
                <div className="mt-1.5 h-2 w-full bg-[#F3F0E9]">
                  <div
                    className="h-full bg-[#0B1F3A]"
                    style={{ width: `${Math.round((count / maxCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
            {classDistribution.length === 0 && (
              <p className="text-xs text-[#64748B]">No enquiries recorded yet.</p>
            )}
          </div>

          <div className="mt-7 border-t border-[#E4DFD4] pt-4 text-xs text-[#526071]">
            <p className="tabular-nums">
              Contact messages received this session: <strong>{contactMessages.length}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Publish New Notice', desc: 'Appears immediately on Notice Board', tab: 'notices' as AdminTab },
          { label: 'Add School Event', desc: 'Updates Homepage & Events page', tab: 'events' as AdminTab },
          { label: 'Upload Gallery Photo', desc: 'Add local file or curated asset', tab: 'gallery' as AdminTab },
          { label: 'Customize School Branding', desc: 'Edit name, logo & contact info', tab: 'settings' as AdminTab },
        ].map((action) => (
          <button
            key={action.label}
            onClick={() => onOpenTab(action.tab)}
            className="border border-[#E4DFD4] bg-[#FAF9F6] p-5 text-left transition-colors hover:border-[#0B1F3A] hover:bg-white"
          >
            <p className="text-sm font-semibold text-[#0B1F3A]">{action.label}</p>
            <p className="mt-1 text-xs text-[#64748B]">{action.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
