import React, { useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { NoticeCategory, NoticeItem } from '../../types/school';
import { formatDisplayDate } from '../../services/schoolRepository';

const CATEGORIES: NoticeCategory[] = [
  'Announcement',
  'Circular',
  'Examination',
  'Holiday',
  'Competition',
];

export const NoticesManager: React.FC = () => {
  const { notices, addNotice, updateNotice, deleteNotice } = useSchool();
  const [editing, setEditing] = useState<NoticeItem | 'new' | null>(null);

  const [title, setTitle] = useState('');
  const [refCode, setRefCode] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('Announcement');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [issuedBy, setIssuedBy] = useState('Principal Office (Demo)');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [published, setPublished] = useState(true);
  const [important, setImportant] = useState(false);

  const openNew = () => {
    setTitle('');
    setRefCode(`DEMO/CIR/2026/${Math.floor(50 + Math.random() * 40)}`);
    setCategory('Announcement');
    setDate(new Date().toISOString().slice(0, 10));
    setIssuedBy('Principal Office (Demo)');
    setSummary('');
    setBody('');
    setPublished(true);
    setImportant(false);
    setEditing('new');
  };

  const openEdit = (n: NoticeItem) => {
    setTitle(n.title);
    setRefCode(n.refCode);
    setCategory(n.category);
    setDate(n.date);
    setIssuedBy(n.issuedBy);
    setSummary(n.summary);
    setBody(n.body);
    setPublished(n.published);
    setImportant(n.important);
    setEditing(n);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    const payload = {
      title: title.trim(),
      refCode: refCode.trim() || 'DEMO/CIR/2026/00',
      category,
      date,
      issuedBy: issuedBy.trim() || 'School Office (Demo)',
      summary: summary.trim(),
      body: body.trim() || summary.trim(),
      published,
      important,
      fileName: `${refCode.replace(/\//g, '-') || 'notice'}.txt`,
    };

    if (editing === 'new') {
      addNotice(payload);
    } else if (editing) {
      updateNotice(editing.id, payload);
    }
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#526071]">
          Published notices appear live on the Homepage and News & Notice Board.
        </p>
        <button
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66] transition-colors whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Create Notice</span>
        </button>
      </div>

      <div className="border border-[#E4DFD4] bg-white overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Notice Title & Ref</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {notices.map((n) => (
              <tr key={n.id} className="hover:bg-[#FAF9F6]">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-[#0B1F3A]">{n.title}</p>
                  <p className="font-mono text-[11px] text-[#64748B]">{n.refCode}</p>
                </td>
                <td className="px-4 py-3.5 text-xs text-[#42526B]">{n.category}</td>
                <td className="px-4 py-3.5 font-mono text-xs text-[#64748B] tabular-nums">
                  {formatDisplayDate(n.date)}
                </td>
                <td className="px-4 py-3.5">
                  <button
                    onClick={() => updateNotice(n.id, { published: !n.published })}
                    className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                      n.published
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#526071]'
                    }`}
                  >
                    {n.published ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => openEdit(n)}
                      className="p-1.5 text-[#526071] hover:text-[#0B1F3A]"
                      aria-label={`Edit ${n.title}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteNotice(n.id)}
                      className="p-1.5 text-[#526071] hover:text-[#B91C1C]"
                      aria-label={`Delete ${n.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-xl border border-[#E4DFD4] bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-4 text-white">
              <h3 className="font-serif text-lg font-medium">
                {editing === 'new' ? 'Create New Notice' : 'Edit Notice'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5 text-[#CBD5E1]" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto space-y-4 p-6">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Ref Code</label>
                  <input
                    value={refCode}
                    onChange={(e) => setRefCode(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as NoticeCategory)}
                    className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Issued By</label>
                <input
                  value={issuedBy}
                  onChange={(e) => setIssuedBy(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Short Summary *</label>
                <input
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Full Circular Text</label>
                <textarea
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-wrap gap-6 pt-1 text-xs font-medium text-[#172233]">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                  />
                  Publish immediately
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={important}
                    onChange={(e) => setImportant(e.target.checked)}
                  />
                  Mark as Priority / Important
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#E4DFD4] bg-[#FAF9F6] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#334155]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]"
              >
                Save Notice
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
