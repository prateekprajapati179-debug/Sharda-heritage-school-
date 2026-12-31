import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { useSchool } from '../../context/SchoolContext';
import { EXAM_TIMETABLE_DEMO } from '../../data/ecosystemSeed';
import { formatDisplayDate } from '../../services/schoolRepository';
import { StudentResult } from '../../types/ecosystem';

export const ExamsResultsModule: React.FC<{ canEdit?: boolean }> = ({ canEdit = true }) => {
  const { settings } = useSchool();
  const { results, updateStudentMarks, togglePublishResult } = useEcosystem();
  const [selectedId, setSelectedId] = useState(results[0]?.id || '');
  const [showReportCard, setShowReportCard] = useState<StudentResult | null>(null);

  const selected = results.find((r) => r.id === selectedId) || results[0];

  const computeGrade = (pct: number) => {
    if (pct >= 91) return 'A1';
    if (pct >= 81) return 'A2';
    if (pct >= 71) return 'B1';
    if (pct >= 61) return 'B2';
    if (pct >= 51) return 'C1';
    return 'C2';
  };

  const handleMarkChange = (idx: number, val: string) => {
    if (!selected) return;
    const clamped = Math.max(0, Math.min(100, Number(val) || 0));
    const next = selected.subjects.map((s, i) =>
      i === idx
        ? { ...s, marksObtained: clamped, grade: computeGrade((clamped / s.maxMarks) * 100) }
        : s
    );
    updateStudentMarks(selected.id, next);
  };

  return (
    <div className="space-y-8">
      {/* Marks Entry & Publishing */}
      {selected && (
        <div className="border border-[#E4DFD4] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#E4DFD4] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                Subject-Wise Marks & Result Publishing (Demo)
              </h2>
              <p className="text-xs text-[#64748B]">
                Editing marks immediately recalculates grades and updates Parent & Student report cards.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selected.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium"
              >
                {results.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.studentName} ({r.className})
                  </option>
                ))}
              </select>
              {canEdit && (
                <button
                  onClick={() => togglePublishResult(selected.id)}
                  className={`border px-3.5 py-2 text-xs font-semibold ${
                    selected.published
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                      : 'border-[#C6A048] bg-[#F5EFE0] text-[#0B1F3A]'
                  }`}
                >
                  {selected.published ? 'Published' : 'Publish Result'}
                </button>
              )}
              <button
                onClick={() => setShowReportCard(selected)}
                className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3.5 py-2 text-xs font-medium text-[#0B1F3A]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Report Card</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                <tr>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-4 py-3 text-right">Marks Obtained</th>
                  <th className="px-4 py-3 text-right">Max</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-5 py-3">Performance Bar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE2]">
                {selected.subjects.map((sub, idx) => (
                  <tr key={sub.subject}>
                    <td className="px-5 py-3 font-medium text-[#0B1F3A]">{sub.subject}</td>
                    <td className="px-4 py-3 text-right">
                      {canEdit ? (
                        <input
                          type="number"
                          min={0}
                          max={sub.maxMarks}
                          value={sub.marksObtained}
                          onChange={(e) => handleMarkChange(idx, e.target.value)}
                          className="w-20 border border-[#CBD5E1] px-2 py-1 text-right font-mono text-xs tabular-nums"
                        />
                      ) : (
                        <span className="font-mono text-xs tabular-nums">{sub.marksObtained}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-xs text-[#64748B] tabular-nums">
                      {sub.maxMarks}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#8C6B21]">{sub.grade}</td>
                    <td className="px-5 py-3">
                      <div className="h-2 w-full max-w-[180px] bg-[#F3F0E9]">
                        <div
                          className="h-full bg-[#0B1F3A]"
                          style={{ width: `${Math.round((sub.marksObtained / sub.maxMarks) * 100)}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Examination Timetable */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-5 py-4">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Examination Timetable (Sample Schedule)
          </h3>
        </div>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Examination</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Date & Time</th>
              <th className="px-5 py-3">Room</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {EXAM_TIMETABLE_DEMO.map((ex) => (
              <tr key={ex.id}>
                <td className="px-5 py-3 text-xs text-[#526071]">{ex.examName}</td>
                <td className="px-4 py-3 text-xs font-medium text-[#0B1F3A]">{ex.classGroup}</td>
                <td className="px-4 py-3 font-medium text-[#0B1F3A]">{ex.subject}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums">
                  {formatDisplayDate(ex.date)} · {ex.time}
                </td>
                <td className="px-5 py-3 text-xs text-[#526071]">{ex.room}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Printable Report Card Preview */}
      {showReportCard && (
        <div className="border border-[#0B1F3A] bg-white p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0B1F3A] pb-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A]">{settings.schoolName}</h3>
              <p className="text-xs text-[#8C6B21]">
                {showReportCard.examName} · {showReportCard.term} · DEMO REPORT CARD
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white">
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button onClick={() => setShowReportCard(null)} className="border border-[#CBD5E1] px-4 py-2 text-xs">
                Close
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
            <div><span className="text-[#64748B]">Student:</span> <strong>{showReportCard.studentName}</strong></div>
            <div><span className="text-[#64748B]">Class:</span> <strong>{showReportCard.className}</strong></div>
            <div><span className="text-[#64748B]">Status:</span> <strong>{showReportCard.published ? 'Published' : 'Draft'}</strong></div>
          </div>

          <table className="mt-5 w-full border border-[#E4DFD4] text-left text-xs">
            <thead className="bg-[#FAF9F6] font-semibold">
              <tr>
                <th className="border border-[#E4DFD4] px-3 py-2">Subject</th>
                <th className="border border-[#E4DFD4] px-3 py-2 text-right">Marks</th>
                <th className="border border-[#E4DFD4] px-3 py-2">Grade</th>
                <th className="border border-[#E4DFD4] px-3 py-2">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {showReportCard.subjects.map((s) => (
                <tr key={s.subject}>
                  <td className="border border-[#E4DFD4] px-3 py-2 font-medium">{s.subject}</td>
                  <td className="border border-[#E4DFD4] px-3 py-2 text-right font-mono tabular-nums">{s.marksObtained} / {s.maxMarks}</td>
                  <td className="border border-[#E4DFD4] px-3 py-2 font-semibold">{s.grade}</td>
                  <td className="border border-[#E4DFD4] px-3 py-2 text-[#526071]">{s.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
