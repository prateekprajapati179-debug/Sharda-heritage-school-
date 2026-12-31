import React, { useState } from 'react';
import { Check, Search } from 'lucide-react';
import { useEcosystem } from '../context/EcosystemContext';
import { useSchool } from '../context/SchoolContext';
import { CLASS_OPTIONS } from '../data/seedData';
import { AdmissionApplication } from '../types/ecosystem';
import { formatDisplayDate } from '../services/schoolRepository';

export const AdmissionsPortalExtras: React.FC = () => {
  const { enquiries } = useSchool();
  const { applications, submitApplication } = useEcosystem();
  const [tab, setTab] = useState<'track' | 'apply'>('track');

  // Tracking state
  const [trackQuery, setTrackQuery] = useState('');
  const [trackResult, setTrackResult] = useState<
    | { type: 'app'; data: AdmissionApplication }
    | { type: 'enq'; ref: string; student: string; cls: string; status: string; date: string }
    | 'not-found'
    | null
  >(null);

  // Application form state
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [dob, setDob] = useState('2018-06-15');
  const [gender, setGender] = useState('Female');
  const [previousSchool, setPreviousSchool] = useState('');
  const [classApplyingFor, setClassApplyingFor] = useState('Class I');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [transportNeeded, setTransportNeeded] = useState(false);
  const [createdApp, setCreatedApp] = useState<AdmissionApplication | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const q = trackQuery.trim().toUpperCase();
    if (!q) return;
    const foundApp = applications.find((a) => a.referenceNo.toUpperCase() === q);
    if (foundApp) {
      setTrackResult({ type: 'app', data: foundApp });
      return;
    }
    const foundEnq = enquiries.find((en) => en.referenceNo.toUpperCase() === q);
    if (foundEnq) {
      setTrackResult({
        type: 'enq',
        ref: foundEnq.referenceNo,
        student: foundEnq.studentName,
        cls: foundEnq.classApplyingFor,
        status: foundEnq.status,
        date: foundEnq.submittedAt,
      });
      return;
    }
    setTrackResult('not-found');
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !studentName.trim() || !email.trim()) return;
    const record = submitApplication({
      parentName: parentName.trim(),
      studentName: studentName.trim(),
      dob,
      gender,
      previousSchool: previousSchool.trim(),
      classApplyingFor,
      mobile: mobile.trim(),
      email: email.trim(),
      address: address.trim(),
      transportNeeded,
    });
    setCreatedApp(record);
    setParentName('');
    setStudentName('');
    setPreviousSchool('');
    setMobile('');
    setEmail('');
    setAddress('');
  };

  return (
    <section className="border-t border-[#E4DFD4] bg-[#F3F0E9] py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Smart Admission Portal · Demo Mode
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Full Application & Status Tracking
            </h2>
          </div>

          <div className="flex gap-1 border border-[#E4DFD4] bg-white p-1 w-fit">
            <button
              onClick={() => setTab('track')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'track' ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
              }`}
            >
              Track Status
            </button>
            <button
              onClick={() => setTab('apply')}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'apply' ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
              }`}
            >
              Online Application Form
            </button>
          </div>
        </div>

        {tab === 'track' ? (
          <div className="mt-8 border border-[#E4DFD4] bg-white p-6 sm:p-8">
            <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="Enter reference no. (e.g., APP-2026-2001 or SHS-2026-1041)"
                  className="w-full border border-[#CBD5E1] py-2.5 pl-10 pr-4 font-mono text-sm"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3B66] whitespace-nowrap"
              >
                Track Status
              </button>
            </form>

            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#64748B]">
              <span>Sample IDs:</span>
              <button
                type="button"
                onClick={() => setTrackQuery('APP-2026-2001')}
                className="font-mono text-[#0B1F3A] underline"
              >
                APP-2026-2001
              </button>
              <button
                type="button"
                onClick={() => setTrackQuery('SHS-2026-1041')}
                className="font-mono text-[#0B1F3A] underline"
              >
                SHS-2026-1041
              </button>
            </div>

            {trackResult === 'not-found' && (
              <p className="mt-6 border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]">
                No demo application or enquiry matched that reference number.
              </p>
            )}

            {trackResult && trackResult !== 'not-found' && trackResult.type === 'app' && (
              <div className="mt-6 border border-[#E4DFD4] bg-[#FAF9F6] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#8C6B21]">{trackResult.data.referenceNo}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                      {trackResult.data.studentName} — {trackResult.data.classApplyingFor}
                    </h3>
                  </div>
                  <span className="border border-[#0B1F3A] bg-[#0B1F3A] px-3 py-1 text-xs font-medium text-white">
                    {trackResult.data.status}
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[#E4DFD4] pt-4 text-xs sm:grid-cols-3">
                  <div><dt className="text-[#64748B]">Submitted</dt><dd className="font-mono mt-0.5">{formatDisplayDate(trackResult.data.submittedAt)}</dd></div>
                  <div><dt className="text-[#64748B]">Documents Verified</dt><dd className="font-semibold mt-0.5">{trackResult.data.documentsVerified ? 'Yes' : 'Pending'}</dd></div>
                  <div><dt className="text-[#64748B]">Transport Requested</dt><dd className="mt-0.5">{trackResult.data.transportNeeded ? 'Yes' : 'No'}</dd></div>
                </dl>
              </div>
            )}

            {trackResult && trackResult !== 'not-found' && trackResult.type === 'enq' && (
              <div className="mt-6 border border-[#E4DFD4] bg-[#FAF9F6] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#8C6B21]">Enquiry · {trackResult.ref}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                      {trackResult.student} ({trackResult.cls})
                    </h3>
                  </div>
                  <span className="border border-[#0B1F3A] bg-[#0B1F3A] px-3 py-1 text-xs font-medium text-white">
                    {trackResult.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#64748B] font-mono">
                  Submitted on {formatDisplayDate(trackResult.date)}
                </p>
              </div>
            )}
          </div>
        ) : createdApp ? (
          <div className="mt-8 border border-[#E4DFD4] bg-white p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#0B1F3A] text-[#E5C672]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B1F3A]">
              Demo Application Saved
            </h3>
            <p className="mt-2 text-sm text-[#526071]">
              Application ID: <strong className="font-mono">{createdApp.referenceNo}</strong>. Track it anytime using the Track Status tab or review it inside the Admin Portal.
            </p>
            <button
              onClick={() => {
                setTrackQuery(createdApp.referenceNo);
                setCreatedApp(null);
                setTab('track');
              }}
              className="mt-5 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Track This Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="mt-8 border border-[#E4DFD4] bg-white p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Student Full Name *</label>
                <input required value={studentName} onChange={(e) => setStudentName(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Date of Birth</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Class Applying For</label>
                <select value={classApplyingFor} onChange={(e) => setClassApplyingFor(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
                  {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Parent / Guardian Name *</label>
                <input required value={parentName} onChange={(e) => setParentName(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Mobile Number</label>
                <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Email Address *</label>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#0B1F3A]">Previous School (if applicable)</label>
                <input value={previousSchool} onChange={(e) => setPreviousSchool(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Residential Address (Placeholder)</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#172233]">
              <input type="checkbox" checked={transportNeeded} onChange={(e) => setTransportNeeded(e.target.checked)} />
              Opt for school bus transport enquiry
            </label>

            <button type="submit" className="bg-[#0B1F3A] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3B66]">
              Submit Online Application (Demo)
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
