import React, {useState} from 'react';
import {AlertCircle, CheckCircle2, Lock, MessageCircle, Send} from 'lucide-react';
import {ENQUIRY_SERVICES, type EnquiryServiceType} from '../config/siteConfig';
import {useContactActions} from '../context/ContactActionContext';
import {useRouter} from '../context/RouterContext';

interface EnquiryFormProps {
  defaultService?: EnquiryServiceType;
  defaultCity?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  currentCity: string;
  preferredDate: string;
  message: string;
  website: string; // honeypot
}

export function EnquiryForm({
  defaultService = 'Court Marriage',
  defaultCity = '',
  compact = false,
  heading = 'Request a Free Confidential Consultation',
  subheading = 'Share a few details below and our consultancy team will reach out privately to guide you on eligibility, documents, and next steps.',
}: EnquiryFormProps) {
  const {openWhatsApp} = useContactActions();
  const {pathname} = useRouter();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    serviceRequired: defaultService,
    currentCity: defaultCity,
    preferredDate: '',
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState<{
    referenceId: string;
    service: string;
    city: string;
  } | null>(null);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Enter a valid 10 to 15 digit phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address or leave this blank.';
    }
    if (!form.currentCity.trim() || form.currentCity.trim().length < 2) {
      errors.currentCity = 'Please enter your current city or locality.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          ...form,
          sourcePage: pathname,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.ok) {
        setServerError(data?.error || 'Could not submit your enquiry right now. Please try again.');
        return;
      }
      setSubmitted({
        referenceId: data.referenceId,
        service: form.serviceRequired,
        city: form.currentCity.trim(),
      });
      setForm({
        fullName: '',
        phone: '',
        email: '',
        serviceRequired: defaultService,
        currentCity: defaultCity,
        preferredDate: '',
        message: '',
        website: '',
      });
      setFieldErrors({});
    } catch {
      setServerError('Network issue while submitting. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-lg border border-[#681C32]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#292929] placeholder:text-[#5C534E]/60 focus:border-[#681C32] focus:ring-2 focus:ring-[#681C32]/15 focus:outline-none transition-colors';

  if (submitted) {
    return (
      <div className="rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/45 p-7 sm:p-9 text-center space-y-5">
        <div className="mx-auto h-12 w-12 rounded-full bg-[#EAF4EE] text-[#1B6B44] flex items-center justify-center">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-semibold text-[#681C32]">Enquiry Received Confidentially</h3>
          <p className="text-sm text-[#5C534E] max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to Mera Bandhan. Your request for guidance on{' '}
            <strong className="text-[#292929]">{submitted.service}</strong> has been stored securely.
          </p>
        </div>
        <p className="text-xs text-[#5C534E] tabular-nums">
          Reference ID: <span className="font-semibold text-[#681C32]">{submitted.referenceId}</span>
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openWhatsApp(submitted.service, submitted.city)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B6B44] hover:bg-[#155536] text-[#FFFFFF] px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#681C32]/25 text-[#681C32] hover:bg-[#F5ECEE] text-sm font-medium transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl bg-[#FFFFFF] border border-[#C6A15B]/35 ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8 lg:p-10'} space-y-5`}
    >
      <div className="space-y-1.5">
        <h3 className="text-2xl sm:text-3xl font-semibold text-[#681C32] leading-tight">{heading}</h3>
        <p className="text-sm text-[#5C534E] leading-relaxed">{subheading}</p>
      </div>

      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm((p) => ({...p, website: e.target.value}))}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg bg-[#FDF2F2] border border-[#B91C1C]/25 p-3.5 text-sm text-[#991B1B]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="mb-fullName" className="block text-xs font-medium text-[#292929]">
            Full Name <span className="text-[#681C32]">*</span>
          </label>
          <input
            id="mb-fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm((p) => ({...p, fullName: e.target.value}))}
            placeholder="Your full name"
            className={inputBase}
          />
          {fieldErrors.fullName && <p className="text-xs text-[#991B1B]">{fieldErrors.fullName}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mb-phone" className="block text-xs font-medium text-[#292929]">
            Phone / WhatsApp Number <span className="text-[#681C32]">*</span>
          </label>
          <input
            id="mb-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm((p) => ({...p, phone: e.target.value}))}
            placeholder="e.g. +91 98XXXXXX10"
            className={inputBase}
          />
          {fieldErrors.phone && <p className="text-xs text-[#991B1B]">{fieldErrors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mb-email" className="block text-xs font-medium text-[#292929]">
            Email Address <span className="text-[#5C534E] font-normal">(optional)</span>
          </label>
          <input
            id="mb-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({...p, email: e.target.value}))}
            placeholder="you@example.com"
            className={inputBase}
          />
          {fieldErrors.email && <p className="text-xs text-[#991B1B]">{fieldErrors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mb-service" className="block text-xs font-medium text-[#292929]">
            Service Required <span className="text-[#681C32]">*</span>
          </label>
          <select
            id="mb-service"
            value={form.serviceRequired}
            onChange={(e) => setForm((p) => ({...p, serviceRequired: e.target.value}))}
            className={inputBase}
          >
            {ENQUIRY_SERVICES.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mb-city" className="block text-xs font-medium text-[#292929]">
            Current City / Area <span className="text-[#681C32]">*</span>
          </label>
          <input
            id="mb-city"
            type="text"
            required
            value={form.currentCity}
            onChange={(e) => setForm((p) => ({...p, currentCity: e.target.value}))}
            placeholder="e.g. South Delhi, Gurugram, Noida"
            className={inputBase}
          />
          {fieldErrors.currentCity && <p className="text-xs text-[#991B1B]">{fieldErrors.currentCity}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="mb-date" className="block text-xs font-medium text-[#292929]">
            Preferred Consultation Date <span className="text-[#5C534E] font-normal">(optional)</span>
          </label>
          <input
            id="mb-date"
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm((p) => ({...p, preferredDate: e.target.value}))}
            className={inputBase}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="mb-message" className="block text-xs font-medium text-[#292929]">
          Message / Questions
        </label>
        <textarea
          id="mb-message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm((p) => ({...p, message: e.target.value}))}
          placeholder="Briefly share your situation or preferred time to speak (please avoid sending sensitive ID numbers here)."
          className={inputBase}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="inline-flex items-start gap-2 text-xs text-[#5C534E] max-w-sm">
          <Lock className="h-3.5 w-3.5 text-[#8C6A27] shrink-0 mt-0.5" />
          <span>Strictly confidential. Your enquiry is never publicly displayed or shared with third parties.</span>
        </p>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#681C32] hover:bg-[#4E1324] disabled:opacity-60 text-[#FFF9F0] px-6 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            {submitting ? 'Submitting...' : 'Book Free Consultation'}
          </button>
        </div>
      </div>
    </form>
  );
}
