import React, { useMemo, useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { TEACHER_ATTENDANCE_DEMO } from '../../data/ecosystemSeed';

interface LeaveRequest {
  id: string;
  staffName: string;
  department: string;
  type: 'Casual' | 'Medical' | 'Academic Duty';
  dates: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export const StaffManagementModule: React.FC = () => {
  const { faculty } = useSchool();
  const [leaves, setLeaves] = useState<LeaveRequest[]>([
    {
      id: 'lv-1',
      staffName: 'Mr. Karthik Subramanian',
      department: 'Technology',
      type: 'Casual',
      dates: '30 Dec – 31 Dec 2026',
      status: 'Approved',
    },
    {
      id: 'lv-2',
      staffName: 'Mrs. Aparna Sengupta',
      department: 'Languages',
      type: 'Academic Duty',
      dates: '08 Jan 2027',
      status: 'Pending',
    },
  ]);

  const [staffName, setStaffName] = useState(faculty[0]?.name || '');
  const [type, setType] = useState<LeaveRequest['type']>('Casual');
  const [dates, setDates] = useState('12 Jan – 13 Jan 2027');

  const deptCounts = useMemo(() => {
    const map: Record<string, number> = {};
    faculty.forEach((f) => {
      map[f.department] = (map[f.department] || 0) + 1;
    });
    return Object.entries(map);
  }, [faculty]);

  const handleAddLeave = (e: React.FormEvent) => {
    e.preventDefault();
    const member = faculty.find((f) => f.name === staffName);
    setLeaves((prev) => [
      {
        id: `lv-${Date.now()}`,
        staffName,
        department: member?.department || 'Academic',
        type,
        dates: dates.trim() || 'TBD',
        status: 'Pending',
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-8">
      {/* Department Summary */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {deptCounts.slice(0, 4).map(([dept, count]) => (
          <div key={dept} className="border border-[#E4DFD4] bg-white p-5">
            <p className="text-xs text-[#64748B] truncate">{dept}</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
              {count}
            </p>
            <p className="mt-0.5 text-[11px] text-[#8C6B21]">Demo Staff Records</p>
          </div>
        ))}
      </div>

      {/* Leave Management */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto border border-[#E4DFD4] bg-white lg:col-span-8">
          <div className="border-b border-[#E4DFD4] px-5 py-4">
            <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Staff Leave Requests (Demo)
            </h2>
          </div>
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
              <tr>
                <th className="px-5 py-3">Staff Member</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-5 py-3 text-right">Status / Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2]">
              {leaves.map((lv) => (
                <tr key={lv.id}>
                  <td className="px-5 py-3">
                    <p className="font-medium text-[#0B1F3A]">{lv.staffName}</p>
                    <p className="text-xs text-[#64748B]">{lv.department}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">{lv.type}</td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums">{lv.dates}</td>
                  <td className="px-5 py-3 text-right space-x-2">
                    {lv.status === 'Pending' ? (
                      <>
                        <button
                          onClick={() =>
                            setLeaves((prev) =>
                              prev.map((x) => (x.id === lv.id ? { ...x, status: 'Approved' } : x))
                            )
                          }
                          className="text-xs font-semibold text-[#166534] underline"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            setLeaves((prev) =>
                              prev.map((x) => (x.id === lv.id ? { ...x, status: 'Rejected' } : x))
                            )
                          }
                          className="text-xs font-semibold text-[#991B1B] underline"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-xs font-medium text-[#8C6B21]">{lv.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleAddLeave} className="border border-[#E4DFD4] bg-white p-6 space-y-4 lg:col-span-4 h-fit">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Log Leave Request</h3>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Staff Member</label>
            <select value={staffName} onChange={(e) => setStaffName(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
              {faculty.map((f) => <option key={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Leave Type</label>
            <select value={type} onChange={(e) => setType(e.target.value as LeaveRequest['type'])} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
              <option>Casual</option>
              <option>Medical</option>
              <option>Academic Duty</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">Date Range</label>
            <input value={dates} onChange={(e) => setDates(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm" />
          </div>
          <button type="submit" className="w-full bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white">
            Record Leave Request
          </button>
        </form>
      </div>

      {/* Staff Attendance & Schedules */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="border-b border-[#E4DFD4] px-5 py-4">
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Staff Attendance & Daily Availability (Demo)
          </h3>
        </div>
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Faculty Member</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3 text-right">Monthly Attendance</th>
              <th className="px-5 py-3 text-right">Status Today</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {TEACHER_ATTENDANCE_DEMO.map((t) => (
              <tr key={t.id}>
                <td className="px-5 py-3 font-medium text-[#0B1F3A]">{t.teacherName}</td>
                <td className="px-4 py-3 text-xs text-[#526071]">{t.department}</td>
                <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">
                  {t.presentDays} / {t.totalDays} days
                </td>
                <td className="px-5 py-3 text-right text-xs font-medium text-[#8C6B21]">{t.todayStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
