import React, { useMemo, useState } from 'react';
import {
  Accessibility,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Bus,
  Calendar,
  CheckSquare,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  IdCard,
  Image as ImageIcon,
  IndianRupee,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { useEcosystem } from '../context/EcosystemContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { UserRole } from '../types/ecosystem';
import { SchoolCrest } from '../components/SchoolCrest';
import { RoleLoginGateway } from './portal/RoleLoginGateway';
import { AdminOverview } from './admin/AdminOverview';
import { NoticesManager } from './admin/NoticesManager';
import { EventsManager } from './admin/EventsManager';
import { GalleryManager } from './admin/GalleryManager';
import { FacultyManager } from './admin/FacultyManager';
import { SettingsManager } from './admin/SettingsManager';
import { AdmissionsHubAdmin } from './portal/AdmissionsHubAdmin';
import { FeesModule } from './portal/FeesModule';
import { AttendanceModule } from './portal/AttendanceModule';
import { ExamsResultsModule } from './portal/ExamsResultsModule';
import { TransportModule } from './portal/TransportModule';
import { LibraryModule } from './portal/LibraryModule';
import { NotificationsModule } from './portal/NotificationsModule';
import { IntegrationsArchitectureView } from './portal/IntegrationsArchitectureView';
import { PrincipalDashboardView } from './portal/PrincipalDashboardView';
import { TeacherPortalView } from './portal/TeacherPortalView';
import { ParentPortalView } from './portal/ParentPortalView';
import { StudentPortalView } from './portal/StudentPortalView';
import { AIModulesHub } from './portal/AIModulesHub';
import { AnalyticsCenterModule } from './portal/AnalyticsCenterModule';
import { StaffManagementModule } from './portal/StaffManagementModule';
import { DocumentsModule } from './portal/DocumentsModule';
import { CybersecurityModule } from './portal/CybersecurityModule';

interface NavEntry {
  id: string;
  label: string;
  labelKey?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROLE_MENUS: Record<UserRole, NavEntry[]> = {
  admin: [
    { id: 'overview', label: 'Admin Overview', labelKey: 'portal.admin', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics Center', labelKey: 'portal.analytics', icon: LineChart },
    { id: 'ai-hub', label: 'AI Modules Hub', labelKey: 'portal.ai', icon: Sparkles },
    { id: 'admissions', label: 'Admission CRM', labelKey: 'portal.admissions', icon: GraduationCap },
    { id: 'fees', label: 'Fee Management', labelKey: 'portal.fees', icon: IndianRupee },
    { id: 'attendance', label: 'Smart Attendance', labelKey: 'portal.attendance', icon: CheckSquare },
    { id: 'exams', label: 'Exams & Results', labelKey: 'portal.exams', icon: BarChart3 },
    { id: 'staff', label: 'Staff & Leave', labelKey: 'portal.staff', icon: Briefcase },
    { id: 'documents', label: 'Documents', labelKey: 'portal.documents', icon: FolderOpen },
    { id: 'transport', label: 'Transport', labelKey: 'portal.transport', icon: Bus },
    { id: 'library', label: 'Digital Library', labelKey: 'portal.library', icon: BookOpen },
    { id: 'notices', label: 'Notice Board CMS', icon: FileText },
    { id: 'events', label: 'Events CMS', icon: Calendar },
    { id: 'gallery', label: 'Gallery CMS', icon: ImageIcon },
    { id: 'faculty', label: 'Faculty CMS', icon: Users },
    { id: 'notifications', label: 'Communication', labelKey: 'portal.notifications', icon: Bell },
    { id: 'security', label: 'Cybersecurity', labelKey: 'portal.security', icon: ShieldCheck },
    { id: 'settings', label: 'Website Settings', icon: Settings },
    { id: 'integrations', label: 'Architecture', icon: Server },
  ],
  principal: [
    { id: 'principal-home', label: 'Principal Command', labelKey: 'portal.principal', icon: BarChart3 },
    { id: 'analytics', label: 'Analytics Center', labelKey: 'portal.analytics', icon: LineChart },
    { id: 'ai-hub', label: 'AI Modules Hub', labelKey: 'portal.ai', icon: Sparkles },
    { id: 'admissions', label: 'Admissions Stats', labelKey: 'portal.admissions', icon: GraduationCap },
    { id: 'attendance', label: 'Smart Attendance', labelKey: 'portal.attendance', icon: CheckSquare },
    { id: 'fees', label: 'Fee Collection', labelKey: 'portal.fees', icon: IndianRupee },
    { id: 'exams', label: 'Academic Reports', labelKey: 'portal.exams', icon: FileText },
    { id: 'staff', label: 'Staff & Leave', labelKey: 'portal.staff', icon: Briefcase },
    { id: 'documents', label: 'Documents', labelKey: 'portal.documents', icon: FolderOpen },
    { id: 'transport', label: 'Transport Fleet', labelKey: 'portal.transport', icon: Bus },
    { id: 'library', label: 'Library Overview', labelKey: 'portal.library', icon: BookOpen },
    { id: 'notices', label: 'Notices & Circulars', icon: FileText },
    { id: 'notifications', label: 'Communication', labelKey: 'portal.notifications', icon: Bell },
    { id: 'security', label: 'Cybersecurity', labelKey: 'portal.security', icon: ShieldCheck },
    { id: 'integrations', label: 'Integrations', icon: Server },
  ],
  teacher: [
    { id: 'teacher-home', label: 'Teacher Dashboard', icon: LayoutDashboard },
    { id: 'attendance', label: 'Smart Attendance', labelKey: 'portal.attendance', icon: CheckSquare },
    { id: 'teacher-hw', label: 'Homework & Review', icon: FileText },
    { id: 'teacher-planning', label: 'Lesson Plans & Schedule', icon: Calendar },
    { id: 'exams', label: 'Marks Entry', labelKey: 'portal.exams', icon: BarChart3 },
    { id: 'ai-hub', label: 'AI Modules Hub', labelKey: 'portal.ai', icon: Sparkles },
    { id: 'documents', label: 'Documents', labelKey: 'portal.documents', icon: FolderOpen },
    { id: 'teacher-msg', label: 'Parent Messages', icon: MessageSquare },
    { id: 'library', label: 'Digital Library', labelKey: 'portal.library', icon: BookOpen },
    { id: 'notifications', label: 'Communication', labelKey: 'portal.notifications', icon: Bell },
  ],
  parent: [
    { id: 'parent-home', label: 'Child Profile & Overview', icon: LayoutDashboard },
    { id: 'parent-academics', label: 'Results & Homework', icon: BarChart3 },
    { id: 'parent-fees', label: 'Fees & Receipts', labelKey: 'portal.fees', icon: IndianRupee },
    { id: 'parent-messages', label: 'Teacher Messages', icon: MessageSquare },
    { id: 'parent-support', label: 'Feedback & Support', icon: HelpCircle },
    { id: 'documents', label: 'Documents', labelKey: 'portal.documents', icon: FolderOpen },
    { id: 'transport', label: 'Bus Routes', labelKey: 'portal.transport', icon: Bus },
    { id: 'notifications', label: 'Communication', labelKey: 'portal.notifications', icon: Bell },
  ],
  student: [
    { id: 'student-home', label: 'Student Dashboard', icon: LayoutDashboard },
    { id: 'student-id', label: 'Digital ID Card', icon: IdCard },
    { id: 'student-hw', label: 'Homework & Submit', icon: FileText },
    { id: 'student-resources', label: 'Learning Resources', icon: BookOpen },
    { id: 'exams', label: 'Results & Timetable', labelKey: 'portal.exams', icon: BarChart3 },
    { id: 'documents', label: 'Documents', labelKey: 'portal.documents', icon: FolderOpen },
    { id: 'library', label: 'Library Catalogue', labelKey: 'portal.library', icon: BookOpen },
    { id: 'notifications', label: 'Communication', labelKey: 'portal.notifications', icon: Bell },
  ],
};

export const AdminDashboardPage: React.FC = () => {
  const { settings, navigate } = useSchool();
  const { session, logoutRole, notifications, setAssistantOpen } = useEcosystem();
  const { setA11yOpen, t } = useAccessibility();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menu = useMemo(
    () => (session ? ROLE_MENUS[session.role] : []),
    [session]
  );

  const [activeTab, setActiveTab] = useState('overview');

  if (!session) {
    return <RoleLoginGateway />;
  }

  const resolvedTab = menu.some((m) => m.id === activeTab) ? activeTab : menu[0].id;
  const activeMeta = menu.find((m) => m.id === resolvedTab) || menu[0];
  const unreadNotifs = notifications.filter(
    (n) => !n.read && n.targetRoles.includes(session.role)
  ).length;

  const selectTab = (id: string) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0B1F3A]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0B1F3A] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#1E3B63] px-5 py-5">
          <button onClick={() => navigate('home')} className="flex items-center gap-3 text-left min-w-0">
            <SchoolCrest initials={settings.shortInitials} logoUrl={settings.logoUrl} size="sm" inverted />
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-semibold text-white">
                {settings.schoolName}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-[#E5C672]">
                {session.role} portal (demo)
              </p>
            </div>
          </button>
          <button onClick={() => setSidebarOpen(false)} className="p-1 text-[#CBD5E1] lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-0.5 px-3 py-4" aria-label="Portal navigation">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = resolvedTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#1A3B66] text-[#E5C672]'
                    : 'text-[#CBD5E1] hover:bg-[#132F54] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {item.labelKey ? t(item.labelKey, item.label) : item.label}
                  </span>
                </span>
                {item.id === 'notifications' && unreadNotifs > 0 && (
                  <span className="font-mono text-[11px] text-[#E5C672] tabular-nums">
                    {unreadNotifs}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#1E3B63] p-4 space-y-2">
          <div className="px-3 pb-2 border-b border-[#1E3B63]/70">
            <p className="truncate text-xs font-medium text-white">{session.displayName}</p>
            <p className="truncate text-[11px] text-[#94A3B8]">{session.demoId}</p>
          </div>
          <button
            onClick={() => setA11yOpen(true)}
            className="flex w-full items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#132F54] hover:text-white"
          >
            <Accessibility className="h-3.5 w-3.5 text-[#E5C672]" />
            <span>{t('util.a11y', 'Accessibility')}</span>
          </button>
          <button
            onClick={() => setAssistantOpen(true)}
            className="flex w-full items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#132F54] hover:text-white"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#E5C672]" />
            <span>{t('util.assistant', 'School Assistant')}</span>
          </button>
          <button
            onClick={() => navigate('home')}
            className="flex w-full items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#132F54] hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Public Website</span>
          </button>
          <button
            onClick={logoutRole}
            className="flex w-full items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-[#E5C672] hover:bg-[#132F54] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Switch Role / Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E4DFD4] bg-white px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center border border-[#E4DFD4] text-[#0B1F3A] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-[11px] text-[#64748B]">
                {session.role.charAt(0).toUpperCase() + session.role.slice(1)} Portal /{' '}
                {activeMeta.labelKey ? t(activeMeta.labelKey, activeMeta.label) : activeMeta.label}
              </p>
              <h1 className="truncate font-serif text-xl font-semibold text-[#0B1F3A]">
                {activeMeta.labelKey ? t(activeMeta.labelKey, activeMeta.label) : activeMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden text-xs text-[#8C6B21] md:inline whitespace-nowrap">
              Demo Mode · Fictional Data
            </span>
            <button
              onClick={logoutRole}
              className="border border-[#0B1F3A] px-3.5 py-1.5 text-xs font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors whitespace-nowrap"
            >
              Switch Role
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <div className="mx-auto max-w-6xl animate-page-in">
            {resolvedTab === 'overview' && (
              <AdminOverview onOpenTab={(t) => selectTab(t)} />
            )}
            {resolvedTab === 'principal-home' && <PrincipalDashboardView />}
            {resolvedTab === 'analytics' && <AnalyticsCenterModule />}
            {resolvedTab === 'ai-hub' && <AIModulesHub />}
            {resolvedTab === 'admissions' && <AdmissionsHubAdmin />}
            {resolvedTab === 'fees' && (
              <FeesModule readOnly={session.role === 'principal'} />
            )}
            {resolvedTab === 'attendance' && (
              <AttendanceModule
                canEdit={session.role === 'admin' || session.role === 'teacher'}
              />
            )}
            {resolvedTab === 'exams' && (
              <ExamsResultsModule
                canEdit={session.role === 'admin' || session.role === 'teacher'}
              />
            )}
            {resolvedTab === 'staff' && <StaffManagementModule />}
            {resolvedTab === 'documents' && <DocumentsModule role={session.role} />}
            {resolvedTab === 'transport' && <TransportModule />}
            {resolvedTab === 'library' && (
              <LibraryModule canManage={session.role === 'admin'} />
            )}
            {resolvedTab === 'notices' && <NoticesManager />}
            {resolvedTab === 'events' && <EventsManager />}
            {resolvedTab === 'gallery' && <GalleryManager />}
            {resolvedTab === 'faculty' && <FacultyManager />}
            {resolvedTab === 'settings' && <SettingsManager />}
            {resolvedTab === 'notifications' && (
              <NotificationsModule
                role={session.role}
                canBroadcast={session.role === 'admin' || session.role === 'principal'}
              />
            )}
            {resolvedTab === 'security' && <CybersecurityModule />}
            {resolvedTab === 'integrations' && <IntegrationsArchitectureView />}

            {resolvedTab === 'teacher-home' && <TeacherPortalView section="overview" />}
            {resolvedTab === 'teacher-hw' && <TeacherPortalView section="homework" />}
            {resolvedTab === 'teacher-planning' && <TeacherPortalView section="planning" />}
            {resolvedTab === 'teacher-msg' && <TeacherPortalView section="messages" />}

            {resolvedTab === 'parent-home' && <ParentPortalView section="overview" />}
            {resolvedTab === 'parent-academics' && <ParentPortalView section="academics" />}
            {resolvedTab === 'parent-fees' && <ParentPortalView section="fees" />}
            {resolvedTab === 'parent-messages' && <ParentPortalView section="messages" />}
            {resolvedTab === 'parent-support' && <ParentPortalView section="support" />}

            {resolvedTab === 'student-home' && <StudentPortalView section="overview" />}
            {resolvedTab === 'student-id' && <StudentPortalView section="id-card" />}
            {resolvedTab === 'student-hw' && <StudentPortalView section="homework" />}
            {resolvedTab === 'student-resources' && <StudentPortalView section="resources" />}
          </div>
        </main>
      </div>
    </div>
  );
};
