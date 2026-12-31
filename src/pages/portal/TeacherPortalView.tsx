import React, { useState } from 'react';
import { Calendar, CheckSquare, Plus, Send } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { formatDisplayDate } from '../../services/schoolRepository';

interface LessonPlan {
  id: string;
  className: string;
  subject: string;
  unitTitle: string;
  objectives: string;
  weekLabel: string;
  completed: boolean;
}

const WEEKLY_SCHEDULE = [
  { day: 'Monday', slots: ['VIII-A Math', 'X-B Math', 'Free', 'VIII-A Math Lab', 'IX-A Math', 'Free'] },
  { day: 'Tuesday', slots: ['X-B Math', 'VIII-A Math', 'IX-A Math', 'Free', 'Remedial VIII', 'Dept Meet'] },
  { day: 'Wednesday', slots: ['VIII-A Math', 'Free', 'X-B Math', 'IX-A Math', 'VIII-A Club', 'Free'] },
  { day: 'Thursday', slots: ['IX-A Math', 'VIII-A Math', 'Free', 'X-B Math', 'X-B Doubts', 'Free'] },
  { day: 'Friday', slots: ['VIII-A Math', 'X-B Math', 'IX-A Math', 'Free', 'Quiz Prep', 'Planning'] },
];

export const TeacherPortalView: React.FC<{ section: string }> = ({ section }) => {
  const {
    students,
    homework,
    addHomework,
    submissions,
    reviewSubmission,
    results,
    messages,
    sendMessage,
  } = useEcosystem();

  const [hwTitle, setHwTitle] = useState('');
  const [hwSubject, setHwSubject] = useState('Mathematics');
  const [hwClass, setHwClass] = useState('Class VIII');
  const [hwDue, setHwDue] = useState('2027-01-12');
  const [hwMarks, setHwMarks] = useState(20);
  const [hwDesc, setHwDesc] = useState('');

  const [feedbackMap, setFeedbackMap] = useState<Record<string, { score: string; feedback: string }>>({});
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState('');

  const [lessonPlans, setLessonPlans] = useState<LessonPlan[]>([
    {
      id: 'lp-1',
      className: 'Class VIII',
      subject: 'Mathematics',
      unitTitle: 'Algebraic Identities & Factorization',
      objectives: 'Apply (a+b)^2, (a-b)^2, and difference of squares across word problems.',
      weekLabel: 'Week 1 · Jan 2027',
      completed: true,
    },
    {
      id: 'lp-2',
      className: 'Class VIII',
      subject: 'Mathematics',
      unitTitle: 'Mensuration — Surface Area & Volume',
      objectives: 'Derive cylinder and cuboid volume formulas with hands-on models.',
      weekLabel: 'Week 2 · Jan 2027',
      completed: false,
    },
  ]);
  const [lpClass, setLpClass] = useState('Class VIII');
  const [lpSubject, setLpSubject] = useState('Mathematics');
  const [lpUnit, setLpUnit] = useState('');
  const [lpObj, setLpObj] = useState('');
  const [lpWeek, setLpWeek] = useState('Week 3 · Jan 2027');

  const assignedClassStudents = students.filter((s) => s.className === 'Class VIII');

  const handleCreateHw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hwTitle.trim()) return;
    addHomework({
      className: hwClass,
      subject: hwSubject,
      title: hwTitle.trim(),
      description: hwDesc.trim() || 'Complete neatly in your notebook.',
      assignedBy: 'Mr. Devendra Malhotra',
      dueDate: hwDue,
      maxMarks: Number(hwMarks) || 10,
    });
    setHwTitle('');
    setHwDesc('');
  };

  if (section === 'homework') {
    return (
      <div className="space-y-8">
        <form onSubmit={handleCreateHw} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
            Create Homework / Assignment
          </h2>
          <p className="text-xs text-[#64748B]">
            New assignments appear immediately inside Student and Parent portals and generate a local demo notification.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Class</label>
              <select value={hwClass} onChange={(e) => setHwClass(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
                <option>Class VIII</option>
                <option>Class X</option>
                <option>Class V</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Subject</label>
              <input value={hwSubject} onChange={(e) => setHwSubject(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Due Date</label>
              <input type="date" value={hwDue} onChange={(e) => setHwDue(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Max Marks</label>
              <input type="number" min={5} max={100} value={hwMarks} onChange={(e) => setHwMarks(Number(e.target.value))} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Assignment Title *</label>
            <input required value={hwTitle} onChange={(e) => setHwTitle(e.target.value)} placeholder="e.g., Linear Equations Worksheet 4" className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Instructions</label>
            <textarea rows={2} value={hwDesc} onChange={(e) => setHwDesc(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66]">
            <Plus className="h-4 w-4" />
            <span>Assign Homework</span>
          </button>
        </form>

        {/* Submission Review Queue */}
        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Student Assignment Submissions ({submissions.length})
          </h3>
          <div className="mt-4 divide-y divide-[#F0ECE2]">
            {submissions.map((sub) => {
              const hw = homework.find((h) => h.id === sub.homeworkId);
              const draft = feedbackMap[sub.id] || {
                score: String(sub.score ?? ''),
                feedback: sub.feedback ?? '',
              };
              return (
                <div key={sub.id} className="py-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#8C6B21] tabular-nums">
                        {hw?.title || 'Assignment'} · Submitted {formatDisplayDate(sub.submittedAt)}
                      </p>
                      <p className="font-semibold text-[#0B1F3A]">{sub.studentName}</p>
                      <p className="text-xs text-[#526071] mt-0.5">
                        {sub.note} {sub.fileName ? `· File: ${sub.fileName}` : ''}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#0B1F3A]">{sub.status}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      placeholder={`Marks / ${hw?.maxMarks ?? 20}`}
                      value={draft.score}
                      onChange={(e) =>
                        setFeedbackMap((m) => ({
                          ...m,
                          [sub.id]: { ...draft, score: e.target.value },
                        }))
                      }
                      className="w-28 border border-[#CBD5E1] px-2.5 py-1.5 text-xs tabular-nums"
                    />
                    <input
                      type="text"
                      placeholder="Write brief feedback..."
                      value={draft.feedback}
                      onChange={(e) =>
                        setFeedbackMap((m) => ({
                          ...m,
                          [sub.id]: { ...draft, feedback: e.target.value },
                        }))
                      }
                      className="flex-1 min-w-[200px] border border-[#CBD5E1] px-2.5 py-1.5 text-xs"
                    />
                    <button
                      onClick={() =>
                        reviewSubmission(
                          sub.id,
                          'Reviewed',
                          Number(draft.score) || 0,
                          draft.feedback || 'Reviewed in demo portal.'
                        )
                      }
                      className="bg-[#0B1F3A] px-3.5 py-1.5 text-xs font-medium text-white"
                    >
                      Save Review
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'messages') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">Parent Messages Inbox</h2>
          {messages.map((m) => (
            <div key={m.id} className="border border-[#E4DFD4] bg-white p-5">
              <div className="flex justify-between text-xs text-[#64748B]">
                <span className="font-semibold text-[#0B1F3A]">{m.senderName} ({m.studentName})</span>
                <span className="font-mono tabular-nums">{formatDisplayDate(m.sentAt)}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#8C6B21]">{m.subject}</p>
              <p className="mt-1 text-sm text-[#334155]">{m.body}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!replyText.trim()) return;
            sendMessage({
              studentId: 'stu-1',
              studentName: 'Aarav Kulkarni (Demo)',
              senderRole: 'teacher',
              senderName: 'Mr. Devendra Malhotra',
              subject: 'Teacher Update — Class VIII-A',
              body: replyText.trim(),
            });
            setReplyText('');
            setReplySent('Reply posted to Parent Portal thread.');
            setTimeout(() => setReplySent(''), 2500);
          }}
          className="border border-[#E4DFD4] bg-white p-6 space-y-4 lg:col-span-5 h-fit"
        >
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Send Parent Note</h3>
          <textarea
            rows={4}
            required
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write update for Aarav’s parents..."
            className="w-full border border-[#CBD5E1] p-3 text-sm"
          />
          <button type="submit" className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">
            <Send className="h-3.5 w-3.5" />
            <span>Send Reply</span>
          </button>
          {replySent && <p className="text-xs text-[#166534]">{replySent}</p>}
        </form>
      </div>
    );
  }

  if (section === 'planning') {
    const handleAddPlan = (e: React.FormEvent) => {
      e.preventDefault();
      if (!lpUnit.trim()) return;
      setLessonPlans((prev) => [
        {
          id: `lp-${Date.now()}`,
          className: lpClass,
          subject: lpSubject,
          unitTitle: lpUnit.trim(),
          objectives: lpObj.trim() || 'Core concept walkthrough and guided practice.',
          weekLabel: lpWeek.trim() || 'Upcoming Week',
          completed: false,
        },
        ...prev,
      ]);
      setLpUnit('');
      setLpObj('');
    };

    const toggleComplete = (id: string) => {
      setLessonPlans((prev) =>
        prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p))
      );
    };

    return (
      <div className="space-y-8">
        {/* Weekly Schedule Grid */}
        <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
          <div className="flex items-center gap-2 border-b border-[#E4DFD4] px-6 py-4">
            <Calendar className="h-4 w-4 text-[#8C6B21]" />
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Weekly Teaching Schedule — Mr. Devendra Malhotra (Demo)
            </h2>
          </div>
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] font-semibold text-[#526071]">
              <tr>
                <th className="px-5 py-3">Day</th>
                <th className="px-3 py-3">P1 (08:30)</th>
                <th className="px-3 py-3">P2 (09:15)</th>
                <th className="px-3 py-3">P3 (10:00)</th>
                <th className="px-3 py-3">P4 (11:00)</th>
                <th className="px-3 py-3">P5 (11:45)</th>
                <th className="px-5 py-3">P6 (12:30)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2]">
              {WEEKLY_SCHEDULE.map((row) => (
                <tr key={row.day} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-semibold text-[#0B1F3A]">{row.day}</td>
                  {row.slots.map((slot, idx) => (
                    <td
                      key={`${row.day}-${idx}`}
                      className={`px-3 py-3 ${
                        slot === 'Free'
                          ? 'text-[#94A3B8]'
                          : 'font-medium text-[#172233]'
                      }`}
                    >
                      {slot}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Lesson Plans + Add Form */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddPlan}
            className="h-fit space-y-4 border border-[#E4DFD4] bg-white p-6 lg:col-span-5"
          >
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Add Lesson Plan Unit
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Class</label>
                <select
                  value={lpClass}
                  onChange={(e) => setLpClass(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                >
                  <option>Class VIII</option>
                  <option>Class IX</option>
                  <option>Class X</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Subject</label>
                <input
                  value={lpSubject}
                  onChange={(e) => setLpSubject(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Week / Term Label</label>
              <input
                value={lpWeek}
                onChange={(e) => setLpWeek(e.target.value)}
                className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Unit Title *</label>
              <input
                required
                value={lpUnit}
                onChange={(e) => setLpUnit(e.target.value)}
                placeholder="e.g., Linear Graphs & Coordinates"
                className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Learning Objectives</label>
              <textarea
                rows={3}
                value={lpObj}
                onChange={(e) => setLpObj(e.target.value)}
                className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66]"
            >
              <Plus className="h-4 w-4" />
              <span>Save Lesson Plan</span>
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Saved Lesson Units ({lessonPlans.length})
            </h3>
            {lessonPlans.map((lp) => (
              <div key={lp.id} className="border border-[#E4DFD4] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#8C6B21]">
                      {lp.className} · {lp.subject} · {lp.weekLabel}
                    </p>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-[#0B1F3A]">
                      {lp.unitTitle}
                    </h4>
                    <p className="mt-1 text-sm text-[#42526B]">{lp.objectives}</p>
                  </div>
                  <button
                    onClick={() => toggleComplete(lp.id)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium ${
                      lp.completed
                        ? 'border-[#166534] bg-[#F0FDF4] text-[#166534]'
                        : 'border-[#CBD5E1] bg-white text-[#42526B] hover:border-[#0B1F3A]'
                    }`}
                  >
                    <CheckSquare className="h-3.5 w-3.5" />
                    <span>{lp.completed ? 'Completed' : 'Mark Done'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default Teacher Overview + Class Directory + Performance
  const classAvg = (() => {
    const clsResults = results.filter((r) => r.className === 'Class VIII');
    if (clsResults.length === 0) return '0%';
    let got = 0;
    let max = 0;
    clsResults.forEach((r) =>
      r.subjects.forEach((s) => {
        got += s.marksObtained;
        max += s.maxMarks;
      })
    );
    return max ? `${((got / max) * 100).toFixed(1)}%` : '0%';
  })();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Assigned Class', value: 'VIII-A' },
          { label: 'Students in Section', value: String(assignedClassStudents.length) },
          { label: 'Active Homework', value: String(homework.length) },
          { label: 'Class VIII Term I Avg', value: classAvg },
        ].map((k) => (
          <div key={k.label} className="border border-[#E4DFD4] bg-white p-5">
            <p className="text-xs text-[#64748B]">{k.label}</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
              {k.value}
            </p>
          </div>
        ))}
      </div>

      {/* Student Directory */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-6 py-4">
          <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Student Directory — Assigned Classes (Demo)
          </h2>
        </div>
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-6 py-3">Roll / Adm No.</th>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">House</th>
              <th className="px-4 py-3">Parent Contact</th>
              <th className="px-6 py-3 text-right">Attendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {students.map((s) => (
              <tr key={s.id} className="hover:bg-[#FAF9F6]">
                <td className="px-6 py-3 font-mono text-xs text-[#526071] tabular-nums">
                  #{s.rollNo} · {s.admissionNo}
                </td>
                <td className="px-4 py-3 font-medium text-[#0B1F3A]">{s.name}</td>
                <td className="px-4 py-3 text-xs text-[#42526B]">
                  {s.className}-{s.section}
                </td>
                <td className="px-4 py-3 text-xs text-[#526071]">{s.house}</td>
                <td className="px-4 py-3 text-xs text-[#42526B]">
                  {s.parentName} · <span className="font-mono tabular-nums">{s.parentPhone}</span>
                </td>
                <td className="px-6 py-3 text-right font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums">
                  {s.attendancePercent}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
