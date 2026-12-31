import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearSchoolState,
  generateId,
  loadSchoolState,
  PersistedSchoolState,
  saveSchoolState,
} from '../services/schoolRepository';
import {
  AdmissionEnquiry,
  ContactEnquiry,
  EnquiryStatus,
  EventItem,
  FacultyMember,
  GalleryItem,
  NoticeItem,
  RouteId,
  SchoolSettings,
} from '../types/school';

interface SchoolContextValue {
  route: RouteId;
  navigate: (route: RouteId) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  whatsappOpen: boolean;
  setWhatsappOpen: (open: boolean) => void;

  settings: SchoolSettings;
  enquiries: AdmissionEnquiry[];
  contactMessages: ContactEnquiry[];
  notices: NoticeItem[];
  events: EventItem[];
  faculty: FacultyMember[];
  gallery: GalleryItem[];

  isAdminAuthenticated: boolean;
  loginAdminDemo: () => void;
  logoutAdminDemo: () => void;

  updateSettings: (patch: Partial<SchoolSettings>) => void;
  submitAdmissionEnquiry: (
    data: Omit<AdmissionEnquiry, 'id' | 'referenceNo' | 'submittedAt' | 'status'>
  ) => AdmissionEnquiry;
  updateEnquiryStatus: (id: string, status: EnquiryStatus, notes?: string) => void;
  deleteEnquiry: (id: string) => void;

  submitContactMessage: (data: Omit<ContactEnquiry, 'id' | 'submittedAt'>) => ContactEnquiry;

  addNotice: (notice: Omit<NoticeItem, 'id'>) => void;
  updateNotice: (id: string, patch: Partial<NoticeItem>) => void;
  deleteNotice: (id: string) => void;

  addEvent: (event: Omit<EventItem, 'id'>) => void;
  updateEvent: (id: string, patch: Partial<EventItem>) => void;
  deleteEvent: (id: string) => void;

  addFaculty: (member: Omit<FacultyMember, 'id'>) => void;
  updateFaculty: (id: string, patch: Partial<FacultyMember>) => void;
  deleteFaculty: (id: string) => void;

  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;

  resetDemoData: () => void;
}

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'academics',
  'admissions',
  'facilities',
  'faculty',
  'notices',
  'gallery',
  'contact',
  'admin',
];

function getInitialRouteFromHash(): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedSchoolState>(() => loadSchoolState());
  const [route, setRoute] = useState<RouteId>(() => getInitialRouteFromHash());
  const [searchOpen, setSearchOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    saveSchoolState(state);
  }, [state]);

  useEffect(() => {
    document.title =
      route === 'admin'
        ? `Admin Dashboard — ${state.settings.schoolName}`
        : `${state.settings.schoolName} — ${route.charAt(0).toUpperCase() + route.slice(1)}`;
  }, [route, state.settings.schoolName]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getInitialRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((nextRoute: RouteId) => {
    setRoute(nextRoute);
    window.location.hash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateSettings = useCallback((patch: Partial<SchoolSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const submitAdmissionEnquiry = useCallback(
    (data: Omit<AdmissionEnquiry, 'id' | 'referenceNo' | 'submittedAt' | 'status'>) => {
      const serial = Math.floor(1050 + Math.random() * 8900);
      const record: AdmissionEnquiry = {
        ...data,
        id: generateId('enq'),
        referenceNo: `${state.settings.shortInitials || 'SCH'}-2026-${serial}`,
        submittedAt: new Date().toISOString().slice(0, 10),
        status: 'New',
        notes: '',
      };
      setState((prev) => ({
        ...prev,
        enquiries: [record, ...prev.enquiries],
      }));
      return record;
    },
    [state.settings.shortInitials]
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryStatus, notes?: string) => {
      setState((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) =>
          e.id === id ? { ...e, status, ...(notes !== undefined ? { notes } : {}) } : e
        ),
      }));
    },
    []
  );

  const deleteEnquiry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
  }, []);

  const submitContactMessage = useCallback(
    (data: Omit<ContactEnquiry, 'id' | 'submittedAt'>) => {
      const record: ContactEnquiry = {
        ...data,
        id: generateId('msg'),
        submittedAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({
        ...prev,
        contactMessages: [record, ...prev.contactMessages],
      }));
      return record;
    },
    []
  );

  const addNotice = useCallback((notice: Omit<NoticeItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      notices: [{ ...notice, id: generateId('not') }, ...prev.notices],
    }));
  }, []);

  const updateNotice = useCallback((id: string, patch: Partial<NoticeItem>) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  }, []);

  const deleteNotice = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
  }, []);

  const addEvent = useCallback((event: Omit<EventItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      events: [{ ...event, id: generateId('evt') }, ...prev.events],
    }));
  }, []);

  const updateEvent = useCallback((id: string, patch: Partial<EventItem>) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((ev) => (ev.id === id ? { ...ev, ...patch } : ev)),
    }));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((ev) => ev.id !== id),
    }));
  }, []);

  const addFaculty = useCallback((member: Omit<FacultyMember, 'id'>) => {
    setState((prev) => ({
      ...prev,
      faculty: [...prev.faculty, { ...member, id: generateId('fac') }],
    }));
  }, []);

  const updateFaculty = useCallback((id: string, patch: Partial<FacultyMember>) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  }, []);

  const deleteFaculty = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.filter((f) => f.id !== id),
    }));
  }, []);

  const addGalleryItem = useCallback((item: Omit<GalleryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      gallery: [{ ...item, id: generateId('gal') }, ...prev.gallery],
    }));
  }, []);

  const deleteGalleryItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(clearSchoolState());
  }, []);

  return (
    <SchoolContext.Provider
      value={{
        route,
        navigate,
        searchOpen,
        setSearchOpen,
        whatsappOpen,
        setWhatsappOpen,
        settings: state.settings,
        enquiries: state.enquiries,
        contactMessages: state.contactMessages,
        notices: state.notices,
        events: state.events,
        faculty: state.faculty,
        gallery: state.gallery,
        isAdminAuthenticated,
        loginAdminDemo: () => setIsAdminAuthenticated(true),
        logoutAdminDemo: () => setIsAdminAuthenticated(false),
        updateSettings,
        submitAdmissionEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        submitContactMessage,
        addNotice,
        updateNotice,
        deleteNotice,
        addEvent,
        updateEvent,
        deleteEvent,
        addFaculty,
        updateFaculty,
        deleteFaculty,
        addGalleryItem,
        deleteGalleryItem,
        resetDemoData,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchool must be used within SchoolProvider');
  return ctx;
}
