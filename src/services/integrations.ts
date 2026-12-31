/**
 * Backend Integration Readiness Layer
 * ---------------------------------------------------------------------------
 * Isolates all external service contracts (Auth, Database, Storage,
 * Notifications, Payment Gateway, GPS Tracking, AI API) so the school can
 * replace local demo adapters with Firebase or Supabase in production.
 *
 * IMPORTANT: No external integration listed below is claimed operational
 * unless actually configured and verified on the server.
 */

export interface IntegrationModuleStatus {
  id: string;
  name: string;
  category: 'Backend' | 'Auth' | 'Storage' | 'Payments' | 'Notifications' | 'Transport' | 'AI';
  recommendedProviders: string;
  envVarsRequired: string[];
  mode: 'Local Demo' | 'Server Route Ready';
  description: string;
}

export const INTEGRATION_CATALOG: IntegrationModuleStatus[] = [
  {
    id: 'db-firebase-supabase',
    name: 'Database & Persistence',
    category: 'Backend',
    recommendedProviders: 'Firebase Firestore or Supabase PostgreSQL',
    envVarsRequired: ['DATABASE_URL / FIREBASE_PROJECT_ID'],
    mode: 'Local Demo',
    description:
      'All admissions, attendance, marks, fees, notices, library, and CMS records currently persist in browser localStorage via typed repository adapters.',
  },
  {
    id: 'auth-rbac',
    name: 'Authentication & Role Access Control',
    category: 'Auth',
    recommendedProviders: 'Firebase Auth or Supabase Auth (Custom Claims / RLS)',
    envVarsRequired: ['AUTH_SECRET / SUPABASE_ANON_KEY'],
    mode: 'Local Demo',
    description:
      'Role switching between Admin, Principal, Teacher, Parent, and Student is simulated client-side for demonstration only. Replace with server-verified sessions before launch.',
  },
  {
    id: 'file-storage',
    name: 'Cloud File Storage',
    category: 'Storage',
    recommendedProviders: 'Cloud Storage for Firebase or Supabase Storage',
    envVarsRequired: ['STORAGE_BUCKET'],
    mode: 'Local Demo',
    description:
      'Ready for official PDF circulars, admission documents, report card archives, assignment attachments, and gallery albums.',
  },
  {
    id: 'notifications',
    name: 'Email, SMS & WhatsApp Notifications',
    category: 'Notifications',
    recommendedProviders: 'Resend / SendGrid, MSG91 (India SMS), Meta WhatsApp Cloud API',
    envVarsRequired: ['SMTP_API_KEY', 'SMS_GATEWAY_KEY', 'WHATSAPP_TOKEN'],
    mode: 'Local Demo',
    description:
      'Notification Centre currently creates and displays in-app demo alerts locally without sending external SMS, email, or push notifications.',
  },
  {
    id: 'payments',
    name: 'Online Fee Payment Gateway',
    category: 'Payments',
    recommendedProviders: 'Razorpay, PayU, or Cashfree (with server webhook verification)',
    envVarsRequired: ['RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET'],
    mode: 'Local Demo',
    description:
      'Fee invoices, partial/paid status updates, and printable receipts run in demo mode. Never process live payments without signed server webhooks.',
  },
  {
    id: 'transport-gps',
    name: 'Live Bus GPS Tracking',
    category: 'Transport',
    recommendedProviders: 'Telematics GPS API + Google Maps JavaScript API',
    envVarsRequired: ['GPS_PROVIDER_KEY', 'GOOGLE_MAPS_API_KEY'],
    mode: 'Local Demo',
    description:
      'Routes, pickup/drop timings, buses, and driver profiles are structured with busId relationships ready to stream live lat/lng coordinates.',
  },
  {
    id: 'ai-assistant',
    name: 'AI School Information Assistant',
    category: 'AI',
    recommendedProviders: 'Server-side Gemini API (/api/assistant)',
    envVarsRequired: ['GEMINI_API_KEY'],
    mode: 'Server Route Ready',
    description:
      'Calls the server-side /api/assistant endpoint using verified public school details. When no API key is attached, the interface transparently reports offline status.',
  },
];

export interface AssistantApiResponse {
  answer: string;
  grounded: boolean;
  error?: string;
}

export async function checkAssistantStatus(): Promise<{ configured: boolean }> {
  try {
    const res = await fetch('/api/assistant/status');
    if (!res.ok) return { configured: false };
    return (await res.json()) as { configured: boolean };
  } catch {
    return { configured: false };
  }
}

export async function askSchoolAssistant(
  question: string,
  schoolContext: string
): Promise<AssistantApiResponse> {
  const res = await fetch('/api/assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, schoolContext }),
  });
  const data = (await res.json().catch(() => ({}))) as Partial<AssistantApiResponse>;
  if (!res.ok) {
    throw new Error(data.error || 'The AI assistant service is currently unavailable.');
  }
  return {
    answer: data.answer || 'No response was returned.',
    grounded: Boolean(data.grounded),
  };
}

export type AiToolType = 'timetable' | 'worksheet' | 'insights' | 'admin-summary' | 'translate';

export async function callAiTool(
  tool: AiToolType,
  input: string
): Promise<{ output: string; reviewRequired: boolean }> {
  const res = await fetch('/api/ai/tool', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tool, input }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    output?: string;
    reviewRequired?: boolean;
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'The AI productivity service is currently unavailable.');
  }
  return {
    output: data.output || 'No output returned.',
    reviewRequired: Boolean(data.reviewRequired),
  };
}

