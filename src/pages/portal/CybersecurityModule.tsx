import React from 'react';
import { Database, Info, Lock, ShieldCheck } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { UserRole } from '../../types/ecosystem';

const PERMISSION_MATRIX: {
  module: string;
  roles: Record<UserRole, string>;
}[] = [
  { module: 'Website CMS & Settings', roles: { admin: 'Full', principal: 'View', teacher: '—', parent: '—', student: '—' } },
  { module: 'Admission CRM & Review', roles: { admin: 'Full', principal: 'View', teacher: '—', parent: 'Submit', student: '—' } },
  { module: 'Fee Records & Receipts', roles: { admin: 'Full', principal: 'Analytics', teacher: '—', parent: 'Own Child', student: '—' } },
  { module: 'Smart Attendance', roles: { admin: 'Full', principal: 'View', teacher: 'Mark Class', parent: 'Own Child', student: 'Own' } },
  { module: 'Exams & Report Cards', roles: { admin: 'Full', principal: 'Reports', teacher: 'Marks Entry', parent: 'Published', student: 'Published' } },
  { module: 'Digital Library', roles: { admin: 'Manage', principal: 'View', teacher: 'Browse', parent: '—', student: 'Browse' } },
  { module: 'Cybersecurity & Audit Log', roles: { admin: 'Full', principal: 'Read Only', teacher: '—', parent: '—', student: '—' } },
];

export const CybersecurityModule: React.FC = () => {
  const { session } = useEcosystem();

  const auditEvents = [
    { id: 'aud-1', time: 'Session Active', actor: session?.displayName || 'Admin', action: `Signed into ${session?.role || 'admin'} portal (Simulated Demo Login)`, severity: 'Info' },
    { id: 'aud-2', time: 'Demo Seed', actor: 'System', action: 'Loaded fictional demo school records into browser localStorage', severity: 'Info' },
    { id: 'aud-3', time: 'Privacy Policy', actor: 'Guardrail', action: 'Biometric image capture disabled — concept simulation only', severity: 'Policy' },
    { id: 'aud-4', time: 'AI Governance', actor: 'Server Route', action: 'AI assistant restricted to public school context; no student PII passed', severity: 'Policy' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-4 text-xs leading-relaxed text-[#423310]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
        <span>
          <strong>Demo Security Notice:</strong> No real authentication server, encrypted cloud database, or automated backup pipeline is active in this preview. Production deployments must enforce Firebase Auth / Supabase Auth with server-side RBAC and Row-Level Security (RLS).
        </span>
      </div>

      {/* Security Status Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <Lock className="h-4 w-4 text-[#8C6B21]" />
            <span>Session Mode</span>
          </div>
          <p className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">Local Demo Session</p>
          <p className="mt-1 text-xs text-[#64748B]">Role: {session?.role || 'None'}</p>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <Database className="h-4 w-4 text-[#8C6B21]" />
            <span>Cloud Backup Status</span>
          </div>
          <p className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">Not Configured</p>
          <p className="mt-1 text-xs text-[#64748B]">Browser localStorage only</p>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-5">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <ShieldCheck className="h-4 w-4 text-[#8C6B21]" />
            <span>Biometric Safeguard</span>
          </div>
          <p className="mt-2 font-serif text-xl font-semibold text-[#166534]">No Real Capture</p>
          <p className="mt-1 text-xs text-[#64748B]">Zero student face data stored</p>
        </div>
      </div>

      {/* RBAC Matrix */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-5 py-4">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Role-Based Access Control (RBAC) Matrix
          </h2>
        </div>
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Platform Module</th>
              <th className="px-4 py-3 text-center">Admin</th>
              <th className="px-4 py-3 text-center">Principal</th>
              <th className="px-4 py-3 text-center">Teacher</th>
              <th className="px-4 py-3 text-center">Parent</th>
              <th className="px-5 py-3 text-center">Student</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {PERMISSION_MATRIX.map((row) => (
              <tr key={row.module}>
                <td className="px-5 py-3 font-medium text-[#0B1F3A] text-sm">{row.module}</td>
                {(['admin', 'principal', 'teacher', 'parent', 'student'] as UserRole[]).map((r) => (
                  <td key={r} className="px-4 py-3 text-center text-[#42526B]">
                    {row.roles[r]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit & Security Event Log */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-5 py-4">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Login Activity & Audit Log (Demo)
          </h3>
        </div>
        <table className="w-full min-w-[620px] text-left text-xs">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Context</th>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Event Description</th>
              <th className="px-5 py-3 text-right">Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {auditEvents.map((ev) => (
              <tr key={ev.id}>
                <td className="px-5 py-3 font-mono text-[#64748B]">{ev.time}</td>
                <td className="px-4 py-3 font-medium text-[#0B1F3A]">{ev.actor}</td>
                <td className="px-4 py-3 text-[#334155]">{ev.action}</td>
                <td className="px-5 py-3 text-right font-medium text-[#8C6B21]">{ev.severity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
