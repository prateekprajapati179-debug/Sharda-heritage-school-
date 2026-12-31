import React, { useMemo, useState } from 'react';
import { Download, Search, Trash2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { CLASS_OPTIONS } from '../../data/seedData';
import { AdmissionEnquiry, EnquiryStatus } from '../../types/school';
import { formatDisplayDate } from '../../services/schoolRepository';

const STATUS_OPTIONS: EnquiryStatus[] = [
  'New',
  'Reviewed',
  'Scheduled',
  'Admitted',
  'Archived',
];

export const AdmissionsManager: React.FC = () => {
  const { enquiries, updateEnquiryStatus, deleteEnquiry } = useSchool();
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<AdmissionEnquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchClass = classFilter === 'All' || e.classApplyingFor === classFilter;
      const matchStatus = statusFilter === 'All' || e.status === statusFilter;
      const matchQ =
        !q ||
        e.studentName.toLowerCase().includes(q) ||
        e.parentName.toLowerCase().includes(q) ||
        e.referenceNo.toLowerCase().includes(q) ||
        e.mobile.includes(q);
      return matchClass && matchStatus && matchQ;
    });
  }, [enquiries, query, classFilter, statusFilter]);

  const handleExportCsv = () => {
    const headers = ['Reference', 'Parent Name', 'Student Name', 'Class', 'Mobile', 'Email', 'Date', 'Status'];
    const rows = filtered.map((e) => [
      e.referenceNo,
      `"${e.parentName.replace(/"/g, '""')}"`,
      `"${e.studentName.replace(/"/g, '""')}"`,
      `"${e.classApplyingFor}"`,
      e.mobile,
      e.email,
      e.submittedAt,
      e.status,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'demo-admission-enquiries.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border border-[#E4DFD4] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student, parent, ref..."
              className="w-full border border-[#CBD5E1] py-2 pl-9 pr-3 text-xs text-[#172233]"
            />
          </div>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#172233]"
          >
            <option value="All">All Classes</option>
            {CLASS_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#172233]"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] px-4 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Table */}
      <div className="border border-[#E4DFD4] bg-white overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Reference</th>
              <th className="px-4 py-3">Student & Parent</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Demo Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#64748B]">
                  No admission enquiries match the selected filters.
                </td>
              </tr>
            ) : (
              filtered.map((e) => (
                <tr key={e.id} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-mono text-xs text-[#526071] tabular-nums">
                    {e.referenceNo}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0B1F3A]">{e.studentName}</p>
                    <p className="text-xs text-[#64748B]">{e.parentName}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#334155]">{e.classApplyingFor}</td>
                  <td className="px-4 py-3 text-xs text-[#42526B]">
                    <p className="tabular-nums">{e.mobile}</p>
                    <p className="truncate max-w-[160px] text-[#64748B]">{e.email}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#64748B] tabular-nums">
                    {formatDisplayDate(e.submittedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Status for ${e.studentName}`}
                      value={e.status}
                      onChange={(ev) =>
                        updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus)
                      }
                      className="border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-medium text-[#0B1F3A]"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelected(e);
                          setNotesDraft(e.notes || '');
                        }}
                        className="text-xs font-medium text-[#0B1F3A] underline underline-offset-2 hover:text-[#8C6B21]"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => deleteEnquiry(e.id)}
                        className="p-1 text-[#64748B] hover:text-[#B91C1C]"
                        aria-label={`Delete enquiry ${e.referenceNo}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Enquiry Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg border border-[#E4DFD4] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-4 text-white">
              <div>
                <p className="font-mono text-xs text-[#E5C672]">{selected.referenceNo}</p>
                <h3 className="font-serif text-lg font-medium">{selected.studentName}</h3>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Close details">
                <X className="h-5 w-5 text-[#CBD5E1] hover:text-white" />
              </button>
            </div>
            <div className="space-y-4 p-6 text-sm">
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div><dt className="text-[#64748B]">Parent / Guardian</dt><dd className="font-medium text-[#0B1F3A] mt-0.5">{selected.parentName}</dd></div>
                <div><dt className="text-[#64748B]">Class Applying For</dt><dd className="font-medium text-[#0B1F3A] mt-0.5">{selected.classApplyingFor}</dd></div>
                <div><dt className="text-[#64748B]">Mobile</dt><dd className="font-mono mt-0.5 tabular-nums">{selected.mobile}</dd></div>
                <div><dt className="text-[#64748B]">Email</dt><dd className="break-all mt-0.5">{selected.email}</dd></div>
              </dl>
              <div className="border-t border-[#E4DFD4] pt-4">
                <p className="text-xs font-semibold text-[#64748B]">Parent Message</p>
                <p className="mt-1 text-sm text-[#334155]">{selected.message}</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">
                  Internal Office Notes (Demo)
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="mt-1.5 w-full border border-[#CBD5E1] p-3 text-sm"
                  placeholder="Add tour timing or follow-up remark..."
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelected(null)}
                  className="border border-[#CBD5E1] px-4 py-2 text-xs font-medium text-[#334155]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateEnquiryStatus(selected.id, selected.status, notesDraft);
                    setSelected(null);
                  }}
                  className="bg-[#0B1F3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1A3B66]"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
