import {
  DEFAULT_SETTINGS,
  INITIAL_ENQUIRIES,
  INITIAL_EVENTS,
  INITIAL_FACULTY,
  INITIAL_GALLERY,
  INITIAL_NOTICES,
} from '../data/seedData';
import {
  AdmissionEnquiry,
  ContactEnquiry,
  EventItem,
  FacultyMember,
  GalleryItem,
  NoticeItem,
  SchoolSettings,
} from '../types/school';

const STORAGE_KEY = 'sharda_heritage_demo_state_v1';

export interface PersistedSchoolState {
  settings: SchoolSettings;
  enquiries: AdmissionEnquiry[];
  contactMessages: ContactEnquiry[];
  notices: NoticeItem[];
  events: EventItem[];
  faculty: FacultyMember[];
  gallery: GalleryItem[];
}

/**
 * Repository Adapter (Demo localStorage Mode).
 * --------------------------------------------------------------------------
 * This layer isolates all state reads/writes so the school can seamlessly
 * swap localStorage for Firebase Firestore or Supabase tables later without
 * modifying page components.
 */
export function loadSchoolState(): PersistedSchoolState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSchoolState>;
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : INITIAL_ENQUIRIES,
      contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
      notices: Array.isArray(parsed.notices) ? parsed.notices : INITIAL_NOTICES,
      events: Array.isArray(parsed.events) ? parsed.events : INITIAL_EVENTS,
      faculty: Array.isArray(parsed.faculty) ? parsed.faculty : INITIAL_FACULTY,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : INITIAL_GALLERY,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveSchoolState(state: PersistedSchoolState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota issues in demo mode (e.g. large uploaded images)
  }
}

export function getDefaultState(): PersistedSchoolState {
  return {
    settings: DEFAULT_SETTINGS,
    enquiries: INITIAL_ENQUIRIES,
    contactMessages: [],
    notices: INITIAL_NOTICES,
    events: INITIAL_EVENTS,
    faculty: INITIAL_FACULTY,
    gallery: INITIAL_GALLERY,
  };
}

export function clearSchoolState(): PersistedSchoolState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return getDefaultState();
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
