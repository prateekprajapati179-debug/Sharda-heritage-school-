import React, { useState } from 'react';
import {
  Check,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageHeader } from '../components/PageHeader';

export const ContactPage: React.FC = () => {
  const { settings, submitContactMessage, setWhatsappOpen } = useSchool();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General School Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Campus Office · Placeholder Contact Details"
        breadcrumb="Contact"
        title="Contact Our School"
        description="All street addresses, telephone numbers, email handles, and map locations below are clearly labelled placeholders ready to be replaced with verified school details."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Contact Details + Map Placeholder */}
            <div className="space-y-10 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                  Administrative Desk
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                  Office & Enquiry Details
                </h2>
              </div>

              <div className="divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
                <div className="flex items-start gap-4 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B1F3A]">School Address (Placeholder)</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#526071]">
                      {settings.address}
                      <br />
                      {settings.cityStatePin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B1F3A]">Telephone Numbers (Placeholders)</p>
                    <p className="mt-1 text-sm text-[#526071] tabular-nums">
                      Main Office: {settings.phonePrimary}
                      <br />
                      Admissions: {settings.phoneAdmissions}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B1F3A]">Email Addresses (Placeholders)</p>
                    <p className="mt-1 text-sm text-[#526071] break-all">
                      General: {settings.emailGeneral}
                      <br />
                      Admissions: {settings.emailAdmissions}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#0B1F3A]">Visiting & Office Hours</p>
                    <p className="mt-1 text-sm text-[#526071]">{settings.officeHours}</p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Closed on Sundays and gazetted public holidays (sample schedule).
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp & Socials */}
              <div className="space-y-4">
                <button
                  onClick={() => setWhatsappOpen(true)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 bg-[#0B1F3A] px-6 py-3 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C672]" />
                  <span>WhatsApp Enquiry Preview</span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-5 border-t border-[#E4DFD4] pt-4 text-xs font-medium text-[#526071]">
                  <span>Social Channels (Placeholders):</span>
                  <button onClick={() => setWhatsappOpen(true)} className="text-[#0B1F3A] hover:text-[#8C6B21]">Facebook</button>
                  <button onClick={() => setWhatsappOpen(true)} className="text-[#0B1F3A] hover:text-[#8C6B21]">Instagram</button>
                  <button onClick={() => setWhatsappOpen(true)} className="text-[#0B1F3A] hover:text-[#8C6B21]">YouTube</button>
                  <button onClick={() => setWhatsappOpen(true)} className="text-[#0B1F3A] hover:text-[#8C6B21]">LinkedIn</button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#E4DFD4] bg-[#FAF9F6] p-7 sm:p-10">
                <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                  Send a Message · Demo Form
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                  Contact Enquiry Form
                </h2>

                <div className="mt-4 flex items-start gap-2.5 border border-[#C6A048]/40 bg-[#F5EFE0] p-3.5 text-xs text-[#423310]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" />
                  <span>
                    Demo mode: Messages are saved locally inside this browser for presentation purposes and are not emailed externally.
                  </span>
                </div>

                {submitted ? (
                  <div className="mt-8 border border-[#E4DFD4] bg-white p-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center bg-[#0B1F3A] text-[#E5C672]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B1F3A]">
                      Demo Message Recorded
                    </h3>
                    <p className="mt-2 text-sm text-[#526071]">
                      Thank you for testing the contact enquiry workflow. In production, this submission routes directly to the school office inbox or database.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 border border-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#FAF9F6]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="block text-xs font-semibold text-[#0B1F3A]">
                          Your Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
                        />
                        {errors.name && <p className="mt-1 text-xs text-[#B91C1C]">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold text-[#0B1F3A]">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 00000 00000"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233] tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold text-[#0B1F3A]">
                          Email Address *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
                        />
                        {errors.email && <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="c-subject" className="block text-xs font-semibold text-[#0B1F3A]">
                          Subject
                        </label>
                        <select
                          id="c-subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
                        >
                          <option>General School Enquiry</option>
                          <option>Admissions & Campus Visit</option>
                          <option>Transport & Route Information</option>
                          <option>Academic / Examination Query</option>
                          <option>Careers & Faculty Application</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-xs font-semibold text-[#0B1F3A]">
                        Message *
                      </label>
                      <textarea
                        id="c-msg"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message here..."
                        className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#172233]"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-[#B91C1C]">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="min-h-[46px] bg-[#0B1F3A] px-8 py-3 text-sm font-semibold text-white hover:bg-[#1A3B66] transition-colors"
                    >
                      Submit Contact Message (Demo)
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Stylized Google Maps Location Placeholder */}
          <div className="mt-16 border border-[#E4DFD4] bg-[#F3F0E9]">
            <div className="relative overflow-hidden p-8 sm:p-12">
              <svg
                viewBox="0 0 1200 320"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
                aria-hidden="true"
              >
                <rect width="1200" height="320" fill="#EAE6DC" />
                <path d="M0 90 H1200 M0 210 H1200 M240 0 V320 M620 0 V320 M940 0 V320" stroke="#D5CEC0" strokeWidth="10" />
                <path d="M0 155 Q360 110 620 155 T1200 130" fill="none" stroke="#FFFFFF" strokeWidth="18" />
                <path d="M460 0 L520 320 M780 0 L740 320" stroke="#F7F5F0" strokeWidth="8" />
                <rect x="645" y="102" width="110" height="82" fill="#DCE5D7" stroke="#BAC7B3" />
                <circle cx="620" cy="155" r="9" fill="#0B1F3A" />
                <circle cx="620" cy="155" r="20" fill="#C6A048" fillOpacity="0.28" />
              </svg>
              <div className="relative z-10 mx-auto max-w-lg border border-[#E4DFD4] bg-white/95 p-6 text-center shadow-sm backdrop-blur-sm">
                <MapPin className="mx-auto h-6 w-6 text-[#8C6B21]" aria-hidden="true" />
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                  Campus Map Location (Google Maps Placeholder)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#526071]">
                  {settings.address}, {settings.cityStatePin}. Embed the school’s verified Google Maps location iframe here before publishing the live website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
