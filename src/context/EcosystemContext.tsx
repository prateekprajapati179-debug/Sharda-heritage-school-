import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEMO_STUDENTS,
  INITIAL_APPLICATIONS,
  INITIAL_ATTENDANCE,
  INITIAL_BOOK_ISSUES,
  INITIAL_BOOKS,
  INITIAL_FEE_INVOICES,
  INITIAL_HOMEWORK,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_RESULTS,
  INITIAL_SUBMISSIONS,
  TRANSPORT_BUSES,
  TRANSPORT_ROUTES,
} from '../data/ecosystemSeed';
import {
  AdmissionApplication,
  AppNotification,
  AttendanceRecord,
  BookIssueRecord,
  DemoStudent,
  FeeInvoice,
  HomeworkItem,
  HomeworkSubmission,
  LibraryBook,
  RoleSession,
  StudentResult,
  TeacherMessage,
  TransportBus,
  TransportEnquiry,
  TransportRoute,
  UserRole,
} from '../types/ecosystem';
import { generateId } from '../services/schoolRepository';

const ECO_STORAGE_KEY = 'sharda_ecosystem_demo_v1';

interface EcosystemState {
  students: DemoStudent[];
  homework: HomeworkItem[];
  submissions: HomeworkSubmission[];
  attendance: AttendanceRecord[];
  invoices: FeeInvoice[];
  results: StudentResult[];
  buses: TransportBus[];
  routes: TransportRoute[];
  transportEnquiries: TransportEnquiry[];
  books: LibraryBook[];
  bookIssues: BookIssueRecord[];
  messages: TeacherMessage[];
  notifications: AppNotification[];
  applications: AdmissionApplication[];
}

function defaultEcosystemState(): EcosystemState {
  return {
    students: DEMO_STUDENTS,
    homework: INITIAL_HOMEWORK,
    submissions: INITIAL_SUBMISSIONS,
    attendance: INITIAL_ATTENDANCE,
    invoices: INITIAL_FEE_INVOICES,
    results: INITIAL_RESULTS,
    buses: TRANSPORT_BUSES,
    routes: TRANSPORT_ROUTES,
    transportEnquiries: [],
    books: INITIAL_BOOKS,
    bookIssues: INITIAL_BOOK_ISSUES,
    messages: INITIAL_MESSAGES,
    notifications: INITIAL_NOTIFICATIONS,
    applications: INITIAL_APPLICATIONS,
  };
}

function loadEcosystemState(): EcosystemState {
  try {
    const raw = window.localStorage.getItem(ECO_STORAGE_KEY);
    if (!raw) return defaultEcosystemState();
    const parsed = JSON.parse(raw) as Partial<EcosystemState>;
    const def = defaultEcosystemState();
    return { ...def, ...parsed };
  } catch {
    return defaultEcosystemState();
  }
}

export const ROLE_PRESETS: Record<UserRole, RoleSession> = {
  admin: {
    role: 'admin',
    displayName: 'System Administrator (Demo)',
    subtitle: 'Full Website CMS, Admissions, Fees & Operations',
    demoId: 'ADM-DEMO-01',
  },
  principal: {
    role: 'principal',
    displayName: 'Dr. Meenakshi Deshmukh (Demo)',
    subtitle: 'Principal & Management Analytics',
    demoId: 'PRN-DEMO-01',
  },
  teacher: {
    role: 'teacher',
    displayName: 'Mr. Devendra Malhotra (Demo)',
    subtitle: 'Class VIII-A · Mathematics & Senior Faculty',
    demoId: 'TCH-DEMO-04',
  },
  parent: {
    role: 'parent',
    displayName: 'Mr. Arvind Kulkarni (Demo)',
    subtitle: 'Parent of Aarav Kulkarni (Class VIII-A)',
    demoId: 'PAR-DEMO-101',
  },
  student: {
    role: 'student',
    displayName: 'Aarav Kulkarni (Demo)',
    subtitle: 'Class VIII-A · Roll No. 4 · Ashoka House',
    demoId: 'SHS-2019-0412',
  },
};

interface EcosystemContextValue extends EcosystemState {
  session: RoleSession | null;
  activeStudentId: string;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  loginAsRole: (role: UserRole) => void;
  logoutRole: () => void;

  addHomework: (item: Omit<HomeworkItem, 'id' | 'assignedDate'>) => void;
  submitHomework: (data: Omit<HomeworkSubmission, 'id' | 'submittedAt' | 'status'>) => void;
  reviewSubmission: (id: string, status: HomeworkSubmission['status'], score: number, feedback: string) => void;

  markClassAttendance: (date: string, className: string, records: { studentId: string; status: AttendanceRecord['status'] }[], markedBy: string) => void;

  recordFeePayment: (invoiceId: string, amount: number, mode: string) => void;
  createFeeInvoice: (inv: Omit<FeeInvoice, 'id' | 'receiptNo' | 'paidAmount' | 'status'>) => void;

  updateStudentMarks: (resultId: string, subjects: StudentResult['subjects']) => void;
  togglePublishResult: (resultId: string) => void;

  addTransportEnquiry: (enq: Omit<TransportEnquiry, 'id' | 'submittedAt' | 'status'>) => void;

  addLibraryBook: (book: Omit<LibraryBook, 'id' | 'availableCopies'>) => void;
  issueBook: (bookId: string, borrowerName: string, borrowerRole: 'Student' | 'Teacher', dueDate: string) => void;
  returnBook: (issueId: string) => void;

  sendMessage: (data: Omit<TeacherMessage, 'id' | 'sentAt' | 'read'>) => void;
  addNotification: (data: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;

  submitApplication: (data: Omit<AdmissionApplication, 'id' | 'referenceNo' | 'submittedAt' | 'status' | 'documentsVerified'>) => AdmissionApplication;
  updateApplicationStatus: (id: string, status: AdmissionApplication['status'], documentsVerified?: boolean) => void;
  resetEcosystemDemo: () => void;
}

const EcosystemContext = createContext<EcosystemContextValue | null>(null);

export const EcosystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<EcosystemState>(() => loadEcosystemState());
  const [session, setSession] = useState<RoleSession | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(ECO_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota issues in demo mode
    }
  }, [state]);

  const loginAsRole = useCallback((role: UserRole) => {
    setSession(ROLE_PRESETS[role]);
  }, []);

  const logoutRole = useCallback(() => {
    setSession(null);
  }, []);

  const addHomework = useCallback((item: Omit<HomeworkItem, 'id' | 'assignedDate'>) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      homework: [{ ...item, id: generateId('hw'), assignedDate: today }, ...prev.homework],
      notifications: [
        {
          id: generateId('ntf'),
          title: `New Homework: ${item.subject} (${item.className})`,
          message: `${item.title} — Due ${item.dueDate}`,
          category: 'Homework',
          targetRoles: ['student', 'parent', 'teacher'],
          createdAt: today,
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const submitHomework = useCallback(
    (data: Omit<HomeworkSubmission, 'id' | 'submittedAt' | 'status'>) => {
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        submissions: [
          { ...data, id: generateId('sub'), submittedAt: today, status: 'Submitted' },
          ...prev.submissions,
        ],
      }));
    },
    []
  );

  const reviewSubmission = useCallback(
    (id: string, status: HomeworkSubmission['status'], score: number, feedback: string) => {
      setState((prev) => ({
        ...prev,
        submissions: prev.submissions.map((s) =>
          s.id === id ? { ...s, status, score, feedback } : s
        ),
      }));
    },
    []
  );

  const markClassAttendance = useCallback(
    (
      date: string,
      className: string,
      records: { studentId: string; status: AttendanceRecord['status'] }[],
      markedBy: string
    ) => {
      setState((prev) => {
        const filtered = prev.attendance.filter(
          (r) => !(r.date === date && r.className === className)
        );
        const added: AttendanceRecord[] = records.map((rec) => ({
          id: generateId('att'),
          date,
          className,
          studentId: rec.studentId,
          status: rec.status,
          markedBy,
        }));
        const all = [...added, ...filtered];
        const updatedStudents = prev.students.map((stu) => {
          const stuRecs = all.filter((r) => r.studentId === stu.id);
          if (stuRecs.length === 0) return stu;
          const present = stuRecs.filter((r) => r.status === 'Present').length;
          return {
            ...stu,
            attendancePercent: Math.round(((present / stuRecs.length) * 100) * 10) / 10,
          };
        });
        return { ...prev, attendance: all, students: updatedStudents };
      });
    },
    []
  );

  const recordFeePayment = useCallback((invoiceId: string, amount: number, mode: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      invoices: prev.invoices.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const nextPaid = Math.min(inv.amount, inv.paidAmount + amount);
        return {
          ...inv,
          paidAmount: nextPaid,
          status: nextPaid >= inv.amount ? 'Paid' : nextPaid > 0 ? 'Partial' : 'Pending',
          paidDate: today,
          paymentMode: mode,
        };
      }),
    }));
  }, []);

  const createFeeInvoice = useCallback(
    (inv: Omit<FeeInvoice, 'id' | 'receiptNo' | 'paidAmount' | 'status'>) => {
      const serial = Math.floor(700 + Math.random() * 290);
      setState((prev) => ({
        ...prev,
        invoices: [
          {
            ...inv,
            id: generateId('inv'),
            receiptNo: `DEMO-INV-2026-${serial}`,
            paidAmount: 0,
            status: 'Pending',
          },
          ...prev.invoices,
        ],
      }));
    },
    []
  );

  const updateStudentMarks = useCallback(
    (resultId: string, subjects: StudentResult['subjects']) => {
      setState((prev) => ({
        ...prev,
        results: prev.results.map((r) => (r.id === resultId ? { ...r, subjects } : r)),
      }));
    },
    []
  );

  const togglePublishResult = useCallback((resultId: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      results: prev.results.map((r) =>
        r.id === resultId
          ? { ...r, published: !r.published, publishedDate: !r.published ? today : undefined }
          : r
      ),
    }));
  }, []);

  const addTransportEnquiry = useCallback(
    (enq: Omit<TransportEnquiry, 'id' | 'submittedAt' | 'status'>) => {
      setState((prev) => ({
        ...prev,
        transportEnquiries: [
          {
            ...enq,
            id: generateId('trq'),
            submittedAt: new Date().toISOString().slice(0, 10),
            status: 'Pending',
          },
          ...prev.transportEnquiries,
        ],
      }));
    },
    []
  );

  const addLibraryBook = useCallback((book: Omit<LibraryBook, 'id' | 'availableCopies'>) => {
    setState((prev) => ({
      ...prev,
      books: [
        { ...book, id: generateId('bk'), availableCopies: book.totalCopies },
        ...prev.books,
      ],
    }));
  }, []);

  const issueBook = useCallback(
    (bookId: string, borrowerName: string, borrowerRole: 'Student' | 'Teacher', dueDate: string) => {
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => {
        const book = prev.books.find((b) => b.id === bookId);
        if (!book || book.availableCopies <= 0) return prev;
        return {
          ...prev,
          books: prev.books.map((b) =>
            b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b
          ),
          bookIssues: [
            {
              id: generateId('iss'),
              bookId,
              bookTitle: book.title,
              borrowerName,
              borrowerRole,
              issueDate: today,
              dueDate,
              status: 'Issued',
            },
            ...prev.bookIssues,
          ],
        };
      });
    },
    []
  );

  const returnBook = useCallback((issueId: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const rec = prev.bookIssues.find((i) => i.id === issueId);
      if (!rec || rec.status === 'Returned') return prev;
      return {
        ...prev,
        bookIssues: prev.bookIssues.map((i) =>
          i.id === issueId ? { ...i, status: 'Returned', returnDate: today } : i
        ),
        books: prev.books.map((b) =>
          b.id === rec.bookId
            ? { ...b, availableCopies: Math.min(b.totalCopies, b.availableCopies + 1) }
            : b
        ),
      };
    });
  }, []);

  const sendMessage = useCallback((data: Omit<TeacherMessage, 'id' | 'sentAt' | 'read'>) => {
    setState((prev) => ({
      ...prev,
      messages: [
        {
          ...data,
          id: generateId('msg'),
          sentAt: new Date().toISOString().slice(0, 10),
          read: false,
        },
        ...prev.messages,
      ],
    }));
  }, []);

  const addNotification = useCallback(
    (data: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
      setState((prev) => ({
        ...prev,
        notifications: [
          {
            ...data,
            id: generateId('ntf'),
            createdAt: new Date().toISOString().slice(0, 10),
            read: false,
          },
          ...prev.notifications,
        ],
      }));
    },
    []
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback((role: UserRole) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetRoles.includes(role) ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const submitApplication = useCallback(
    (
      data: Omit<
        AdmissionApplication,
        'id' | 'referenceNo' | 'submittedAt' | 'status' | 'documentsVerified'
      >
    ) => {
      const serial = Math.floor(2010 + Math.random() * 7900);
      const record: AdmissionApplication = {
        ...data,
        id: generateId('app'),
        referenceNo: `APP-2026-${serial}`,
        submittedAt: new Date().toISOString().slice(0, 10),
        status: 'Submitted',
        documentsVerified: false,
      };
      setState((prev) => ({
        ...prev,
        applications: [record, ...prev.applications],
        notifications: [
          {
            id: generateId('ntf'),
            title: `New Admission Application: ${record.referenceNo}`,
            message: `${record.studentName} applied for ${record.classApplyingFor} (demo record).`,
            category: 'Admission',
            targetRoles: ['admin', 'principal'],
            createdAt: record.submittedAt,
            read: false,
          },
          ...prev.notifications,
        ],
      }));
      return record;
    },
    []
  );

  const updateApplicationStatus = useCallback(
    (id: string, status: AdmissionApplication['status'], documentsVerified?: boolean) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === id
            ? {
                ...a,
                status,
                ...(documentsVerified !== undefined ? { documentsVerified } : {}),
              }
            : a
        ),
      }));
    },
    []
  );

  const resetEcosystemDemo = useCallback(() => {
    window.localStorage.removeItem(ECO_STORAGE_KEY);
    setState(defaultEcosystemState());
  }, []);

  return (
    <EcosystemContext.Provider
      value={{
        ...state,
        session,
        activeStudentId: 'stu-1',
        assistantOpen,
        setAssistantOpen,
        loginAsRole,
        logoutRole,
        addHomework,
        submitHomework,
        reviewSubmission,
        markClassAttendance,
        recordFeePayment,
        createFeeInvoice,
        updateStudentMarks,
        togglePublishResult,
        addTransportEnquiry,
        addLibraryBook,
        issueBook,
        returnBook,
        sendMessage,
        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        submitApplication,
        updateApplicationStatus,
        resetEcosystemDemo,
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
};

export function useEcosystem() {
  const ctx = useContext(EcosystemContext);
  if (!ctx) throw new Error('useEcosystem must be used inside EcosystemProvider');
  return ctx;
}
