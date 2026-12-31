import React, { useState } from 'react';
import { Check, RotateCcw, Upload } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { CURATED_ASSET_OPTIONS } from '../../data/assets';
import { SchoolCrest } from '../../components/SchoolCrest';

export const SettingsManager: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useSchool();
  const [form, setForm] = useState(settings);
  const [savedMsg, setSavedMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, logoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSavedMsg('Website settings updated across all pages.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Branding & Identity */}
      <div className="border border-[#E4DFD4] bg-white p-6 space-y-5">
        <div className="border-b border-[#F0ECE2] pb-3">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            School Branding & Crest
          </h2>
          <p className="text-xs text-[#64748B]">
            Customize this demo instantly with a prospective school’s name, logo, and tagline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-[#0B1F3A]">School Name</label>
            <input
              value={form.schoolName}
              onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-[#0B1F3A]">Crest Initials</label>
            <input
              maxLength={3}
              value={form.shortInitials}
              onChange={(e) => setForm({ ...form, shortInitials: e.target.value.toUpperCase() })}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 font-mono text-sm"
            />
          </div>
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-[#0B1F3A]">Tagline</label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-t border-[#F0ECE2] pt-4">
          <SchoolCrest initials={form.shortInitials} logoUrl={form.logoUrl} size="lg" />
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 border border-[#0B1F3A] px-4 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#FAF9F6]">
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Custom Logo</span>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </label>
            {form.logoUrl && (
              <button
                type="button"
                onClick={() => setForm({ ...form, logoUrl: '' })}
                className="text-xs text-[#64748B] underline hover:text-[#B91C1C]"
              >
                Use Default Crest
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Homepage Banner */}
      <div className="border border-[#E4DFD4] bg-white p-6 space-y-5">
        <h2 className="border-b border-[#F0ECE2] pb-3 font-serif text-lg font-semibold text-[#0B1F3A]">
          Homepage Banner & Admission Announcement
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Admission Banner Text</label>
            <input
              value={form.admissionBannerText}
              onChange={(e) => setForm({ ...form, admissionBannerText: e.target.value })}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Hero Background Image</label>
            <select
              value={form.heroImageUrl}
              onChange={(e) => setForm({ ...form, heroImageUrl: e.target.value })}
              className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              {CURATED_ASSET_OPTIONS.map((o) => (
                <option key={o.url} value={o.url}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs font-medium text-[#172233]">
          <input
            type="checkbox"
            checked={form.admissionBannerActive}
            onChange={(e) => setForm({ ...form, admissionBannerActive: e.target.checked })}
          />
          Show Admission Open announcement banner across website
        </label>
      </div>

      {/* Contact Info & Socials */}
      <div className="border border-[#E4DFD4] bg-white p-6 space-y-5">
        <h2 className="border-b border-[#F0ECE2] pb-3 font-serif text-lg font-semibold text-[#0B1F3A]">
          Contact Information & Demo Figures
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Address</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">City / State / PIN</label>
            <input value={form.cityStatePin} onChange={(e) => setForm({ ...form, cityStatePin: e.target.value })} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Main Phone</label>
            <input value={form.phonePrimary} onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">General Email</label>
            <input value={form.emailGeneral} onChange={(e) => setForm({ ...form, emailGeneral: e.target.value })} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Demo Total Students</label>
            <input
              type="number"
              value={form.demoStats.students}
              onChange={(e) =>
                setForm({
                  ...form,
                  demoStats: { ...form.demoStats, students: Number(e.target.value) || 0 },
                })
              }
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Office Hours</label>
            <input value={form.officeHours} onChange={(e) => setForm({ ...form, officeHours: e.target.value })} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
        </div>
      </div>

      {/* Save / Reset Bar */}
      <div className="flex flex-col gap-4 border border-[#E4DFD4] bg-[#FAF9F6] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3B66]"
          >
            <Check className="h-4 w-4" />
            <span>Save Website Settings</span>
          </button>
          {savedMsg && <span className="text-xs font-medium text-[#166534]">{savedMsg}</span>}
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#B91C1C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset All Demo Data</span>
            </button>
          ) : (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#B91C1C]">Restore factory demo data?</span>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setConfirmReset(false);
                  window.location.reload();
                }}
                className="bg-[#B91C1C] px-3 py-1 font-medium text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-[#526071] underline"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </form>
  );
};
