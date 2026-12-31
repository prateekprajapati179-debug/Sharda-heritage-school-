import React, { useState } from 'react';
import { Check, Info, QrCode, ShieldCheck } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { TEACHER_ATTENDANCE_DEMO } from '../../data/ecosystemSeed';
import { AttendanceRecord } from '../../types/ecosystem';

type AttendanceTab = 'manual' | 'qr' | 'privacy' | 'corrections';

interface CorrectionReq {
  id: string;
  studentName: string;
  date: string;
  fromStatus: string;
  toStatus: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export const AttendanceModule: React.FC<{ canEdit?: boolean }> = ({ canEdit = true }) => {
  const { students, attendance, markClassAttendance, session } = useEcosystem();
  const [tab, setTab] = useState<AttendanceTab>('manual');
  const [date, setDate] = useState('2026-12-30');
  const [selectedClass, setSelectedClass] = useState('Class VIII');
  const [savedNotice, setSavedNotice] = useState('');
  const [qrLastScan, setQrLastScan] = useState('');
  const [consentMap, setConsentMap] = useState<Record<string, boolean>>({
    'stu-1': false,
    'stu-2': false,
    'stu-4': false,
  });
  const [nonBiometricAlt, setNonBiometricAlt] = useState<Record<string, string>>({
    'stu-1': 'QR Smart Card Pass',
    'stu-2': 'Manual Roll Call',
    'stu-4': 'Manual Roll Call',
  });
  const [simulatedFaceResult, setSimulatedFaceResult] = useState('');

  const [corrections, setCorrections] = useState<CorrectionReq[]>([
    {
      id: 'cor-1',
      studentName: 'Aarav Kulkarni (Demo)',
      date: '2026-12-26',
      fromStatus: 'Absent',
      toStatus: 'Leave',
      reason: 'Medical appointment note submitted by parent.',
      status: 'Pending',
    },
  ]);
  const [corStudent, setCorStudent] = useState(students[0]?.name || '');
  const [corDate, setCorDate] = useState('2026-12-28');
  const [corReason, setCorReason] = useState('');

  const classStudents = students.filter((s) => s.className === selectedClass);

  const initialStatusFor = (stuId: string): AttendanceRecord['status'] => {
    const found = attendance.find(
      (a) => a.date === date && a.className === selectedClass && a.studentId === stuId
    );
    return found?.status || 'Present';
  };

  const [draft, setDraft] = useState<Record<string, AttendanceRecord['status']>>({});
  const getStatus = (stuId: string) => draft[stuId] ?? initialStatusFor(stuId);

  const handleSave = () => {
    markClassAttendance(
      date,
      selectedClass,
      classStudents.map((s) => ({ studentId: s.id, status: getStatus(s.id) })),
      session?.displayName || 'Faculty (Demo)'
    );
    setSavedNotice(`Attendance saved for ${selectedClass} (${date}).`);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleSimulatedQrScan = (stuId: string, stuName: string) => {
    markClassAttendance(
      date,
      selectedClass,
      classStudents.map((s) => ({
        studentId: s.id,
        status: s.id === stuId ? 'Present' : getStatus(s.id),
      })),
      'QR Demo Scanner (Simulated)'
    );
    setDraft((d) => ({ ...d, [stuId]: 'Present' }));
    setQrLastScan(`Simulated QR scan accepted for ${stuName} — marked Present on ${date}.`);
  };

  const handleAddCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corReason.trim()) return;
    setCorrections((prev) => [
      {
        id: `cor-${Date.now()}`,
        studentName: corStudent,
        date: corDate,
        fromStatus: 'Absent',
        toStatus: 'Present',
        reason: corReason.trim(),
        status: 'Pending',
      },
      ...prev,
    ]);
    setCorReason('');
  };

  const presentCount = classStudents.filter((s) => getStatus(s.id) === 'Present').length;

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1 border border-[#E4DFD4] bg-white p-1">
        {(
          [
            ['manual', 'Manual Register'],
            ['qr', 'QR Attendance Demo'],
            ['privacy', 'Face Recognition Concept & Consent'],
            ['corrections', 'Correction Workflow'],
          ] as [AttendanceTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              tab === id ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'qr' && (
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-4 text-xs text-[#423310]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
            <span>
              <strong>Simulated QR Demo:</strong> Clicking a student pass simulates an ID card scan and updates the live demo register. No webcam or camera hardware is accessed.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {classStudents.map((stu) => (
              <div key={stu.id} className="border border-[#E4DFD4] bg-white p-5 flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center border border-[#0B1F3A] bg-[#FAF9F6] text-[#0B1F3A]">
                  <QrCode className="h-12 w-12" />
                </div>
                <p className="mt-3 font-serif text-lg font-semibold text-[#0B1F3A]">{stu.name}</p>
                <p className="font-mono text-[11px] text-[#64748B]">{stu.admissionNo}</p>
                <p className="mt-1 text-xs font-medium text-[#8C6B21]">Current: {getStatus(stu.id)}</p>
                {canEdit && (
                  <button
                    onClick={() => handleSimulatedQrScan(stu.id, stu.name)}
                    className="mt-4 w-full bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]"
                  >
                    Simulate QR Check-In
                  </button>
                )}
              </div>
            ))}
          </div>

          {qrLastScan && (
            <div className="border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-xs font-medium text-[#166534]">
              {qrLastScan}
            </div>
          )}
        </div>
      )}

      {tab === 'privacy' && (
        <div className="space-y-6">
          <div className="border border-[#0B1F3A] bg-[#0B1F3A] p-6 text-white">
            <div className="flex items-center gap-2 text-[#E5C672]">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-[0.12em]">
                PRIVACY-FIRST BIOMETRIC CONCEPT NOTICE
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold">
              Simulated Face-Recognition Concept & Parent Consent Controls
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
              This demonstration <strong>never captures, uploads, stores, or processes real children’s facial images or biometric templates</strong>. In real schools, any biometric attendance system requires explicit written legal/guardian consent, strict DPDP compliance, encryption, and permanent non-biometric alternatives.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                <tr>
                  <th className="px-5 py-3">Student (Demo)</th>
                  <th className="px-4 py-3">Identity Verification</th>
                  <th className="px-4 py-3">Guardian Consent (Demo)</th>
                  <th className="px-4 py-3">Non-Biometric Alternative</th>
                  <th className="px-5 py-3 text-right">Concept Simulation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE2]">
                {classStudents.map((stu) => {
                  const consented = Boolean(consentMap[stu.id]);
                  return (
                    <tr key={stu.id}>
                      <td className="px-5 py-3 font-medium text-[#0B1F3A]">{stu.name}</td>
                      <td className="px-4 py-3 text-xs text-[#526071]">
                        {consented ? 'Opt-In Recorded (Demo)' : 'Non-Biometric Only'}
                      </td>
                      <td className="px-4 py-3">
                        <label className="inline-flex items-center gap-2 text-xs text-[#172233]">
                          <input
                            type="checkbox"
                            checked={consented}
                            onChange={(e) =>
                              setConsentMap((m) => ({ ...m, [stu.id]: e.target.checked }))
                            }
                          />
                          <span>{consented ? 'Consent Granted' : 'Consent Withheld'}</span>
                        </label>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={nonBiometricAlt[stu.id] || 'Manual Roll Call'}
                          onChange={(e) =>
                            setNonBiometricAlt((a) => ({ ...a, [stu.id]: e.target.value }))
                          }
                          className="border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs"
                        >
                          <option>Manual Roll Call</option>
                          <option>QR Smart Card Pass</option>
                          <option>RFID Gate Card (Future)</option>
                        </select>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          onClick={() =>
                            setSimulatedFaceResult(
                              consented
                                ? `SIMULATION ONLY (No Camera/Biometrics): Concept match would mark ${stu.name} Present.`
                                : `Blocked by privacy control: ${stu.name} has no consent — use ${nonBiometricAlt[stu.id] || 'Manual Roll Call'}.`
                            )
                          }
                          className="border border-[#0B1F3A] px-3 py-1 text-xs font-medium text-[#0B1F3A] hover:bg-[#FAF9F6]"
                        >
                          Run Concept Check
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {simulatedFaceResult && (
            <div className="border border-[#C6A048]/40 bg-[#FAF9F6] p-4 text-xs font-medium text-[#0B1F3A]">
              {simulatedFaceResult}
            </div>
          )}
        </div>
      )}

      {tab === 'corrections' && (
        <div className="space-y-6">
          <form onSubmit={handleAddCorrection} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Submit Attendance Correction Request (Demo)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <select
                value={corStudent}
                onChange={(e) => setCorStudent(e.target.value)}
                className="border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
              >
                {students.map((s) => (
                  <option key={s.id}>{s.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={corDate}
                onChange={(e) => setCorDate(e.target.value)}
                className="border border-[#CBD5E1] px-3 py-2 text-sm"
              />
              <input
                required
                value={corReason}
                onChange={(e) => setCorReason(e.target.value)}
                placeholder="Reason (e.g., medical leave slip)"
                className="border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">
              Submit Request
            </button>
          </form>

          <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                <tr>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Change</th>
                  <th className="px-4 py-3">Reason</th>
                  <th className="px-5 py-3 text-right">Status / Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE2]">
                {corrections.map((c) => (
                  <tr key={c.id}>
                    <td className="px-5 py-3 font-medium text-[#0B1F3A]">{c.studentName}</td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">{c.date}</td>
                    <td className="px-4 py-3 text-xs">{c.fromStatus} → {c.toStatus}</td>
                    <td className="px-4 py-3 text-xs text-[#526071]">{c.reason}</td>
                    <td className="px-5 py-3 text-right space-x-2">
                      {canEdit && c.status === 'Pending' ? (
                        <>
                          <button
                            onClick={() =>
                              setCorrections((prev) =>
                                prev.map((x) => (x.id === c.id ? { ...x, status: 'Approved' } : x))
                              )
                            }
                            className="text-xs font-semibold text-[#166534] underline"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() =>
                              setCorrections((prev) =>
                                prev.map((x) => (x.id === c.id ? { ...x, status: 'Rejected' } : x))
                              )
                            }
                            className="text-xs font-semibold text-[#991B1B] underline"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-medium text-[#8C6B21]">{c.status}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'manual' && (
        <div className="space-y-8">
          <div className="border border-[#E4DFD4] bg-white">
            <div className="flex flex-col gap-4 border-b border-[#E4DFD4] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                  Smart Daily Attendance Register (Demo)
                </h2>
                <p className="text-xs text-[#64748B] tabular-nums">
                  {presentCount} / {classStudents.length} marked Present for {selectedClass}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={selectedClass}
                  onChange={(e) => {
                    setSelectedClass(e.target.value);
                    setDraft({});
                  }}
                  className="border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium"
                >
                  <option>Class VIII</option>
                  <option>Class X</option>
                  <option>Class V</option>
                </select>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setDraft({});
                  }}
                  className="border border-[#CBD5E1] px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                  <tr>
                    <th className="px-5 py-3">Roll No.</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Monthly Summary</th>
                    <th className="px-5 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE2]">
                  {classStudents.map((stu) => {
                    const st = getStatus(stu.id);
                    return (
                      <tr key={stu.id} className="hover:bg-[#FAF9F6]">
                        <td className="px-5 py-3 font-mono text-xs tabular-nums">#{stu.rollNo}</td>
                        <td className="px-4 py-3 font-medium text-[#0B1F3A]">{stu.name}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[#526071] tabular-nums">
                          {stu.attendancePercent}%
                        </td>
                        <td className="px-5 py-3 text-right">
                          {canEdit ? (
                            <div className="inline-flex border border-[#E4DFD4] p-0.5 bg-[#FAF9F6]">
                              {(['Present', 'Absent', 'Leave'] as const).map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setDraft((d) => ({ ...d, [stu.id]: opt }))}
                                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                                    st === opt
                                      ? opt === 'Present'
                                        ? 'bg-[#166534] text-white'
                                        : opt === 'Absent'
                                        ? 'bg-[#B91C1C] text-white'
                                        : 'bg-[#B45309] text-white'
                                      : 'text-[#526071] hover:bg-white'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-[#0B1F3A]">{st}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {canEdit && (
              <div className="flex flex-wrap items-center gap-4 border-t border-[#E4DFD4] bg-[#FAF9F6] px-5 py-4">
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1A3B66]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save Daily Attendance</span>
                </button>
                {savedNotice && <span className="text-xs font-medium text-[#166534]">{savedNotice}</span>}
              </div>
            )}
          </div>

          <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
            <div className="border-b border-[#E4DFD4] px-5 py-4">
              <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                Teacher Attendance Overview (Demo Monthly Report)
              </h3>
            </div>
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                <tr>
                  <th className="px-5 py-3">Faculty Member</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3 text-right">Days Present</th>
                  <th className="px-5 py-3 text-right">Today</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE2]">
                {TEACHER_ATTENDANCE_DEMO.map((t) => (
                  <tr key={t.id}>
                    <td className="px-5 py-3 font-medium text-[#0B1F3A]">{t.teacherName}</td>
                    <td className="px-4 py-3 text-xs text-[#526071]">{t.department}</td>
                    <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                      {t.presentDays} / {t.totalDays}
                    </td>
                    <td className="px-5 py-3 text-right text-xs font-medium text-[#8C6B21]">
                      {t.todayStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
