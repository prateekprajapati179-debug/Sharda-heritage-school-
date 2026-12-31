export type RouteId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'facilities'
  | 'faculty'
  | 'notices'
  | 'gallery'
  | 'contact'
  | 'admin';

export interface SchoolSettings {
  schoolName: string;
  shortInitials: string;
  tagline: string;
  establishedYear: string;
  affiliationLabel: string;
  logoUrl: string;
  heroImageUrl: string;
  admissionBannerActive: boolean;
  admissionBannerText: string;
  admissionSession: string;
  principalName: string;
  principalTitle: string;
  principalMessageExcerpt: string;
  address: string;
  cityStatePin: string;
  phonePrimary: string;
  phoneAdmissions: string;
  emailGeneral: string;
  emailAdmissions: string;
  whatsappPlaceholder: string;
  officeHours: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  demoStats: {
    students: number;
    teachers: number;
    classrooms: number;
    campusAcres: string;
    boardPassRate: string;
  };
}

export type EnquiryStatus = 'New' | 'Reviewed' | 'Scheduled' | 'Admitted' | 'Archived';

export interface AdmissionEnquiry {
  id: string;
  referenceNo: string;
  parentName: string;
  studentName: string;
  classApplyingFor: string;
  mobile: string;
  email: string;
  message: string;
  submittedAt: string;
  status: EnquiryStatus;
  notes?: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export type NoticeCategory =
  | 'Circular'
  | 'Announcement'
  | 'Examination'
  | 'Holiday'
  | 'Competition';

export interface NoticeItem {
  id: string;
  refCode: string;
  title: string;
  category: NoticeCategory;
  date: string;
  summary: string;
  body: string;
  issuedBy: string;
  published: boolean;
  important: boolean;
  fileName: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  published: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  subject: string;
  qualification: string;
  experienceYears: number;
  bio: string;
  photoUrl?: string;
  isLeadership?: boolean;
}

export type GalleryCategory =
  | 'Campus'
  | 'Classrooms'
  | 'Annual Functions'
  | 'Sports'
  | 'Cultural'
  | 'Educational'
  | 'Celebrations';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  caption: string;
  imageUrl?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
  featured?: boolean;
}

export interface AcademicStage {
  id: string;
  index: string;
  name: string;
  grades: string;
  ageRange: string;
  summary: string;
  focusAreas: string[];
  subjects: string[];
  approach: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  imageUrl?: string;
  accentLabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  parentName: string;
  relation: string;
  outcome: string;
}
