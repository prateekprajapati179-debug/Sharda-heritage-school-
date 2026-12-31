export type UserRole = 'admin' | 'principal' | 'teacher' | 'parent' | 'student';

export interface RoleSession {
  role: UserRole;
  displayName: string;
  subtitle: string;
  demoId: string;
}

export interface DemoStudent {
  id: string;
  admissionNo: string;
  name: string;
  className: string;
  section: string;
  rollNo: number;
  house: string;
  parentName: string;
  parentPhone: string;
  dob: string;
  bloodGroup: string;
  busRouteId?: string;
  attendancePercent: number;
  classTeacher: string;
}

export interface HomeworkItem {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  assignedBy: string;
  assignedDate: string;
  dueDate: string;
  maxMarks: number;
}

export interface HomeworkSubmission {
  id: string;
  homeworkId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  note: string;
  fileName?: string;
  status: 'Submitted' | 'Reviewed' | 'Needs Revision';
  feedback?: string;
  score?: number;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  className: string;
  studentId: string;
  status: 'Present' | 'Absent' | 'Leave';
  markedBy: string;
}

export interface TeacherAttendanceItem {
  id: string;
  teacherName: string;
  department: string;
  presentDays: number;
  totalDays: number;
  todayStatus: 'Present' | 'On Leave';
}

export interface FeeStructureItem {
  id: string;
  classGroup: string;
  tuitionQuarterly: number;
  annualCharges: number;
  labLibraryFee: number;
  transportOptional: number;
}

export interface FeeInvoice {
  id: string;
  receiptNo: string;
  studentId: string;
  studentName: string;
  className: string;
  term: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Partial';
  paidDate?: string;
  paymentMode?: string;
  paidAmount: number;
}

export interface ExamScheduleItem {
  id: string;
  examName: string;
  classGroup: string;
  subject: string;
  date: string;
  time: string;
  room: string;
}

export interface SubjectMark {
  subject: string;
  maxMarks: number;
  marksObtained: number;
  grade: string;
  remarks: string;
}

export interface StudentResult {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  examName: string;
  term: string;
  published: boolean;
  publishedDate?: string;
  subjects: SubjectMark[];
}

export interface TransportBus {
  id: string;
  busNumber: string;
  capacity: number;
  registrationNo: string;
  driverName: string;
  driverPhone: string;
  attendantName: string;
  experienceYears: number;
  status: 'Active' | 'Maintenance';
}

export interface TransportRoute {
  id: string;
  routeCode: string;
  routeName: string;
  busId: string;
  departureTime: string;
  returnTime: string;
  stops: { name: string; pickupTime: string; dropTime: string }[];
  annualFee: number;
}

export interface TransportEnquiry {
  id: string;
  studentName: string;
  className: string;
  area: string;
  parentPhone: string;
  submittedAt: string;
  status: 'Pending' | 'Reviewed';
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  shelfLocation: string;
  totalCopies: number;
  availableCopies: number;
}

export interface BookIssueRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  borrowerName: string;
  borrowerRole: 'Student' | 'Teacher';
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Issued' | 'Returned';
}

export interface TeacherMessage {
  id: string;
  studentId: string;
  studentName: string;
  senderRole: 'parent' | 'teacher';
  senderName: string;
  subject: string;
  body: string;
  sentAt: string;
  read: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: 'Announcement' | 'Examination' | 'Homework' | 'Admission' | 'Fee' | 'Event';
  targetRoles: UserRole[];
  createdAt: string;
  read: boolean;
}

export interface LearningResource {
  id: string;
  title: string;
  subject: string;
  classGroup: string;
  type: 'Notes PDF' | 'Worksheet' | 'Reference Link' | 'Lab Guide';
  updatedAt: string;
  description: string;
}

export interface AdmissionApplication {
  id: string;
  referenceNo: string;
  parentName: string;
  studentName: string;
  dob: string;
  gender: string;
  previousSchool: string;
  classApplyingFor: string;
  mobile: string;
  email: string;
  address: string;
  transportNeeded: boolean;
  submittedAt: string;
  status: 'Submitted' | 'Under Review' | 'Interaction Scheduled' | 'Approved' | 'Waitlisted';
  documentsVerified: boolean;
}
