import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Info, Lock } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { SchoolCrest } from '../../components/SchoolCrest';

export const AdminLoginScreen: React.FC = () => {
  const { settings, loginAdminDemo, navigate } = useSchool();
  const [email, setEmail] = useState('admin@school-demo.example');
  const [password, setPassword] = useState('demo-school-2026');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter demo credentials or click Enter Demo Dashboard.');
      return;
    }
    setError('');
    loginAdminDemo();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] lg:flex-row">
      {/* Left Institutional Panel */}
      <div className="flex flex-col justify-between bg-[#0B1F3A] p-8 text-white lg:w-[44%] lg:p-14">
        <div>
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] hover:text-[#E5C672] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </button>

          <div className="mt-12 flex items-center gap-4">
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
                Administrative Management Portal (Demo)
              </p>
            </div>
          </div>

          <h1 className="mt-10 max-w-md font-serif text-3xl font-semibold leading-tight text-white lg:text-4xl">
            Manage enquiries, circulars, events, and website branding in one workspace.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
            Designed as an intuitive demonstration console for principals, trustees, and school office staff. Every change updates the public website instantly inside your browser.
          </p>
        </div>

        <div className="mt-12 border-t border-[#1E3B63] pt-6 text-xs text-[#94A3B8]">
          Architecture ready for Firebase Auth & Firestore or Supabase integration before official launch.
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md border border-[#E4DFD4] bg-white p-8 shadow-sm sm:p-10">
          <div className="flex items-center gap-2 text-[#8C6B21]">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.12em]">
              DEMO AUTHENTICATION
            </span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
            Sign in to Admin Dashboard
          </h2>

          <div className="mt-4 flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs leading-relaxed text-[#423310]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" aria-hidden="true" />
            <span>
              <strong>Simulated Demo Login:</strong> Real authentication and backend security are <em>not</em> enabled in this preview. Any non-empty credentials will enter the local demo dashboard.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#0B1F3A]">
                Demo Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#0B1F3A]">
                Demo Passcode
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-pass"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-[#CBD5E1] bg-white px-4 py-2.5 pr-11 text-sm text-[#172233]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F3A]"
                  aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs text-[#B91C1C]">{error}</p>}

            <button
              type="submit"
              className="w-full min-h-[44px] bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1A3B66]"
            >
              Enter Demo Dashboard
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#64748B]">
            Pre-filled with fictional demo values for quick client walkthrough.
          </p>
        </div>
      </div>
    </div>
  );
};
