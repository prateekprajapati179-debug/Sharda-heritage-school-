import React, { useState } from 'react';
import { Bus, Info, MapPin } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';

export const TransportModule: React.FC = () => {
  const { routes, buses, transportEnquiries, addTransportEnquiry } = useEcosystem();
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('Class VIII');
  const [area, setArea] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [saved, setSaved] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !area.trim()) return;
    addTransportEnquiry({
      studentName: studentName.trim(),
      className,
      area: area.trim(),
      parentPhone: parentPhone.trim() || '0000000000',
    });
    setStudentName('');
    setArea('');
    setParentPhone('');
    setSaved('Transport enquiry recorded in demo state.');
    setTimeout(() => setSaved(''), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs leading-relaxed text-[#423310]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
        <span>
          <strong>GPS Tracking Integration Ready:</strong> Bus records include route and driver metadata structured for future live GPS telematics API feeds. No live GPS coordinates are simulated.
        </span>
      </div>

      {/* Routes & Stop Timings */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {routes.map((rt) => {
          const bus = buses.find((b) => b.id === rt.busId);
          return (
            <div key={rt.id} className="border border-[#E4DFD4] bg-white p-6 flex flex-col">
              <div className="flex items-center justify-between text-xs text-[#8C6B21]">
                <span className="font-mono font-semibold">{rt.routeCode}</span>
                <span>{bus?.busNumber}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                {rt.routeName}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#526071] tabular-nums">
                Annual Fee: ₹{rt.annualFee.toLocaleString('en-IN')} (Demo)
              </p>

              <div className="mt-4 flex-1 space-y-2 border-y border-[#F0ECE2] py-4 text-xs">
                {rt.stops.map((st) => (
                  <div key={st.name} className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[#172233]">
                      <MapPin className="h-3.5 w-3.5 text-[#8C6B21] shrink-0" />
                      {st.name}
                    </span>
                    <span className="font-mono text-[#64748B] tabular-nums shrink-0">
                      {st.pickupTime}
                    </span>
                  </div>
                ))}
              </div>

              {bus && (
                <div className="mt-4 text-xs text-[#526071] space-y-0.5">
                  <p className="font-semibold text-[#0B1F3A]">Driver: {bus.driverName}</p>
                  <p className="font-mono tabular-nums">{bus.driverPhone}</p>
                  <p>Attendant: {bus.attendantName}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Transport Fleet Table */}
      <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
        <div className="flex items-center gap-2 border-b border-[#E4DFD4] px-5 py-4">
          <Bus className="h-4 w-4 text-[#8C6B21]" />
          <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
            Fleet & Driver Profiles (Demo)
          </h3>
        </div>
        <table className="w-full min-w-[660px] text-left text-sm">
          <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
            <tr>
              <th className="px-5 py-3">Bus</th>
              <th className="px-4 py-3">Reg. Number</th>
              <th className="px-4 py-3">Capacity</th>
              <th className="px-4 py-3">Driver</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE2]">
            {buses.map((b) => (
              <tr key={b.id}>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-[#0B1F3A]">{b.busNumber}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#526071]">{b.registrationNo}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums">{b.capacity} seats</td>
                <td className="px-4 py-3 text-xs">{b.driverName} · {b.experienceYears} yrs exp</td>
                <td className="px-5 py-3 text-xs font-medium text-[#166534]">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transport Enquiry Form */}
      <form onSubmit={handleSubmit} className="border border-[#E4DFD4] bg-white p-6 space-y-4">
        <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">Transport Route Enquiry (Demo)</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <input required value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student name" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
          <input value={className} onChange={(e) => setClassName(e.target.value)} placeholder="Class" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
          <input required value={area} onChange={(e) => setArea(e.target.value)} placeholder="Pickup locality / landmark" className="border border-[#CBD5E1] px-3 py-2 text-sm" />
          <input value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} placeholder="Parent phone" className="border border-[#CBD5E1] px-3 py-2 text-sm tabular-nums" />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">Submit Enquiry</button>
          {saved && <span className="text-xs text-[#166534]">{saved}</span>}
          {transportEnquiries.length > 0 && (
            <span className="text-xs text-[#526071] tabular-nums">
              {transportEnquiries.length} demo enquiry record(s) logged.
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
