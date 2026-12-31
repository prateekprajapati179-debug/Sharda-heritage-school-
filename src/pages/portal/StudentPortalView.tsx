import React, { useState } from 'react';
import { BookOpen, Check, Printer, ShieldCheck, Upload } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { useSchool } from '../../context/SchoolContext';
import { SchoolCrest } from '../../components/SchoolCrest';
import { EXAM_TIMETABLE_DEMO, LEARNING_RESOURCES_DEMO } from '../../data/ecosystemSeed';
import { formatDisplayDate } from '../../services/schoolRepository';

export const StudentPortalView: React.FC<{ section: string }> = ({ section }) => {
  const { notices, settings } = useSchool();
  const {
    students,
    activeStudentId,
    homework,
    submissions,
    submitHomework,
    attendance,
    results,
  } = useEcosystem();

  const student = students.find((s) => s.id === activeStudentId) || students[0];
  const myHomework = homework.filter((h) => h.className === student.className);
  const myAttendance = attendance.filter((a) => a.studentId === student.id);
  const myExams = EXAM_TIMETABLE_DEMO.filter((e) => e.classGroup === student.className);
  const myResult = results.find((r) => r.studentId === student.id && r.published);

  const [submittingHwId, setSubmittingHwId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [fileName, setFileName] = useState('');

  const handleSubmitHw = (hwId: string) => {
    submitHomework({
      homeworkId: hwId,
      studentId: student.id,
      studentName: student.name,
      note: note.trim() || 'Submitted via Student Portal (Demo).',
      fileName: fileName || 'demo-assignment.pdf',
    });
    setSubmittingHwId(null);
    setNote('');
    setFileName('');
  };

  if (section === 'homework') {
    return (
      <div className="space-y-5">
        <p className="text-sm text-[#526071]">
          Submit assignments below. Submissions immediately appear inside the Teacher Portal review queue.
        </p>
        {myHomework.map((hw) => {
          const existing = submissions.find(
            (s) => s.homeworkId === hw.id && s.studentId === student.id
          );
          return (
            <div key={hw.id} className="border border-[#E4DFD4] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#8C6B21] tabular-nums">
                    {hw.subject} · Assigned by {hw.assignedBy} · Due {formatDisplayDate(hw.dueDate)}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {hw.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#42526B]">{hw.description}</p>
                </div>
                <span className="font-mono text-xs text-[#526071] tabular-nums">
                  Max {hw.maxMarks} marks
                </span>
              </div>

              {existing ? (
                <div className="mt-4 border border-[#E4DFD4] bg-[#FAF9F6] p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#166534]">
                      <Check className="h-3.5 w-3.5" />
                      {existing.status} on {formatDisplayDate(existing.submittedAt)}
                    </span>
                    {existing.score !== undefined && (
                      <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                        Score: {existing.score} / {hw.maxMarks}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[#42526B]">{existing.note}</p>
                  {existing.feedback && (
                    <p className="mt-1.5 text-[#8C6B21]">
                      Teacher Feedback: {existing.feedback}
                    </p>
                  )}
                </div>
              ) : submittingHwId === hw.id ? (
                <div className="mt-4 space-y-3 border-t border-[#F0ECE2] pt-4">
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add submission note for your teacher..."
                    className="w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 border border-[#CBD5E1] bg-[#FAF9F6] px-3 py-1.5 text-xs">
                      <Upload className="h-3.5 w-3.5 text-[#8C6B21]" />
                      <span>{fileName || 'Attach Sample File Name'}</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                      />
                    </label>
                    <button
                      onClick={() => handleSubmitHw(hw.id)}
                      className="bg-[#0B1F3A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1A3B66]"
                    >
                      Confirm Submission
                    </button>
                    <button
                      onClick={() => setSubmittingHwId(null)}
                      className="text-xs text-[#64748B] underline"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 pt-3 border-t border-[#F0ECE2]">
                  <button
                    onClick={() => setSubmittingHwId(hw.id)}
                    className="bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]"
                  >
                    Submit Assignment (Demo)
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (section === 'resources') {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {LEARNING_RESOURCES_DEMO.map((res) => (
          <div key={res.id} className="border border-[#E4DFD4] bg-white p-6">
            <div className="flex items-center gap-2 text-xs text-[#8C6B21]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{res.subject} · {res.type} · {res.classGroup}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
              {res.title}
            </h3>
            <p className="mt-2 text-sm text-[#526071]">{res.description}</p>
            <p className="mt-4 font-mono text-[11px] text-[#64748B]">
              Updated {formatDisplayDate(res.updatedAt)} · Demo Resource Placeholder
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (section === 'id-card') {
    const initials = student.name
      .split(' ')
      .filter((w) => !w.startsWith('('))
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E4DFD4] bg-white p-5">
          <div>
            <p className="text-xs font-medium text-[#8C6B21]">Digital Student Identity Card (Demo)</p>
            <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
              Printable Campus ID Preview
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Uses fictional sample student details and a stylized QR placeholder. Replace with signed ERP credentials before printing official cards.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66] transition-colors whitespace-nowrap"
          >
            <Printer className="h-4 w-4 text-[#E5C672]" />
            <span>Print ID Card</span>
          </button>
        </div>

        <div className="mx-auto max-w-md overflow-hidden border-2 border-[#0B1F3A] bg-white shadow-sm">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-3 bg-[#0B1F3A] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <SchoolCrest
                initials={settings.shortInitials}
                logoUrl={settings.logoUrl}
                size="sm"
                inverted
              />
              <div>
                <p className="font-serif text-base font-semibold leading-tight">
                  {settings.schoolName}
                </p>
                <p className="text-[11px] text-[#E5C672]">
                  Academic Session 2026–27 · Demo ID
                </p>
              </div>
            </div>
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#C6A048]" aria-hidden="true" />
          </div>

          <div className="h-1 bg-[#C6A048]" />

          {/* Card Body */}
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-20 w-16 shrink-0 items-center justify-center border border-[#C6A048] bg-[#FAF9F6] font-serif text-xl font-semibold text-[#0B1F3A]">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#8C6B21]">
                  Student
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                  {student.name}
                </h3>
                <p className="mt-0.5 text-sm text-[#42526B]">
                  {student.className} - {student.section} · Roll #{student.rollNo}
                </p>
                <p className="mt-1 font-mono text-xs text-[#64748B] tabular-nums">
                  Adm No: {student.admissionNo}
                </p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E4DFD4] pt-4 text-xs">
              <div>
                <dt className="text-[#64748B]">House</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A]">{student.house}</dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Blood Group</dt>
                <dd className="mt-0.5 font-mono font-semibold text-[#0B1F3A]">{student.bloodGroup}</dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Date of Birth</dt>
                <dd className="mt-0.5 font-mono text-[#0B1F3A] tabular-nums">{formatDisplayDate(student.dob)}</dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Guardian Contact</dt>
                <dd className="mt-0.5 font-mono text-[#0B1F3A] tabular-nums">{student.parentPhone}</dd>
              </div>
            </dl>

            {/* Stylized Demo QR Placeholder */}
            <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#E4DFD4] pt-4">
              <div className="text-[11px] leading-relaxed text-[#526071]">
                <p className="font-semibold text-[#0B1F3A]">Campus Verification Code</p>
                <p className="font-mono text-[#64748B]">{student.admissionNo}</p>
                <p className="mt-0.5 text-[#8C6B21]">Demo Placeholder QR Only</p>
              </div>
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                className="shrink-0 border border-[#CBD5E1] bg-white p-1"
                role="img"
                aria-label="Demo QR placeholder code"
              >
                <rect x="4" y="4" width="18" height="18" fill="none" stroke="#0B1F3A" strokeWidth="3" />
                <rect x="9" y="9" width="8" height="8" fill="#0B1F3A" />
                <rect x="42" y="4" width="18" height="18" fill="none" stroke="#0B1F3A" strokeWidth="3" />
                <rect x="47" y="9" width="8" height="8" fill="#0B1F3A" />
                <rect x="4" y="42" width="18" height="18" fill="none" stroke="#0B1F3A" strokeWidth="3" />
                <rect x="9" y="47" width="8" height="8" fill="#0B1F3A" />
                <rect x="28" y="6" width="4" height="4" fill="#0B1F3A" />
                <rect x="34" y="12" width="4" height="4" fill="#0B1F3A" />
                <rect x="28" y="20" width="8" height="4" fill="#0B1F3A" />
                <rect x="6" y="28" width="6" height="4" fill="#0B1F3A" />
                <rect x="16" y="30" width="4" height="6" fill="#0B1F3A" />
                <rect x="26" y="28" width="6" height="6" fill="#C6A048" />
                <rect x="36" y="28" width="4" height="8" fill="#0B1F3A" />
                <rect x="46" y="28" width="12" height="4" fill="#0B1F3A" />
                <rect x="28" y="42" width="6" height="6" fill="#0B1F3A" />
                <rect x="38" y="46" width="4" height="12" fill="#0B1F3A" />
                <rect x="46" y="42" width="6" height="6" fill="#0B1F3A" />
                <rect x="54" y="50" width="6" height="8" fill="#0B1F3A" />
                <rect x="28" y="54" width="6" height="4" fill="#0B1F3A" />
                <rect x="46" y="52" width="4" height="6" fill="#0B1F3A" />
              </svg>
            </div>
          </div>

          <div className="border-t border-[#E4DFD4] bg-[#FAF9F6] px-5 py-2.5 text-center text-[11px] text-[#526071]">
            If found, please return to {settings.address}, {settings.cityStatePin}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Personal Profile Banner */}
      <div className="border border-[#E4DFD4] bg-white p-6">
        <p className="text-xs font-medium text-[#8C6B21]">Student Academic Dashboard (Demo)</p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]">{student.name}</h2>
        <p className="mt-1 text-sm text-[#526071]">
          {student.className} - {student.section} · Roll No. {student.rollNo} · {student.house} · Admission No. {student.admissionNo}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#F0ECE2] pt-5 sm:grid-cols-4">
          <div><p className="text-xs text-[#64748B]">Attendance</p><p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">{student.attendancePercent}%</p></div>
          <div><p className="text-xs text-[#64748B]">Pending Homework</p><p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">{myHomework.length}</p></div>
          <div><p className="text-xs text-[#64748B]">Upcoming Exams</p><p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">{myExams.length}</p></div>
          <div>
            <p className="text-xs text-[#64748B]">Term I Score</p>
            <p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
              {myResult
                ? `${((myResult.subjects.reduce((a, s) => a + s.marksObtained, 0) / myResult.subjects.reduce((a, s) => a + s.maxMarks, 0)) * 100).toFixed(1)}%`
                : '—'}
            </p>
          </div>
        </div>
      </div>

      {/* Attendance Calendar Strip + Exam Schedule */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Attendance Calendar (Recent Days)</h3>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {myAttendance.slice(0, 10).map((a) => (
              <div
                key={a.id}
                className={`border p-2.5 text-center ${
                  a.status === 'Present'
                    ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                    : a.status === 'Absent'
                    ? 'border-[#FECACA] bg-[#FEF2F2]'
                    : 'border-[#FDE68A] bg-[#FFFBEB]'
                }`}
              >
                <p className="font-mono text-[11px] text-[#334155] tabular-nums">
                  {a.date.slice(5)}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#0B1F3A]">{a.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Examination Schedule</h3>
          <div className="mt-3 divide-y divide-[#F0ECE2]">
            {myExams.map((ex) => (
              <div key={ex.id} className="flex items-center justify-between py-2.5 text-sm">
                <div>
                  <p className="font-medium text-[#0B1F3A]">{ex.subject}</p>
                  <p className="text-xs text-[#64748B]">{ex.time}</p>
                </div>
                <span className="font-mono text-xs text-[#8C6B21] tabular-nums">
                  {formatDisplayDate(ex.date)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcements */}
      <div className="border border-[#E4DFD4] bg-white p-6">
        <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">School Announcements</h3>
        <div className="mt-3 divide-y divide-[#F0ECE2]">
          {notices
            .filter((n) => n.published)
            .slice(0, 3)
            .map((n) => (
              <div key={n.id} className="py-3">
                <p className="text-xs text-[#8C6B21] tabular-nums">{n.category} · {formatDisplayDate(n.date)}</p>
                <p className="text-sm font-medium text-[#0B1F3A]">{n.title}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
