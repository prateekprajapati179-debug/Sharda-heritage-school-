import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, BookOpen, Send, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { useEcosystem } from '../context/EcosystemContext';
import { ACADEMIC_STAGES, FACILITIES_DATA } from '../data/seedData';
import { askSchoolAssistant, checkAssistantStatus } from '../services/integrations';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  'What academic programmes are offered?',
  'What are the school office timings?',
  'How do parents apply for admission?',
  'What facilities are available on campus?',
  'Are there any latest announcements?',
];

export const SchoolAssistantDrawer: React.FC = () => {
  const { settings, notices } = useSchool();
  const { assistantOpen, setAssistantOpen } = useEcosystem();
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!assistantOpen) return;
    let active = true;
    checkAssistantStatus().then((res) => {
      if (active) setConfigured(res.configured);
    });
    return () => {
      active = false;
    };
  }, [assistantOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const schoolContext = useMemo(() => {
    const pubNotices = notices
      .filter((n) => n.published)
      .slice(0, 6)
      .map((n) => `- [${n.category} | ${n.date}] ${n.title}: ${n.summary}`)
      .join('\n');

    const stages = ACADEMIC_STAGES.map(
      (s) => `- ${s.name} (${s.grades}, Ages ${s.ageRange}): ${s.summary}`
    ).join('\n');

    const facilities = FACILITIES_DATA.map((f) => `- ${f.title}: ${f.summary}`).join('\n');

    return [
      `School Name: ${settings.schoolName} (Fictional Demo Institution)`,
      `Tagline: ${settings.tagline}`,
      `Established: ${settings.establishedYear}`,
      `Curriculum Pattern: ${settings.affiliationLabel}`,
      `Admission Session Banner: ${settings.admissionBannerText}`,
      `Office Timings (Demo): ${settings.officeHours}`,
      `Address (Placeholder): ${settings.address}, ${settings.cityStatePin}`,
      `Main Phone (Placeholder): ${settings.phonePrimary}`,
      `Admissions Phone (Placeholder): ${settings.phoneAdmissions}`,
      `General Email (Placeholder): ${settings.emailGeneral}`,
      `Admissions Email (Placeholder): ${settings.emailAdmissions}`,
      '',
      'Academic Programmes:',
      stages,
      '',
      'Campus Facilities:',
      facilities,
      '',
      'Latest Published Announcements (DEMO):',
      pubNotices,
      '',
      'Admissions FAQ Summary:',
      '- No formal written exam for Nursery to Class II (informal parent-child interaction).',
      '- Required documents: Birth Certificate, Transfer Certificate (Class II+), previous marksheet, passport photos, address proof, medical record.',
      '- Demo enquiry and application forms are available on the Admissions page and save locally in this demo browser.',
    ].join('\n');
  }, [settings, notices]);

  const sendQuestion = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const res = await askSchoolAssistant(q, schoolContext);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: res.answer },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the live AI school assistant right now.';
      setMessages((prev) => [...prev, { id: `e-${Date.now()}`, role: 'error', text: msg }]);
    } finally {
      setLoading(false);
    }
  };

  if (!assistantOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1F3A]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="School Information Assistant"
      onClick={() => setAssistantOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#E4DFD4] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1E3B63] bg-[#0B1F3A] px-5 py-4 text-white">
          <div>
            <p className="font-serif text-lg font-medium">School Information Assistant</p>
            <p className="text-xs text-[#E5C672]">
              {configured === null
                ? 'Checking server AI connection…'
                : configured
                ? 'Grounded on public school information'
                : 'Live AI service not configured'}
            </p>
          </div>
          <button
            onClick={() => setAssistantOpen(false)}
            className="p-1 text-[#CBD5E1] hover:text-white"
            aria-label="Close assistant"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Honest connection status banner when unconfigured */}
        {configured === false && (
          <div className="border-b border-[#E4DFD4] bg-[#F5EFE0] px-5 py-3 text-xs leading-relaxed text-[#423310]">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
              <span>
                <strong>Live AI Not Connected:</strong> The server endpoint{' '}
                <code className="font-mono">/api/assistant</code> is ready, but no server-side AI
                service key is active right now. Responses are not simulated.
              </span>
            </div>
          </div>
        )}

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.length === 0 && (
            <div className="space-y-4">
              <div className="border border-[#E4DFD4] bg-[#FAF9F6] p-4 text-sm leading-relaxed text-[#334155]">
                <div className="mb-2 flex items-center gap-2 font-medium text-[#0B1F3A]">
                  <BookOpen className="h-4 w-4 text-[#8C6B21]" />
                  <span>Public Information Only</span>
                </div>
                Ask about admissions, office timings, academic wings, facilities, announcements, or contact placeholders. Private student records are never accessible here.
              </div>
              <div>
                <p className="mb-2 text-xs font-medium text-[#64748B]">Suggested Questions</p>
                <div className="flex flex-col gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendQuestion(q)}
                      disabled={loading || configured === false}
                      className="border border-[#E4DFD4] bg-white px-3.5 py-2.5 text-left text-xs font-medium text-[#0B1F3A] transition-colors hover:border-[#C6A048] hover:bg-[#FAF9F6] disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[90%] px-4 py-3 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'ml-auto bg-[#0B1F3A] text-white'
                  : m.role === 'error'
                  ? 'border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                  : 'border border-[#E4DFD4] bg-[#FAF9F6] text-[#172233] whitespace-pre-line'
              }`}
            >
              {m.text}
            </div>
          ))}

          {loading && (
            <div className="max-w-[80%] border border-[#E4DFD4] bg-[#FAF9F6] px-4 py-3 text-xs text-[#64748B]">
              Consulting verified school information…
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="border-t border-[#E4DFD4] bg-white p-4"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                configured === false
                  ? 'Live AI endpoint unconfigured'
                  : 'Ask about admissions, timings, facilities…'
              }
              disabled={configured === false || loading}
              className="flex-1 border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#172233] disabled:bg-[#F1F5F9] disabled:text-[#64748B]"
            />
            <button
              type="submit"
              disabled={configured === false || loading || !input.trim()}
              className="inline-flex h-[42px] w-[42px] items-center justify-center bg-[#0B1F3A] text-white hover:bg-[#1A3B66] disabled:opacity-40 shrink-0"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
