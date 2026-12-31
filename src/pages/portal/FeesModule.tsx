import React, { useMemo, useState } from 'react';
import { CreditCard, Info, Printer, X } from 'lucide-react';
import { useEcosystem } from '../../context/EcosystemContext';
import { useSchool } from '../../context/SchoolContext';
import { FEE_STRUCTURE_DEMO } from '../../data/ecosystemSeed';
import { formatDisplayDate } from '../../services/schoolRepository';
import { FeeInvoice } from '../../types/ecosystem';

export const FeesModule: React.FC<{ readOnly?: boolean }> = ({ readOnly = false }) => {
  const { settings } = useSchool();
  const { invoices, recordFeePayment } = useEcosystem();
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending' | 'Partial'>('All');
  const [activeReceipt, setActiveReceipt] = useState<FeeInvoice | null>(null);
  const [payingInvoice, setPayingInvoice] = useState<FeeInvoice | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMode, setPayMode] = useState('UPI (Demo Record)');

  const filtered = useMemo(
    () => (statusFilter === 'All' ? invoices : invoices.filter((i) => i.status === statusFilter)),
    [invoices, statusFilter]
  );

  const totals = useMemo(() => {
    const billed = invoices.reduce((s, i) => s + i.amount, 0);
    const collected = invoices.reduce((s, i) => s + i.paidAmount, 0);
    return { billed, collected, pending: billed - collected };
  }, [invoices]);

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payingInvoice) return;
    const amt = Number(payAmount);
    if (amt <= 0) return;
    recordFeePayment(payingInvoice.id, amt, payMode);
    setPayingInvoice(null);
    setPayAmount('');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs leading-relaxed text-[#423310]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
        <span>
          <strong>Payment Gateway Readiness:</strong> All fee figures and receipts are fictional demo records. Connect Razorpay / PayU / Cashfree with verified server webhooks before enabling real payments.
        </span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-[#E4DFD4] bg-white p-5">
          <p className="text-xs text-[#64748B]">Total Billed (Demo)</p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
            ₹{totals.billed.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="border border-[#E4DFD4] bg-white p-5">
          <p className="text-xs text-[#64748B]">Total Collected (Demo)</p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#166534] tabular-nums">
            ₹{totals.collected.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="border border-[#E4DFD4] bg-white p-5">
          <p className="text-xs text-[#64748B]">Pending Dues (Demo)</p>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#9A3412] tabular-nums">
            ₹{totals.pending.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Student Invoices */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
            Student Fee Records & Payment History
          </h2>
          <div className="flex gap-1 border border-[#E4DFD4] bg-white p-1">
            {(['All', 'Paid', 'Partial', 'Pending'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === s ? 'bg-[#0B1F3A] text-white' : 'text-[#42526B] hover:bg-[#FAF9F6]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#E4DFD4] bg-[#FAF9F6] text-xs font-semibold text-[#526071]">
              <tr>
                <th className="px-5 py-3">Receipt / Ref</th>
                <th className="px-4 py-3">Student & Class</th>
                <th className="px-4 py-3">Term</th>
                <th className="px-4 py-3 text-right">Billed</th>
                <th className="px-4 py-3 text-right">Paid</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2]">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-mono text-xs tabular-nums">{inv.receiptNo}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#0B1F3A]">{inv.studentName}</p>
                    <p className="text-xs text-[#64748B]">{inv.className}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#42526B]">{inv.term}</td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums">₹{inv.amount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-right font-mono text-xs tabular-nums text-[#166534]">₹{inv.paidAmount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-[#8C6B21]">{inv.status}</td>
                  <td className="px-5 py-3 text-right space-x-3 whitespace-nowrap">
                    {!readOnly && inv.status !== 'Paid' && (
                      <button
                        onClick={() => {
                          setPayingInvoice(inv);
                          setPayAmount(String(inv.amount - inv.paidAmount));
                        }}
                        className="text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21]"
                      >
                        Record Payment
                      </button>
                    )}
                    <button
                      onClick={() => setActiveReceipt(inv)}
                      className="text-xs text-[#526071] underline underline-offset-2 hover:text-[#0B1F3A]"
                    >
                      Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Class-Wise Fee Structure */}
      <div className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-[#0B1F3A]">
          Class-Wise Fee Structure (Illustrative Demo Figures)
        </h2>
        <div className="overflow-x-auto border border-[#E4DFD4] bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#E4DFD4] bg-[#0B1F3A] text-xs font-medium text-[#E5C672]">
              <tr>
                <th className="px-5 py-3">Class Group</th>
                <th className="px-4 py-3 text-right">Tuition / Quarter</th>
                <th className="px-4 py-3 text-right">Annual Charges</th>
                <th className="px-4 py-3 text-right">Lab & Library</th>
                <th className="px-5 py-3 text-right">Transport (Opt. / Qtr)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE2] font-mono text-xs tabular-nums">
              {FEE_STRUCTURE_DEMO.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF9F6]">
                  <td className="px-5 py-3 font-sans text-sm font-medium text-[#0B1F3A]">{row.classGroup}</td>
                  <td className="px-4 py-3 text-right">₹{row.tuitionQuarterly.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-right">₹{row.annualCharges.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-right">₹{row.labLibraryFee.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3 text-right">₹{row.transportOptional.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {payingInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4" role="dialog" aria-modal="true">
          <form onSubmit={handleRecordPayment} className="w-full max-w-md border border-[#E4DFD4] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#E5C672]" />
                <h3 className="font-serif text-lg">Record Demo Payment</h3>
              </div>
              <button type="button" onClick={() => setPayingInvoice(null)}><X className="h-5 w-5 text-[#CBD5E1]" /></button>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm text-[#334155]">
                {payingInvoice.studentName} · <strong>{payingInvoice.term}</strong>
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Amount (₹)</label>
                <input
                  type="number"
                  min={1}
                  max={payingInvoice.amount - payingInvoice.paidAmount}
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 font-mono text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Payment Mode (Demo)</label>
                <select value={payMode} onChange={(e) => setPayMode(e.target.value)} className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm">
                  <option>UPI (Demo Record)</option>
                  <option>Net Banking (Demo Record)</option>
                  <option>Card (Demo Record)</option>
                  <option>Cheque / Bank Office (Demo Record)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPayingInvoice(null)} className="border border-[#CBD5E1] px-4 py-2 text-xs font-medium">Cancel</button>
                <button type="submit" className="bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white">Mark Demo Payment</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Printable Receipt Modal */}
      {activeReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/50 p-4" role="dialog" aria-modal="true" onClick={() => setActiveReceipt(null)}>
          <div className="w-full max-w-lg border border-[#0B1F3A] bg-white p-7 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-[#E4DFD4] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A]">{settings.schoolName}</h3>
                <p className="text-xs text-[#8C6B21]">DEMO FEE RECEIPT — Not valid for tax or accounting</p>
              </div>
              <button onClick={() => setActiveReceipt(null)}><X className="h-5 w-5 text-[#64748B]" /></button>
            </div>
            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-[#64748B]">Receipt No.</dt><dd className="font-mono font-medium">{activeReceipt.receiptNo}</dd></div>
              <div className="flex justify-between"><dt className="text-[#64748B]">Student Name</dt><dd className="font-medium text-[#0B1F3A]">{activeReceipt.studentName}</dd></div>
              <div className="flex justify-between"><dt className="text-[#64748B]">Class</dt><dd>{activeReceipt.className}</dd></div>
              <div className="flex justify-between"><dt className="text-[#64748B]">Term</dt><dd>{activeReceipt.term}</dd></div>
              <div className="flex justify-between"><dt className="text-[#64748B]">Total Billed</dt><dd className="font-mono tabular-nums">₹{activeReceipt.amount.toLocaleString('en-IN')}</dd></div>
              <div className="flex justify-between border-t border-[#E4DFD4] pt-2.5 font-semibold"><dt>Amount Paid</dt><dd className="font-mono text-[#166534] tabular-nums">₹{activeReceipt.paidAmount.toLocaleString('en-IN')}</dd></div>
              <div className="flex justify-between text-xs text-[#64748B]"><dt>Due Date</dt><dd className="font-mono">{formatDisplayDate(activeReceipt.dueDate)}</dd></div>
            </dl>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white">
                <Printer className="h-3.5 w-3.5" />
                <span>Print Receipt</span>
              </button>
              <button onClick={() => setActiveReceipt(null)} className="border border-[#CBD5E1] px-4 py-2 text-xs">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
