import React, { useState } from 'react';
import { Bus, Printer, Send } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { useSchool } from '../../context/SchoolContext';
import { EXAM_TIMETABLE_DEMO } from '../../data/ecosystemSeed';
import { formatDisplayDate } from '../../services/schoolRepository';
import { FeeInvoice } from '../../types/ecosystem';

export const ParentPortalView: React.FC<{ section: string }> = ({ section }) => {
  const { notices, settings } = useSchool();
  const {
    students,
    activeStudentId,
    attendance,
    homework,
    results,
    invoices,
    routes,
    buses,
    messages,
    sendMessage,
  } = useEcosystem();

  const child = students.find((s) => s.id === activeStudentId) || students[0];
  const childAttendance = attendance.filter((a) => a.studentId === child.id);
  const childHomework = homework.filter((h) => h.className === child.className);
  const childExams = EXAM_TIMETABLE_DEMO.filter((e) => e.classGroup === child.className);
  const childResult = results.find((r) => r.studentId === child.id && r.published);
  const childInvoices = invoices.filter((i) => i.studentId === child.id);
  const childRoute = routes.find((r) => r.id === child.busRouteId);
  const childBus = buses.find((b) => b.id === childRoute?.busId);
  const childMessages = messages.filter((m) => m.studentId === child.id);

  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [receiptInvoice, setReceiptInvoice] = useState<FeeInvoice | null>(null);
  const [sentNotice, setSentNotice] = useState('');

  const [supportCategory, setSupportCategory] = useState('Transport & Bus Route');
  const [supportSubject, setSupportSubject] = useState('');
  const [supportDetails, setSupportDetails] = useState('');
  const [supportSubmittedMsg, setSupportSubmittedMsg] = useState('');
  const [supportTickets, setSupportTickets] = useState<
    { id: string; category: string; subject: string; details: string; createdAt: string; status: 'Open' | 'Resolved' }[]
  >([
    {
      id: 'TKT-1042',
      category: 'Academics & Report Card',
      subject: 'Clarification on Term II Science Lab Schedule',
      details: 'Requested printed lab practical dates for Class VIII-A.',
      createdAt: '2026-12-22',
      status: 'Resolved',
    },
  ]);

  const pendingTotal = childInvoices.reduce((acc, i) => acc + (i.amount - i.paidAmount), 0);
  const paidTotal = childInvoices.reduce((acc, i) => acc + i.paidAmount, 0);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgSubject.trim() || !msgBody.trim()) return;
    sendMessage({
      studentId: child.id,
      studentName: child.name,
      senderRole: 'parent',
      senderName: child.parentName,
      subject: msgSubject.trim(),
      body: msgBody.trim(),
    });
    setMsgSubject('');
    setMsgBody('');
    setSentNotice('Demo message saved to teacher inbox.');
    setTimeout(() => setSentNotice(''), 2500);
  };

  if (section === 'fees') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border border-[#E4DFD4] bg-white p-5">
            <p className="text-xs text-[#64748B]">Total Paid (Demo)</p>
            <p className="mt-2 font-serif text-2xl font-semibold text-[#166534] tabular-nums">
              ₹{paidTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="border border-[#E4DFD4] bg-white p-5">
            <p className="text-xs text-[#64748B]">Pending Balance (Demo)</p>
            <p className="mt-2 font-serif text-2xl font-semibold text-[#9A3412] tabular-nums">
              ₹{pendingTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="border border-[#E4DFD4] bg-white p-5">
            <p className="text-xs text-[#64748B]">Online Payment Gateway</p>
            <p className="mt-2 text-sm font-semibold text-[#0B1F3A]">Integration Ready</p>
            <p className="text-xs text-[#64748B]">Razorpay / PayU not active in demo</p>
          </div>
        </div>

        <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
              <tr>
                <th className="px-5 py-3">Invoice / Receipt</th>
                <th className="px-4 py-3">Term</th>
                <th className="px-4 py-3">Due Date</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2]">
              {childInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-mono text-xs tabular-nums">{inv.receiptNo}</td>
                  <td className="px-4 py-3 text-[#0B1F3A]">{inv.term}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#526071] tabular-nums">
                    {formatDisplayDate(inv.dueDate)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                    ₹{inv.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-[#8C6B21]">{inv.status}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => setReceiptInvoice(inv)}
                      className="text-xs font-medium text-[#0B1F3A] underline underline-offset-2 hover:text-[#8C6B21]"
                    >
                      View Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {receiptInvoice && (
          <div className="border border-[#0B1F3A] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4DFD4] pb-4">
              <div>
                <p className="font-serif text-xl font-semibold text-[#0B1F3A]">{settings.schoolName}</p>
                <p className="text-xs text-[#8C6B21]">Demo Fee Receipt Layout — Not a Real Tax Invoice</p>
              </div>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3 py-1.5 text-xs font-medium text-[#0B1F3A]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Receipt</span>
              </button>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
              <div><dt className="text-[#64748B]">Receipt No</dt><dd className="font-mono font-medium mt-0.5">{receiptInvoice.receiptNo}</dd></div>
              <div><dt className="text-[#64748B]">Student</dt><dd className="font-medium mt-0.5">{receiptInvoice.studentName}</dd></div>
              <div><dt className="text-[#64748B]">Paid Amount</dt><dd className="font-mono font-medium mt-0.5 tabular-nums">₹{receiptInvoice.paidAmount.toLocaleString('en-IN')}</dd></div>
              <div><dt className="text-[#64748B]">Payment Mode</dt><dd className="mt-0.5">{receiptInvoice.paymentMode || 'Pending'}</dd></div>
            </dl>
          </div>
        )}
      </div>
    );
  }

  if (section === 'messages') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
            Communication Thread with Class Teacher
          </h2>
          {childMessages.map((m) => (
            <div key={m.id} className="border border-[#E4DFD4] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <span className="font-semibold text-[#0B1F3A]">
                  {m.senderName} ({m.senderRole === 'parent' ? 'Parent' : 'Teacher'})
                </span>
                <span className="font-mono tabular-nums">{formatDisplayDate(m.sentAt)}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#8C6B21]">{m.subject}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#334155]">{m.body}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendMessage} className="border border-[#E4DFD4] bg-white p-6 space-y-4 lg:col-span-5 h-fit">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Message {child.classTeacher}
          </h3>
          <p className="text-xs text-[#64748B]">Demo local thread visible inside Teacher Portal.</p>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Subject</label>
            <input
              required
              value={msgSubject}
              onChange={(e) => setMsgSubject(e.target.value)}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              placeholder="e.g., Upcoming leave request"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Message</label>
            <textarea
              required
              rows={4}
              value={msgBody}
              onChange={(e) => setMsgBody(e.target.value)}
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send Message (Demo)</span>
          </button>
          {sentNotice && <p className="text-xs text-[#166534]">{sentNotice}</p>}
        </form>
      </div>
    );
  }

  if (section === 'academics') {
    const totalMarks = childResult?.subjects.reduce((s, x) => s + x.marksObtained, 0) || 0;
    const maxTotal = childResult?.subjects.reduce((s, x) => s + x.maxMarks, 0) || 1;
    const pct = ((totalMarks / maxTotal) * 100).toFixed(1);

    return (
      <div className="space-y-8">
        {/* Report Card */}
        <div className="border border-[#E4DFD4] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DFD4] pb-4">
            <div>
              <p className="text-xs font-medium text-[#8C6B21]">Published Report Card (Demo)</p>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                {childResult ? `${childResult.examName} — ${childResult.term}` : 'No Published Result'}
              </h2>
            </div>
            {childResult && (
              <div className="flex items-center gap-4">
                <span className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                  {pct}%
                </span>
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3 py-1.5 text-xs font-medium text-[#0B1F3A]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
              </div>
            )}
          </div>
          {childResult && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
                  <tr>
                    <th className="px-4 py-2.5">Subject</th>
                    <th className="px-4 py-2.5 text-right">Marks</th>
                    <th className="px-4 py-2.5">Grade</th>
                    <th className="px-4 py-2.5">Teacher Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE2]">
                  {childResult.subjects.map((sub) => (
                    <tr key={sub.subject}>
                      <td className="px-4 py-2.5 font-medium text-[#0B1F3A]">{sub.subject}</td>
                      <td className="px-4 py-2.5 text-right font-mono text-xs tabular-nums">
                        {sub.marksObtained} / {sub.maxMarks}
                      </td>
                      <td className="px-4 py-2.5 text-xs font-semibold text-[#8C6B21]">{sub.grade}</td>
                      <td className="px-4 py-2.5 text-xs text-[#526071]">{sub.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Homework & Exam Timetable */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="border border-[#E4DFD4] bg-white p-6">
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Homework & Assignments</h3>
            <div className="mt-4 divide-y divide-[#F0ECE2]">
              {childHomework.map((hw) => (
                <div key={hw.id} className="py-3.5">
                  <p className="text-xs text-[#8C6B21] tabular-nums">
                    {hw.subject} · Due {formatDisplayDate(hw.dueDate)}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">{hw.title}</p>
                  <p className="mt-1 text-xs text-[#526071]">{hw.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#E4DFD4] bg-white p-6">
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Upcoming Exam Timetable</h3>
            <div className="mt-4 divide-y divide-[#F0ECE2]">
              {childExams.map((ex) => (
                <div key={ex.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <div>
                    <p className="font-medium text-[#0B1F3A]">{ex.subject}</p>
                    <p className="text-xs text-[#64748B]">{ex.time} · {ex.room}</p>
                  </div>
                  <span className="font-mono text-xs text-[#8C6B21] tabular-nums">
                    {formatDisplayDate(ex.date)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'support') {
    const handleSupportSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!supportSubject.trim() || !supportDetails.trim()) return;
      const newTicket = {
        id: `TKT-${1043 + supportTickets.length}`,
        category: supportCategory,
        subject: supportSubject.trim(),
        details: supportDetails.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'Open' as const,
      };
      setSupportTickets((prev) => [newTicket, ...prev]);
      setSupportSubject('');
      setSupportDetails('');
      setSupportSubmittedMsg(`Demo request ${newTicket.id} logged locally.`);
      setTimeout(() => setSupportSubmittedMsg(''), 3000);
    };

    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSupportSubmit}
          className="h-fit space-y-4 border border-[#E4DFD4] bg-white p-6 lg:col-span-5"
        >
          <div>
            <p className="text-xs font-medium text-[#8C6B21]">Parent Helpdesk (Demo)</p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
              Feedback & Support Request
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Requests submitted here are stored in local demo state only — no external email or ticket system is connected.
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Category</label>
            <select
              value={supportCategory}
              onChange={(e) => setSupportCategory(e.target.value)}
              className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
            >
              <option>Transport & Bus Route</option>
              <option>Academics & Report Card</option>
              <option>Fee & Receipt Query</option>
              <option>Campus Safety & Feedback</option>
              <option>General Administration</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Subject *</label>
            <input
              required
              value={supportSubject}
              onChange={(e) => setSupportSubject(e.target.value)}
              placeholder="Brief summary of your query"
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Details *</label>
            <textarea
              required
              rows={4}
              value={supportDetails}
              onChange={(e) => setSupportDetails(e.target.value)}
              placeholder="Share relevant details for the school office..."
              className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Submit Support Ticket</span>
          </button>
          {supportSubmittedMsg && (
            <p className="text-xs text-[#166534]">{supportSubmittedMsg}</p>
          )}
        </form>

        <div className="space-y-4 lg:col-span-7">
          <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
            Submitted Requests ({supportTickets.length})
          </h3>
          {supportTickets.map((tkt) => (
            <div key={tkt.id} className="border border-[#E4DFD4] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                  {tkt.id} · {tkt.category}
                </span>
                <span
                  className={`font-semibold ${
                    tkt.status === 'Resolved' ? 'text-[#166534]' : 'text-[#8C6B21]'
                  }`}
                >
                  {tkt.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0B1F3A]">{tkt.subject}</p>
              <p className="mt-1 text-sm text-[#42526B]">{tkt.details}</p>
              <p className="mt-2 font-mono text-[11px] text-[#64748B] tabular-nums">
                Logged {formatDisplayDate(tkt.createdAt)} · Student: {child.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default Overview
  return (
    <div className="space-y-6">
      {/* Child Profile Card */}
      <div className="border border-[#E4DFD4] bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#8C6B21]">Child Academic Profile (Demo)</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]">{child.name}</h2>
            <p className="mt-1 text-sm text-[#526071]">
              {child.className} - {child.section} · Roll No. {child.rollNo} · {child.house}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-left sm:text-right">
            <div>
              <p className="text-xs text-[#64748B]">Attendance</p>
              <p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                {child.attendancePercent}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Fee Pending</p>
              <p className="font-serif text-2xl font-semibold text-[#9A3412] tabular-nums">
                ₹{pendingTotal.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#F0ECE2] pt-4 text-xs sm:grid-cols-4">
          <div><dt className="text-[#64748B]">Admission No.</dt><dd className="font-mono mt-0.5">{child.admissionNo}</dd></div>
          <div><dt className="text-[#64748B]">Class Teacher</dt><dd className="mt-0.5 font-medium">{child.classTeacher}</dd></div>
          <div><dt className="text-[#64748B]">Date of Birth</dt><dd className="font-mono mt-0.5">{formatDisplayDate(child.dob)}</dd></div>
          <div><dt className="text-[#64748B]">Blood Group</dt><dd className="mt-0.5 font-mono">{child.bloodGroup}</dd></div>
        </dl>
      </div>

      {/* Attendance Recent Log + Bus Route */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-[#E4DFD4] bg-white p-6">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Recent Attendance Log</h3>
          <div className="mt-4 divide-y divide-[#F0ECE2]">
            {childAttendance.slice(0, 6).map((a) => (
              <div key={a.id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-mono text-xs text-[#42526B] tabular-nums">
                  {formatDisplayDate(a.date)}
                </span>
                <span className="text-xs font-medium text-[#0B1F3A]">{a.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#E4DFD4] bg-white p-6">
          <div className="flex items-center gap-2">
            <Bus className="h-4 w-4 text-[#8C6B21]" />
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Assigned School Transport</h3>
          </div>
          {childRoute && childBus ? (
            <div className="mt-4 space-y-2 text-sm text-[#334155]">
              <p className="font-semibold text-[#0B1F3A]">
                {childRoute.routeCode} · {childRoute.routeName}
              </p>
              <p className="text-xs text-[#526071]">
                Bus {childBus.busNumber} · Driver: {childBus.driverName} ({childBus.driverPhone})
              </p>
              <p className="text-xs text-[#64748B]">
                First pickup: {childRoute.departureTime} · School return: {childRoute.returnTime}
              </p>
              <p className="pt-2 text-xs text-[#8C6B21]">
                Live GPS tracking integration ready (not active in demo mode).
              </p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#64748B]">No bus route assigned.</p>
          )}
        </div>
      </div>

      {/* Announcements */}
      <div className="border border-[#E4DFD4] bg-white p-6">
        <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Latest School Announcements</h3>
        <div className="mt-3 divide-y divide-[#F0ECE2]">
          {notices
            .filter((n) => n.published)
            .slice(0, 4)
            .map((n) => (
              <div key={n.id} className="py-3">
                <p className="text-xs text-[#8C6B21] tabular-nums">
                  {n.category} · {formatDisplayDate(n.date)}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#0B1F3A]">{n.title}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
