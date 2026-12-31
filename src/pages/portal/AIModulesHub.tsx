import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckSquare, MessageSquare, ShieldAlert } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { useEcosystem } from '../../context/EcosystemContext';
import { AiToolType, callAiTool, checkAssistantStatus } from '../../services/integrations';

export const AIModulesHub: React.FC = () => {
  const { settings, enquiries, notices, events, faculty } = useSchool();
  const { students, invoices, results, setAssistantOpen } = useEcosystem();

  const [configured, setConfigured] = useState<boolean | null>(null);
  const [tool, setTool] = useState<AiToolType>('timetable');
  const [promptInput, setPromptInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [reviewed, setReviewed] = useState(false);

  useEffect(() => {
    checkAssistantStatus().then((res) => setConfigured(res.configured));
  }, []);

  const aggregateStatsText = useMemo(() => {
    const billed = invoices.reduce((s, i) => s + i.amount, 0);
    const collected = invoices.reduce((s, i) => s + i.paidAmount, 0);
    const avgAtt = students.length
      ? (students.reduce((s, st) => s + st.attendancePercent, 0) / students.length).toFixed(1)
      : '0';
    const subjectAgg: Record<string, { sum: number; n: number }> = {};
    results.forEach((r) =>
      r.subjects.forEach((s) => {
        if (!subjectAgg[s.subject]) subjectAgg[s.subject] = { sum: 0, n: 0 };
        subjectAgg[s.subject].sum += (s.marksObtained / s.maxMarks) * 100;
        subjectAgg[s.subject].n += 1;
      })
    );
    const subjectLines = Object.entries(subjectAgg)
      .map(([sub, v]) => `${sub}: ${(v.sum / v.n).toFixed(1)}%`)
      .join(', ');

    return `School: ${settings.schoolName} (Demo). Demo students enrolled: ${settings.demoStats.students}. Sample faculty records: ${faculty.length}. Avg sample attendance: ${avgAtt}%. Admission enquiries: ${enquiries.length}. Published notices: ${notices.filter((n) => n.published).length}. Published events: ${events.filter((e) => e.published).length}. Fee billed (demo): ₹${billed}, collected: ₹${collected}. Aggregate subject averages (no student names): ${subjectLines}.`;
  }, [settings, enquiries, notices, events, faculty, students, invoices, results]);

  const presets: Record<AiToolType, { label: string; desc: string; sample: string }> = {
    timetable: {
      label: 'Timetable Suggestion',
      desc: 'Generate a balanced draft period plan for Vice Principal review.',
      sample:
        'Class VIII-A, Monday to Friday, 7 periods/day (45 min each). Subjects: English (5), Mathematics (6), Science (6), Social Science (5), Hindi/Sanskrit (5), Computer Science (3), Art/Music (2), Physical Education (3). Include lunch break after Period 4.',
    },
    worksheet: {
      label: 'Worksheet Generator',
      desc: 'Draft practice worksheets with conceptual, short-answer, and application questions.',
      sample:
        'Class VIII Mathematics — Topic: Algebraic Identities (a+b)^2, (a-b)^2, (a^2-b^2). Moderate difficulty, 8 questions total, with brief answer key at the end.',
    },
    insights: {
      label: 'Academic Insights',
      desc: 'Review anonymized class-level trends without exposing individual student identities.',
      sample: aggregateStatsText,
    },
    'admin-summary': {
      label: 'Executive Summary',
      desc: 'Compose a concise Principal briefing strictly from current demo operational metrics.',
      sample: aggregateStatsText,
    },
    translate: {
      label: 'Hindi / English Draft',
      desc: 'Translate school circulars or parent communications for staff verification.',
      sample:
        'Translate into polite formal Hindi (Devanagari): Dear Parents, the Parent-Teacher Academic Review Meeting for Term II will be held this Saturday from 09:00 AM to 12:30 PM. Kindly follow your assigned roll-number time slot.',
    },
  };

  useEffect(() => {
    setPromptInput(presets[tool].sample);
    setOutput('');
    setErrorMsg('');
    setReviewed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool]);

  const handleRun = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim() || loading) return;
    setLoading(true);
    setErrorMsg('');
    setOutput('');
    setReviewed(false);
    try {
      const res = await callAiTool(tool, promptInput);
      setOutput(res.output);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the live AI service. Please verify server configuration.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Governance Banner */}
      <div className="flex flex-col gap-4 border border-[#E4DFD4] bg-white p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-[#8C6B21]">
            <ShieldAlert className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.12em]">
              HUMAN-IN-THE-LOOP AI GOVERNANCE
            </span>
          </div>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B1F3A]">
            AI Productivity & School Information Suite
          </h2>
          <p className="mt-1.5 text-sm text-[#526071]">
            All generated drafts require authorized staff verification before publishing. No automated decisions are made about students, and private student records are excluded from prompts.
          </p>
        </div>

        <button
          onClick={() => setAssistantOpen(true)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66] whitespace-nowrap shrink-0"
        >
          <MessageSquare className="h-4 w-4 text-[#E5C672]" />
          <span>Open Public FAQ Assistant</span>
        </button>
      </div>

      {/* Honest Server Connection Status */}
      {configured === false && (
        <div className="flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-4 text-xs leading-relaxed text-[#423310]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
          <span>
            <strong>Live AI Not Connected:</strong> The server endpoint{' '}
            <code className="font-mono">/api/ai/tool</code> is ready, but no{' '}
            <code className="font-mono">GEMINI_API_KEY</code> is configured in this environment. No simulated AI text will be fabricated.
          </span>
        </div>
      )}

      {/* Tool Tabs */}
      <div className="flex flex-wrap gap-1 border border-[#E4DFD4] bg-white p-1">
        {(Object.keys(presets) as AiToolType[]).map((key) => (
          <button
            key={key}
            onClick={() => setTool(key)}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              tool === key
                ? 'bg-[#0B1F3A] text-white'
                : 'text-[#42526B] hover:bg-[#FAF9F6]'
            }`}
          >
            {presets[key].label}
          </button>
        ))}
      </div>

      {/* Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleRun}
          className="border border-[#E4DFD4] bg-white p-6 space-y-4 lg:col-span-5"
        >
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              {presets[tool].label}
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">{presets[tool].desc}</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0B1F3A]">
              Prompt Details (Anonymized / Public Context Only)
            </label>
            <textarea
              rows={8}
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              className="mt-1.5 w-full border border-[#CBD5E1] p-3 text-sm leading-relaxed text-[#172233]"
            />
          </div>

          <button
            type="submit"
            disabled={loading || configured === false || !promptInput.trim()}
            className="w-full min-h-[42px] bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66] disabled:opacity-45"
          >
            {loading
              ? 'Generating draft via server API…'
              : configured === false
              ? 'Requires Server AI Key'
              : 'Generate Reviewable Draft'}
          </button>
        </form>

        <div className="border border-[#E4DFD4] bg-white p-6 flex flex-col lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE2] pb-3">
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Draft Output (Staff Review Required)
            </h3>
            {output && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172233]">
                <input
                  type="checkbox"
                  checked={reviewed}
                  onChange={(e) => setReviewed(e.target.checked)}
                />
                <CheckSquare className="h-3.5 w-3.5 text-[#8C6B21]" />
                <span>{reviewed ? 'Marked Reviewed by Staff' : 'Mark Reviewed'}</span>
              </label>
            )}
          </div>

          <div className="mt-4 flex-1">
            {errorMsg ? (
              <div className="border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]">
                {errorMsg}
              </div>
            ) : output ? (
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#172233]">
                {output}
              </pre>
            ) : (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center border border-dashed border-[#E4DFD4] bg-[#FAF9F6] px-6 text-center">
                <p className="font-serif text-lg text-[#0B1F3A]">No draft generated yet</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#64748B]">
                  {configured === false
                    ? 'Attach GEMINI_API_KEY in server environment secrets to activate live grounded drafts. All outputs remain drafts until approved by authorized staff.'
                    : 'Review the anonymized prompt on the left and click Generate Reviewable Draft.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
