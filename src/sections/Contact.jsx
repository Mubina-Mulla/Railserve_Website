import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Globe,
  Check,
  Copy,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { PREMIUM_EASE, Reveal } from '../components/Reveal';
import { COMPANY_INFO, services } from '../data/services';

const SERVICE_OPTIONS = [
  'General Enquiry',
  ...services.map((s) => s.title),
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,18}$/;

function validateForm(values) {
  const errors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = values.mobile.replace(/\D/g, '');
  if (!PHONE_REGEX.test(values.mobile.trim()) || digits.length < 8) {
    errors.mobile = 'Please enter a valid mobile number.';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!SERVICE_OPTIONS.includes(values.service)) {
    errors.service = 'Please select a service of interest.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a short message (at least 10 characters).';
  }
  return errors;
}

export default function Contact({ preselectedService = '' }) {
  const initialService = SERVICE_OPTIONS.includes(preselectedService)
    ? preselectedService
    : 'General Enquiry';

  const [values, setValues] = useState({
    fullName: '',
    mobile: '',
    email: '',
    service: initialService,
    message: '',
    website: '', // honeypot spam field
  });
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts — silent fallback
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      mobile: true,
      email: true,
      service: true,
      message: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`contact-${firstKey}`);
      el?.focus();
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim(),
          service: values.service,
          message: values.message.trim(),
          website: values.website,
          formStartedAt,
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok && payload?.ok) {
        setStatus('success');
        setFeedbackMessage(
          payload.message ||
            'Thank you for reaching out. Your enquiry has been received by the RailEase team.'
        );
        return;
      }

      if (payload?.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      setStatus('error');
      setFeedbackMessage(
        payload?.error ||
          `We couldn't submit your enquiry automatically right now. Please reach us directly at ${COMPANY_INFO.email} or ${COMPANY_INFO.phoneDisplay}.`
      );
    } catch {
      setStatus('error');
      setFeedbackMessage(
        `Connection interrupted or enquiry service is not active yet. Please reach us directly at ${COMPANY_INFO.email} or ${COMPANY_INFO.phoneDisplay}.`
      );
    }
  };

  const resetForm = () => {
    setValues({
      fullName: '',
      mobile: '',
      email: '',
      service: 'General Enquiry',
      message: '',
      website: '',
    });
    setErrors({});
    setTouched({});
    setStatus('idle');
    setFeedbackMessage('');
    setFormStartedAt(Date.now());
  };

  const inputClass = (field) =>
    `w-full rounded-[12px] border bg-white px-4 py-3 text-[0.95rem] text-[#0E1F19] placeholder:text-[#8A9990] transition-all duration-200 focus:outline-none focus:ring-3 ${
      errors[field] && touched[field]
        ? 'border-[#103D30] ring-2 ring-[#103D30]/15'
        : 'border-[#DCEBE1] hover:border-[#BDD6C6] focus:border-[#145A43] focus:ring-[#145A43]/12'
    }`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#E3EDE6] bg-[#F1F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#DCEBE1]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Contact Us"
              title="Start a Conversation with RailEase"
              description="Have a question about RailEase or one of our upcoming railway services? Send an enquiry and our team will respond through approved channels."
            />

            <Reveal delay={0.12} className="mt-9 space-y-4">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#DCEBE1] bg-white p-4 shadow-[var(--shadow-card)] transition-colors hover:border-[#CFE2D5]">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F1F6F2] text-[#145A43]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#66756C]">
                      Email Enquiries
                    </span>
                    <span className="block truncate font-display text-[0.98rem] font-bold text-[#103D30]">
                      {COMPANY_INFO.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#DCEBE1] bg-[#F8FBF9] text-[#145A43] transition-colors hover:bg-[#DCEBE1]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#DCEBE1] bg-white p-4 shadow-[var(--shadow-card)] transition-colors hover:border-[#CFE2D5]">
                <a
                  href={`tel:${COMPANY_INFO.phoneHref}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F1F6F2] text-[#145A43]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#66756C]">
                      Phone Support
                    </span>
                    <span className="block truncate font-display text-[0.98rem] font-bold text-[#103D30]">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#DCEBE1] bg-[#F8FBF9] text-[#145A43] transition-colors hover:bg-[#DCEBE1]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Website Card */}
              <div className="flex items-center gap-3.5 rounded-[16px] border border-[#DCEBE1] bg-white p-4 shadow-[var(--shadow-card)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#F1F6F2] text-[#145A43]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#66756C]">
                    Official Website
                  </span>
                  <span className="block truncate font-display text-[0.98rem] font-bold text-[#103D30]">
                    {COMPANY_INFO.website}
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-6">
              <div className="flex items-start gap-3 rounded-[14px] border border-[#CFE2D5] bg-[#DCEBE1]/45 px-4 py-3.5 text-[0.84rem] leading-[1.6] text-[#103D30]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#145A43]" aria-hidden="true" />
                <p>
                  This form is for enquiries only. It does not create live
                  bookings for Coming Soon or unconfirmed services.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[22px] border border-[#DCEBE1] bg-white p-6 shadow-[var(--shadow-elevated)] sm:p-9">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.45, ease: PREMIUM_EASE }}
                      className="flex flex-col items-center py-10 text-center"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#F1F6F2] bg-[#145A43] text-white shadow-[0_14px_30px_-10px_rgba(20,90,67,0.5)]">
                        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h3 className="mt-6 font-display text-[1.65rem] font-bold tracking-[-0.025em] text-[#103D30]">
                        Enquiry Sent Successfully
                      </h3>
                      <p className="mt-3 max-w-md text-[0.98rem] leading-[1.68] text-[#66756C]">
                        {feedbackMessage}
                      </p>
                      <p className="mt-4 rounded-full border border-[#DCEBE1] bg-[#F1F6F2] px-4 py-1.5 text-[0.82rem] font-medium text-[#145A43]">
                        Service: {values.service}
                      </p>
                      <Button variant="secondary" className="mt-8" onClick={resetForm}>
                        Send Another Enquiry
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="border-b border-[#EDF3EF] pb-4">
                        <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.02em] text-[#103D30]">
                          Send an Enquiry
                        </h3>
                        <p className="mt-1 text-[0.88rem] text-[#66756C]">
                          All enquiries are routed to{' '}
                          <span className="font-semibold text-[#145A43]">
                            {COMPANY_INFO.email}
                          </span>
                          .
                        </p>
                      </div>

                      {/* Hidden honeypot for basic spam filtering */}
                      <div className="sr-only" aria-hidden="true">
                        <label htmlFor="contact-website">Website</label>
                        <input
                          id="contact-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={values.website}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="contact-fullName"
                            className="mb-1.5 block text-[0.86rem] font-semibold text-[#103D30]"
                          >
                            Full name <span className="text-[#145A43]">*</span>
                          </label>
                          <input
                            id="contact-fullName"
                            name="fullName"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Enter your full name"
                            value={values.fullName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.fullName && touched.fullName)}
                            aria-describedby={
                              errors.fullName && touched.fullName
                                ? 'error-fullName'
                                : undefined
                            }
                            className={inputClass('fullName')}
                          />
                          {errors.fullName && touched.fullName && (
                            <p
                              id="error-fullName"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#103D30]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#145A43]" />
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        {/* Mobile Number */}
                        <div>
                          <label
                            htmlFor="contact-mobile"
                            className="mb-1.5 block text-[0.86rem] font-semibold text-[#103D30]"
                          >
                            Mobile number <span className="text-[#145A43]">*</span>
                          </label>
                          <input
                            id="contact-mobile"
                            name="mobile"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={values.mobile}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.mobile && touched.mobile)}
                            aria-describedby={
                              errors.mobile && touched.mobile
                                ? 'error-mobile'
                                : undefined
                            }
                            className={inputClass('mobile')}
                          />
                          {errors.mobile && touched.mobile && (
                            <p
                              id="error-mobile"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#103D30]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#145A43]" />
                              {errors.mobile}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        {/* Email Address */}
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-[0.86rem] font-semibold text-[#103D30]"
                          >
                            Email address <span className="text-[#145A43]">*</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.email && touched.email)}
                            aria-describedby={
                              errors.email && touched.email
                                ? 'error-email'
                                : undefined
                            }
                            className={inputClass('email')}
                          />
                          {errors.email && touched.email && (
                            <p
                              id="error-email"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#103D30]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#145A43]" />
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Service of Interest */}
                        <div>
                          <label
                            htmlFor="contact-service"
                            className="mb-1.5 block text-[0.86rem] font-semibold text-[#103D30]"
                          >
                            Service of interest <span className="text-[#145A43]">*</span>
                          </label>
                          <select
                            id="contact-service"
                            name="service"
                            value={values.service}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${inputClass('service')} cursor-pointer`}
                          >
                            {SERVICE_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-[0.86rem] font-semibold text-[#103D30]"
                        >
                          Message <span className="text-[#145A43]">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          placeholder="Tell us how we can assist you or which service you are enquiring about..."
                          value={values.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.message && touched.message)}
                          aria-describedby={
                            errors.message && touched.message
                              ? 'error-message'
                              : undefined
                          }
                          className={`${inputClass('message')} resize-y`}
                        />
                        {errors.message && touched.message && (
                          <p
                            id="error-message"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-medium text-[#103D30]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#145A43]" />
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Honest server/network notice in calm forest-sage styling (NO red!) */}
                      {status === 'error' && feedbackMessage && (
                        <div
                          role="alert"
                          className="rounded-[14px] border border-[#103D30]/25 bg-[#F1F6F2] p-4 text-[0.86rem] leading-[1.6] text-[#103D30]"
                        >
                          <div className="flex items-start gap-2.5">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#145A43]"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-semibold">Unable to send right now</p>
                              <p className="mt-0.5 text-[#4E5F55]">{feedbackMessage}</p>
                              <div className="mt-2.5 flex flex-wrap gap-3 text-[0.82rem] font-semibold">
                                <a
                                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                                    `RailEase Enquiry: ${values.service}`
                                  )}`}
                                  className="link-underline text-[#145A43]"
                                >
                                  Email {COMPANY_INFO.email}
                                </a>
                                <a
                                  href={`tel:${COMPANY_INFO.phoneHref}`}
                                  className="link-underline text-[#145A43]"
                                >
                                  Call {COMPANY_INFO.phoneDisplay}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[0.78rem] text-[#66756C]">
                          Protected with basic spam filtering &amp; server validation.
                        </p>
                        <Button
                          type="submit"
                          size="lg"
                          disabled={status === 'submitting'}
                          className="w-full sm:w-auto"
                        >
                          {status === 'submitting' ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Submit Enquiry
                              <Send
                                className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
