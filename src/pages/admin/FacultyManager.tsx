import React, { useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { FacultyMember } from '../../types/school';

export const FacultyManager: React.FC = () => {
  const { faculty, addFaculty, updateFaculty, deleteFaculty } = useSchool();
  const [editing, setEditing] = useState<FacultyMember | 'new' | null>(null);

  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('Sciences');
  const [subject, setSubject] = useState('');
  const [qualification, setQualification] = useState('');
  const [experienceYears, setExperienceYears] = useState(8);
  const [bio, setBio] = useState('');
  const [isLeadership, setIsLeadership] = useState(false);

  const openNew = () => {
    setName('');
    setDesignation('Senior Teacher');
    setDepartment('Sciences');
    setSubject('');
    setQualification('M.Sc., B.Ed.');
    setExperienceYears(8);
    setBio('Fictional demo profile added via Admin Dashboard.');
    setIsLeadership(false);
    setEditing('new');
  };

  const openEdit = (f: FacultyMember) => {
    setName(f.name);
    setDesignation(f.designation);
    setDepartment(f.department);
    setSubject(f.subject);
    setQualification(f.qualification);
    setExperienceYears(f.experienceYears);
    setBio(f.bio);
    setIsLeadership(Boolean(f.isLeadership));
    setEditing(f);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !subject.trim()) return;
    const payload = {
      name: name.trim(),
      designation: designation.trim(),
      department: department.trim(),
      subject: subject.trim(),
      qualification: qualification.trim(),
      experienceYears: Number(experienceYears) || 1,
      bio: bio.trim(),
      isLeadership,
    };
    if (editing === 'new') addFaculty(payload);
    else if (editing) updateFaculty(editing.id, payload);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#526071]">
          Add or edit fictional demo profiles displayed in the public Faculty Directory.
        </p>
        <button
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Add Teacher Profile</span>
        </button>
      </div>

      <div className="border border-[#E4DFD4] bg-white overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Name & Designation</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Experience</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {faculty.map((f) => (
              <tr key={f.id} className="hover:bg-[#FAF9F6]">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-[#0B1F3A]">{f.name}</p>
                  <p className="text-xs text-[#64748B]">{f.designation}</p>
                </td>
                <td className="px-4 py-3.5 text-xs text-[#42526B]">{f.department}</td>
                <td className="px-4 py-3.5 text-xs text-[#172233]">{f.subject}</td>
                <td className="px-4 py-3.5 font-mono text-xs text-[#64748B] tabular-nums">
                  {f.experienceYears} yrs
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => openEdit(f)}
                      className="p-1.5 text-[#526071] hover:text-[#0B1F3A]"
                      aria-label={`Edit ${f.name}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteFaculty(f.id)}
                      className="p-1.5 text-[#526071] hover:text-[#B91C1C]"
                      aria-label={`Delete ${f.name}`}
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

      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg border border-[#E4DFD4] bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-4 text-white">
              <h3 className="font-serif text-lg font-medium">
                {editing === 'new' ? 'Add Demo Faculty Member' : 'Edit Faculty Profile'}
              </h3>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close">
                <X className="h-5 w-5 text-[#CBD5E1]" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Full Name *</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Designation</label>
                  <input value={designation} onChange={(e) => setDesignation(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Department</label>
                  <input value={department} onChange={(e) => setDepartment(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Subject *</label>
                  <input required value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Qualification</label>
                  <input value={qualification} onChange={(e) => setQualification(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B1F3A]">Experience (Years)</label>
                  <input type="number" min={0} max={50} value={experienceYears} onChange={(e) => setExperienceYears(Number(e.target.value))} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Short Introduction</label>
                <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-[#172233]">
                <input type="checkbox" checked={isLeadership} onChange={(e) => setIsLeadership(e.target.checked)} />
                Show in About Page Leadership section
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#E4DFD4] bg-[#FAF9F6] px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className="border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#334155]">Cancel</button>
              <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]">Save Profile</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
