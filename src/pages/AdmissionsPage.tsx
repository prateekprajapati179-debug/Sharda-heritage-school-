import React, { useState } from 'react';
import { ArrowRight, Check, CheckSquare, ChevronDown, Info, Square } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { CLASS_OPTIONS } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { AdmissionEnquiry } from '../types/school';
import { AdmissionsPortalExtras } from '../components/AdmissionsPortalExtras';

const DOCUMENTS = [
  'Birth Certificate issued by Municipal Corporation / Competent Authority',
  'Transfer Certificate (TC) from the previous school (for Class II onwards)',
  'Latest Progress Report / Marksheet of the previous academic year',
  'Passport-size photographs of student (4) and parents / guardians (2 each)',
  'Valid Address Proof (Aadhaar / Passport / Utility Bill — self-attested copy)',
  'Medical Fitness & Immunisation Record (applicable for Pre-Primary & Primary)',
];

const FAQS = [
  {
    q: 'Is an entrance test required for Pre-Primary and Primary admissions?',
    a: 'No formal written entrance examination is conducted for Nursery to Class II. Admissions involve an informal parent-child interaction and readiness conversation (demo policy).',
  },
  {
    q: 'When does the school transport route list get finalised?',
    a: 'Sample policy: Transport routes and stop timings are confirmed two weeks prior to the reopening of the new academic session upon verification of residential pin codes.',
  },
  {
    q: 'Can parents schedule a campus tour before submitting formal registration?',
    a: 'Yes. Submit the admission enquiry form below and request a weekday tour slot between 09:30 AM and 12:30 PM.',
  },
  {
    q: 'Does this demo enquiry form actually send my details to a school?',
    a: 'No. This is a client-ready demonstration website with no live backend connected. Submissions are stored locally in your browser so school management can immediately review the workflow inside the Admin Dashboard.',
  },
];

export const AdmissionsPage: React.FC = () => {
  const { settings, submitAdmissionEnquiry, navigate } = useSchool();
  const [checkedDocs, setCheckedDocs] = useState<number[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [classApplyingFor, setClassApplyingFor] = useState('Class I');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionEnquiry | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!parentName.trim() || parentName.trim().length < 2) {
      next.parentName = 'Please enter parent or guardian full name.';
    }
    if (!studentName.trim() || studentName.trim().length < 2) {
      next.studentName = 'Please enter the student’s name.';
    }
    if (!classApplyingFor) {
      next.classApplyingFor = 'Please select a class.';
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length !== 10) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const record = submitAdmissionEnquiry({
        parentName: parentName.trim(),
        studentName: studentName.trim(),
        classApplyingFor,
        mobile: mobile.replace(/\D/g, ''),
        email: email.trim(),
        message: message.trim() || 'No additional remarks provided.',
      });
      setSubmittedRecord(record);
      setParentName('');
      setStudentName('');
      setMobile('');
      setEmail('');
      setMessage('');
      setErrors({});
      setSubmitting(false);
    }, 350);
  };

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker={`Admissions Desk · Session ${settings.admissionSession} (Demo)`}
        breadcrumb="Admissions"
        title="Admissions & Enquiry"
        description="Transparent admission procedure, eligibility matrix, document checklist, important dates, and an interactive enquiry form wired to the demo Admin Dashboard."
      />

      {/* Procedure + Form Split */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Column: Procedure, Eligibility, Documents, Dates */}
            <div className="space-y-14 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                  Step-by-Step Process
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                  Admission Procedure
                </h2>
                <div className="mt-6 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
                  {[
                    ['01', 'Submit Online Enquiry', 'Complete the enquiry form with class preference and contact details.'],
                    ['02', 'Campus Visit & Interaction', 'Meet our admissions counsellor and tour classrooms, labs, and library.'],
                    ['03', 'Document Verification', 'Present original birth certificate, TC (if applicable), and academic records.'],
                    ['04', 'Confirmation of Admission', 'Complete fee formalities upon receipt of the official admission offer.'],
                  ].map(([num, title, desc]) => (
                    <div key={num} className="flex gap-5 py-4">
                      <span className="font-mono text-sm font-medium text-[#8C6B21] tabular-nums">
                        {num}.
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                          {title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#526071]">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility Matrix */}
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                  Illustrative Criteria
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
                  Age Eligibility Guidelines (Demo)
                </h2>
                <div className="mt-4 overflow-x-auto border border-[#E4DFD4]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FAF9F6] text-xs font-semibold text-[#0B1F3A] border-b border-[#E4DFD4]">
                      <tr>
                        <th className="px-4 py-3">Class</th>
                        <th className="px-4 py-3">Minimum Age (as on 31 Mar)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4DFD4] tabular-nums">
                      <tr><td className="px-4 py-2.5">Nursery</td><td className="px-4 py-2.5 text-[#526071]">3+ Years</td></tr>
                      <tr><td className="px-4 py-2.5">LKG</td><td className="px-4 py-2.5 text-[#526071]">4+ Years</td></tr>
                      <tr><td className="px-4 py-2.5">UKG</td><td className="px-4 py-2.5 text-[#526071]">5+ Years</td></tr>
                      <tr><td className="px-4 py-2.5">Class I</td><td className="px-4 py-2.5 text-[#526071]">6+ Years</td></tr>
                      <tr><td className="px-4 py-2.5">Classes II – XI</td><td className="px-4 py-2.5 text-[#526071]">Previous class passed from recognised board</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Interactive Documents Checklist */}
              <div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                      Parent Helper
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]">
                      Documents Checklist
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#526071] tabular-nums">
                    {checkedDocs.length}/{DOCUMENTS.length} ready
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#F0ECE2] border border-[#E4DFD4] bg-[#FAF9F6] px-4 py-1">
                  {DOCUMENTS.map((doc, idx) => {
                    const checked = checkedDocs.includes(idx);
                    return (
                      <button
                        key={doc}
                        onClick={() => toggleDoc(idx)}
                        className="flex w-full items-start gap-3 py-3 text-left text-sm transition-colors hover:text-[#0B1F3A]"
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                        )}
                        <span className={checked ? 'line-through text-[#64748B]' : 'text-[#172233]'}>
                          {doc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Important Dates */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                  Important Dates (Sample)
                </h2>
                <dl className="mt-4 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4] text-sm">
                  {[
                    ['Registration Opens', 'November 15, 2026'],
                    ['Open House Campus Tour', 'January 16, 2027'],
                    ['First Interaction Round', 'January 25 – February 10, 2027'],
                    ['New Session Commencement', 'April 06, 2027'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="text-[#42526B]">{k}</dt>
                      <dd className="font-mono text-xs font-medium text-[#0B1F3A] tabular-nums">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Column: Admission Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="border border-[#E4DFD4] bg-[#FAF9F6] p-7 sm:p-10 lg:sticky lg:top-24">
                <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                  Online Form · Demo Mode
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                  Admission Enquiry Form
                </h2>

                <div className="mt-4 flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs leading-relaxed text-[#423310]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                  <span>
                    <strong>Demo notice:</strong> No backend server is connected. Submitting this form does <em>not</em> transmit data to any real school—it saves locally so you can test the enquiry workflow inside the Admin Dashboard.
                  </span>
                </div>

                {submittedRecord ? (
                  <div className="mt-7 border border-[#E4DFD4] bg-white p-7 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#0B1F3A] text-[#E5C672]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B1F3A]">
                      Demo Enquiry Recorded
                    </h3>
                    <p className="mt-2 text-sm text-[#526071]">
                      Thank you, <strong>{submittedRecord.parentName}</strong>. Your sample enquiry for <strong>{submittedRecord.studentName}</strong> ({submittedRecord.classApplyingFor}) has been saved locally in this browser.
                    </p>
                    <p className="mt-4 border-y border-[#E4DFD4] py-3 font-mono text-sm text-[#0B1F3A] tabular-nums">
                      Reference No: {submittedRecord.referenceNo}
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        onClick={() => navigate('admin')}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors"
                      >
                        <span>View in Admin Dashboard</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setSubmittedRecord(null)}
                        className="flex-1 border border-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#FAF9F6] transition-colors"
                      >
                        Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div>
                      <label htmlFor="parentName" className="block text-xs font-semibold text-[#0B1F3A]">
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g., Mr. Rajesh Sharma"
                        className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] placeholder:text-[#94A3B8]"
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.parentName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="studentName" className="block text-xs font-semibold text-[#0B1F3A]">
                          Student Name *
                        </label>
                        <input
                          id="studentName"
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Full name of student"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] placeholder:text-[#94A3B8]"
                        />
                        {errors.studentName && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.studentName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="classApplyingFor" className="block text-xs font-semibold text-[#0B1F3A]">
                          Class Applying For *
                        </label>
                        <select
                          id="classApplyingFor"
                          value={classApplyingFor}
                          onChange={(e) => setClassApplyingFor(e.target.value)}
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
                        >
                          {CLASS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="mobile" className="block text-xs font-semibold text-[#0B1F3A]">
                          Mobile Number *
                        </label>
                        <input
                          id="mobile"
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] placeholder:text-[#94A3B8] tabular-nums"
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.mobile}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#0B1F3A]">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] placeholder:text-[#94A3B8]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-[#0B1F3A]">
                        Message / Questions (Optional)
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred tour dates, transport area, or academic questions..."
                        className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] placeholder:text-[#94A3B8]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[46px] bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1A3B66] disabled:opacity-70"
                    >
                      {submitting ? 'Saving Demo Enquiry…' : 'Submit Admission Enquiry (Demo)'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsPortalExtras />

      {/* FAQs */}
      <section className="border-t border-[#E4DFD4] bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Parent Queries
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Admission FAQs
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-serif text-lg font-medium text-[#0B1F3A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#8C6B21] transition-transform duration-150 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-5 text-sm leading-relaxed text-[#42526B]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
