import React, { useState } from 'react';
import { Download, FileText, Upload } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { UserRole } from '../../types/ecosystem';

interface SchoolDoc {
  id: string;
  title: string;
  category: 'Notice' | 'Form' | 'Certificate' | 'Policy';
  accessRoles: UserRole[];
  updatedAt: string;
  templateBody: string;
}

const DEMO_DOCS: SchoolDoc[] = [
  {
    id: 'doc-1',
    title: 'Admission Form Template (Demo)',
    category: 'Form',
    accessRoles: ['admin', 'principal', 'parent'],
    updatedAt: '2026-12-20',
    templateBody: 'Official blank admission application placeholder.\nReplace with signed school PDF prior to launch.',
  },
  {
    id: 'doc-2',
    title: 'Transfer Certificate (TC) Request Format',
    category: 'Certificate',
    accessRoles: ['admin', 'principal', 'parent'],
    updatedAt: '2026-12-12',
    templateBody: 'DEMO TC REQUEST FORM\nStudent Name:\nAdmission No:\nLast Class Attended:\nParent Signature:',
  },
  {
    id: 'doc-3',
    title: 'Bonafide Student Certificate Template',
    category: 'Certificate',
    accessRoles: ['admin', 'principal', 'parent', 'student'],
    updatedAt: '2026-12-10',
    templateBody: 'DEMO BONAFIDE CERTIFICATE\nTo be printed on school letterhead with Principal seal.',
  },
  {
    id: 'doc-4',
    title: 'Child Safety & Campus Transport Policy',
    category: 'Policy',
    accessRoles: ['admin', 'principal', 'teacher', 'parent', 'student'],
    updatedAt: '2026-11-28',
    templateBody: 'Sample policy summary covering visitor verification, bus attendants, and infirmary protocols.',
  },
  {
    id: 'doc-5',
    title: 'Annual Academic Calendar Circular',
    category: 'Notice',
    accessRoles: ['admin', 'principal', 'teacher', 'parent', 'student'],
    updatedAt: '2026-11-15',
    templateBody: 'Sample annual calendar circular template for academic session 2026-27.',
  },
];

export const DocumentsModule: React.FC<{ role: UserRole }> = ({ role }) => {
  const { settings } = useSchool();
  const [docs, setDocs] = useState<SchoolDoc[]>(DEMO_DOCS);
  const [filter, setFilter] = useState<'All' | SchoolDoc['category']>('All');
  const [uploadMsg, setUploadMsg] = useState('');

  const accessible = docs.filter(
    (d) =>
      d.accessRoles.includes(role) && (filter === 'All' || d.category === filter)
  );

  const downloadDoc = (doc: SchoolDoc) => {
    const text = `${settings.schoolName}\n(DEMO DOCUMENT TEMPLATE)\n\nTitle: ${doc.title}\nCategory: ${doc.category}\nUpdated: ${doc.updatedAt}\n\n${doc.templateBody}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleUploadDemo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocs((prev) => [
      {
        id: `doc-${Date.now()}`,
        title: file.name,
        category: 'Form',
        accessRoles: ['admin', 'principal', 'teacher', 'parent'],
        updatedAt: new Date().toISOString().slice(0, 10),
        templateBody: `Demo metadata entry for "${file.name}". Cloud storage bucket upload requires Firebase Storage / Supabase Storage setup.`,
      },
      ...prev,
    ]);
    setUploadMsg(`Added metadata record for "${file.name}" (no cloud upload in demo mode).`);
    setTimeout(() => setUploadMsg(''), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border border-[#E4DFD4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1">
          {(['All', 'Notice', 'Form', 'Certificate', 'Policy'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium ${
                filter === cat ? 'bg-[#0B1F3A] text-white' : 'bg-[#FAF9F6] text-[#42526B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {(role === 'admin' || role === 'principal') && (
          <label className="inline-flex cursor-pointer items-center gap-2 border border-[#0B1F3A] px-4 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#FAF9F6]">
            <Upload className="h-3.5 w-3.5" />
            <span>Register Document (Demo)</span>
            <input type="file" className="hidden" onChange={handleUploadDemo} />
          </label>
        )}
      </div>

      {uploadMsg && (
        <div className="border border-[#C6A048]/40 bg-[#F5EFE0] p-3 text-xs text-[#423310]">
          {uploadMsg}
        </div>
      )}

      <div className="divide-y divide-[#E4DFD4] border border-[#E4DFD4] bg-white">
        {accessible.map((doc) => (
          <div key={doc.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#FAF9F6]">
            <div className="flex items-start gap-3">
              <FileText className="mt-1 h-4 w-4 text-[#8C6B21] shrink-0" />
              <div>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {doc.category} · Updated {doc.updatedAt} · Access: {doc.accessRoles.join(', ')}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{doc.title}</p>
              </div>
            </div>
            <button
              onClick={() => downloadDoc(doc)}
              className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3.5 py-1.5 text-xs font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Template</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
