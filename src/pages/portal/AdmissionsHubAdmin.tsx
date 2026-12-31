import React, { useState } from 'react';
import { useEcosystem } from '../../context/EcosystemContext';
import { AdmissionsManager } from '../admin/AdmissionsManager';
import { AdmissionApplication } from '../../types/ecosystem';
import { formatDisplayDate } from '../../services/schoolRepository';

const APP_STATUSES: AdmissionApplication['status'][] = [
  'Submitted',
  'Under Review',
  'Interaction Scheduled',
  'Approved',
  'Waitlisted',
];

export const AdmissionsHubAdmin: React.FC = () => {
  const { applications, updateApplicationStatus } = useEcosystem();
  const [view, setView] = useState<'enquiries' | 'applications'>('enquiries');

  return (
    <div className="space-y-6">
      <div className="flex gap-1 border border-[#E4DFD4] bg-white p-1 w-fit">
        <button
          onClick={() => setView('enquiries')}
          className={`px-4 py-2 text-xs font-medium transition-colors ${
            view === 'enquiries' ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
          }`}
        >
          Admission Enquiries
        </button>
        <button
          onClick={() => setView('applications')}
          className={`px-4 py-2 text-xs font-medium transition-colors ${
            view === 'applications' ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
          }`}
        >
          Full Applications ({applications.length})
        </button>
      </div>

      {view === 'enquiries' ? (
        <AdmissionsManager />
      ) : (
        <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
              <tr>
                <th className="px-5 py-3">Application ID</th>
                <th className="px-4 py-3">Student & Previous School</th>
                <th className="px-4 py-3">Class</th>
                <th className="px-4 py-3">Submitted</th>
                <th className="px-4 py-3">Documents</th>
                <th className="px-5 py-3">Review Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2]">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-mono text-xs tabular-nums">{app.referenceNo}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0B1F3A]">{app.studentName}</p>
                    <p className="text-xs text-[#64748B]">{app.previousSchool || '—'}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">{app.classApplyingFor}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#64748B] tabular-nums">
                    {formatDisplayDate(app.submittedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <label className="inline-flex items-center gap-2 text-xs text-[#334155]">
                      <input
                        type="checkbox"
                        checked={app.documentsVerified}
                        onChange={(e) =>
                          updateApplicationStatus(app.id, app.status, e.target.checked)
                        }
                      />
                      <span>{app.documentsVerified ? 'Verified' : 'Pending'}</span>
                    </label>
                  </td>
                  <td className="px-5 py-3">
                    <select
                      value={app.status}
                      onChange={(e) =>
                        updateApplicationStatus(
                          app.id,
                          e.target.value as AdmissionApplication['status']
                        )
                      }
                      className="border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium"
                    >
                      {APP_STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
