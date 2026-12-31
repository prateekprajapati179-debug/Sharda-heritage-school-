import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  GraduationCap,
  Info,
  Lock,
  Shield,
  Users,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ROLE_PRESETS, useEcosystem } from '../../context/EcosystemContext';
import { UserRole } from '../../types/ecosystem';
import { SchoolCrest } from '../../components/SchoolCrest';

const ROLE_CARDS: {
  role: UserRole;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    role: 'admin',
    title: 'Admin Console',
    desc: 'Website CMS, Admissions, Fees, Transport, Library, Faculty & Settings',
    icon: Shield,
  },
  {
    role: 'principal',
    title: 'Principal & Management',
    desc: 'Executive analytics, attendance overview, fee collection & academic reports',
    icon: BarChart3,
  },
  {
    role: 'teacher',
    title: 'Teacher Portal',
    desc: 'Assigned classes, attendance marking, homework, assignment reviews & marks',
    icon: Users,
  },
  {
    role: 'parent',
    title: 'Parent Portal',
    desc: 'Child profile, attendance, homework, exams, report cards, fees & messages',
    icon: GraduationCap,
  },
  {
    role: 'student',
    title: 'Student Portal',
    desc: 'Personal dashboard, assignments, exam schedule, results & learning resources',
    icon: BookOpen,
  },
];

export const RoleLoginGateway: React.FC = () => {
  const { settings, navigate } = useSchool();
  const { loginAsRole } = useEcosystem();
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [demoIdInput, setDemoIdInput] = useState(ROLE_PRESETS.admin.demoId);
  const [passcode, setPasscode] = useState('demo-access-2026');

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setDemoIdInput(ROLE_PRESETS[role].demoId);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(selectedRole);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] lg:flex-row">
      {/* Left Institutional Panel */}
      <div className="flex flex-col justify-between bg-[#0B1F3A] p-8 text-white lg:w-[40%] lg:p-12">
        <div>
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] hover:text-[#E5C672] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </button>

          <div className="mt-10 flex items-center gap-4">
            <SchoolCrest
              initials={settings.shortInitials}
              logoUrl={settings.logoUrl}
              size="lg"
              inverted
            />
            <div>
              <p className="font-serif text-2xl font-semibold text-white">
                {settings.schoolName}
              </p>
              <p className="text-xs text-[#E5C672]">
                Digital School Management Ecosystem
              </p>
            </div>
          </div>

          <h1 className="mt-10 font-serif text-3xl font-semibold leading-tight text-white">
            Unified role-based portals for your entire school community
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
            Switch seamlessly between Administrator, Principal, Teacher, Parent, and Student workspaces. All changes sync across portals locally in this browser demonstration.
          </p>
        </div>

        <div className="mt-10 border-t border-[#1E3B63] pt-5 text-xs leading-relaxed text-[#94A3B8]">
          Prepared for Firebase Auth / Supabase Auth with server-enforced Role-Based Access Control (RBAC) and Row-Level Security before live deployment.
        </div>
      </div>

      {/* Right Role Selection & Demo Sign-in */}
      <div className="flex flex-1 flex-col justify-center p-6 sm:p-10 lg:p-14">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex items-center gap-2 text-[#8C6B21]">
            <Lock className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.12em]">
              SIMULATED DEMO ACCESS
            </span>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
            Select Portal Role
          </h2>

          <div className="mt-4 flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs leading-relaxed text-[#423310]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
            <span>
              <strong>Not production security:</strong> Local demo login is strictly for client presentation and does not provide real authentication or protected backend authorization.
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              const active = selectedRole === card.role;
              return (
                <button
                  key={card.role}
                  type="button"
                  onClick={() => handleSelectRole(card.role)}
                  className={`flex items-start gap-3.5 border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                      : 'border-[#E4DFD4] bg-white text-[#172233] hover:border-[#C6A048]'
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      active ? 'text-[#E5C672]' : 'text-[#8C6B21]'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold">{card.title}</p>
                    <p
                      className={`mt-0.5 text-xs leading-relaxed ${
                        active ? 'text-[#CBD5E1]' : 'text-[#526071]'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSignIn}
            className="mt-6 border border-[#E4DFD4] bg-white p-6 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">
                  Demo Account ID ({ROLE_PRESETS[selectedRole].role})
                </label>
                <input
                  value={demoIdInput}
                  onChange={(e) => setDemoIdInput(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3.5 py-2 font-mono text-xs text-[#172233]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">
                  Demo Passcode
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] px-3.5 py-2 text-xs text-[#172233]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
              <p className="text-xs text-[#526071]">
                Entering as <strong>{ROLE_PRESETS[selectedRole].displayName}</strong>
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1A3B66] transition-colors whitespace-nowrap"
              >
                <span>Open {ROLE_CARDS.find((c) => c.role === selectedRole)?.title}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
