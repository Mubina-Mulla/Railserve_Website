import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Building2,
  Check,
  Copy,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PREMIUM_EASE, Reveal } from '../components/Reveal';
import { COMPANY_INFO, services } from '../data/services';

const SERVICE_OPTIONS = [
  { value: 'General Enquiry', label: 'General Enquiry (Optional)' },
  ...services.map((s) => ({
    value: s.title,
    label: `${s.title} (Coming Soon)`,
  })),
];

const VALID_SERVICE_VALUES = new Set(SERVICE_OPTIONS.map((o) => o.value));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,18}$/;

function validateForm(values) {
  const errors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }

  const mobile = values.mobile.trim();
  const email = values.email.trim();
  const hasMobile = mobile.length > 0;
  const hasEmail = email.length > 0;

  if (!hasMobile && !hasEmail) {
    errors.contact = 'Please enter either your mobile number or email address.';
  } else {
    if (hasMobile && (!PHONE_REGEX.test(mobile) || mobile.replace(/\D/g, '').length < 8)) {
      errors.mobile = 'Please enter a valid mobile number.';
    }
    if (hasEmail && !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!values.consent) {
    errors.consent = 'Please confirm consent to our Privacy Policy before submitting.';
  }

  return errors;
}

export default function Contact({ preselectedService = '' }) {
  const initialService = VALID_SERVICE_VALUES.has(preselectedService)
    ? preselectedService
    : 'General Enquiry';

  const [values, setValues] = useState({
    fullName: '',
    mobile: '',
    email: '',
    service: initialService,
    message: '',
    consent: false,
    website: '', // honeypot spam protection
  });
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    if (preselectedService && VALID_SERVICE_VALUES.has(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    const next = { ...values, [name]: type === 'checkbox' ? checked : value };
    setValues(next);
    if (touched[name] || name === 'mobile' || name === 'email' || name === 'consent') {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name],
        contact: name === 'mobile' || name === 'email' ? nextErrors.contact : prev.contact,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({
      ...prev,
      [name]: nextErrors[name],
      contact: name === 'mobile' || name === 'email' ? nextErrors.contact : prev.contact,
    }));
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
      consent: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const focusId = firstKey === 'contact' ? 'contact-mobile' : `contact-${firstKey}`;
      document.getElementById(focusId)?.focus();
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
          consent: values.consent,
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
        setFeedbackMessage(COMPANY_INFO.enquirySuccessMessage);
        return;
      }

      if (payload?.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      setStatus('error');
      setFeedbackMessage(
        payload?.error ||
        `We couldn't submit your enquiry automatically right now. Please email ${COMPANY_INFO.email} or call ${COMPANY_INFO.phoneDisplay}.`
      );
    } catch {
      setStatus('error');
      setFeedbackMessage(
        `Connection interrupted or enquiry service is not active yet. Please email ${COMPANY_INFO.email} or call ${COMPANY_INFO.phoneDisplay}.`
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
      consent: false,
      website: '',
    });
    setErrors({});
    setTouched({});
    setStatus('idle');
    setFeedbackMessage('');
    setFormStartedAt(Date.now());
  };

  const inputClass = (hasErr) =>
    `w-full rounded-[8px] border bg-white px-4 py-2.5 text-[16px] text-[#1A1C19] placeholder:text-[#4B524A] transition-colors focus:outline-none focus:ring-1 ${hasErr
      ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]'
      : 'border-[#DEDAD0] focus:border-[#0E5A1E] focus:ring-[#0E5A1E]'
    }`;

  return (
    <section
      id="contact"
      className="flex min-h-[calc(100svh-73px)] items-center border-t border-[#DEDAD0] bg-[#FAF7F0] py-12 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12">
        {/* Left: Contact Information */}
        <Reveal className="flex flex-col gap-4 lg:col-span-5">
          <span className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#C81E1E]">
            Contact Us
          </span>
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.2px] text-[#1A1C19] text-balance md:text-[36px] md:leading-[44px]">
            Send an Enquiry
          </h2>
          <p className="text-[16px] leading-[24px] text-[#4B524A] text-pretty">
            Koi sawaal hai? Humse baat karein. Have questions about RailEase’s
            upcoming services? Reach out to our team.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            {/* Phone */}
            <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#DEDAD0] bg-white p-4">
              <a
                href={`tel:${COMPANY_INFO.phoneHref}`}
                className="flex min-w-0 items-center gap-4"
              >
                <Phone className="h-6 w-6 shrink-0 text-[#0E5A1E]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[12px] font-semibold text-[#4B524A]">
                    Phone
                  </span>
                  <span className="tabular-nums truncate text-[16px] text-[#1A1C19]">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.phoneDisplay, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#DEDAD0] bg-[#FAF7F0] text-[#0E5A1E] transition-colors hover:bg-[#FEE2E2] hover:text-[#991B1B]"
              >
                {copiedField === 'phone' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Email */}
            <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#DEDAD0] bg-white p-4">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex min-w-0 items-center gap-4"
              >
                <Mail className="h-6 w-6 shrink-0 text-[#0E5A1E]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[12px] font-semibold text-[#4B524A]">
                    Email
                  </span>
                  <span className="truncate text-[16px] text-[#1A1C19]">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#DEDAD0] bg-[#FAF7F0] text-[#0E5A1E] transition-colors hover:bg-[#FEE2E2] hover:text-[#991B1B]"
              >
                {copiedField === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Company */}
            <div className="flex items-center gap-4 rounded-[12px] border border-[#DEDAD0] bg-white p-4">
              <Building2 className="h-6 w-6 shrink-0 text-[#0E5A1E]" aria-hidden="true" />
              <div>
                <span className="block text-[12px] font-semibold text-[#4B524A]">
                  Company
                </span>
                <span className="text-[16px] text-[#1A1C19]">
                  {COMPANY_INFO.legalName}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: General Enquiry Form Card */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-[12px] border border-[#DEDAD0] bg-white p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: PREMIUM_EASE }}
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0E5A1E] text-white">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[22px] font-semibold text-[#1A1C19]">
                    Enquiry Received
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-[24px] text-[#4B524A]">
                    {feedbackMessage}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-[8px] border border-[#DEDAD0] bg-[#FAF7F0] px-5 py-2.5 text-[14px] font-semibold text-[#0E5A1E] hover:bg-[#F1EFE9]"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-4"
                >
                  {/* Hidden honeypot */}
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

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold tracking-[0.4px] text-[#1A1C19]">
                        Full Name <span className="text-[#C81E1E]">*</span>
                      </span>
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
                        className={inputClass(Boolean(errors.fullName && touched.fullName))}
                      />
                      {errors.fullName && touched.fullName && (
                        <span role="alert" className="text-[12px] font-semibold text-[#93000A]">
                          {errors.fullName}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold tracking-[0.4px] text-[#1A1C19]">
                        Service Interest <span className="font-normal text-[#4B524A]">(Optional)</span>
                      </span>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`${inputClass(false)} cursor-pointer`}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold tracking-[0.4px] text-[#1A1C19]">
                        Mobile Number <span className="font-normal text-[#4B524A]">(or Email)</span>
                      </span>
                      <div className="relative flex items-center">
                        <Phone
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-[#4B524A]"
                        />
                        <input
                          id="contact-mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={values.mobile}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(
                            (errors.mobile && touched.mobile) || (errors.contact && touched.mobile)
                          )}
                          className={`${inputClass(
                            Boolean((errors.mobile && touched.mobile) || (errors.contact && touched.mobile))
                          )} tabular-nums pl-10`}
                        />
                      </div>
                      {errors.mobile && touched.mobile && (
                        <span role="alert" className="text-[12px] font-semibold text-[#93000A]">
                          {errors.mobile}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-semibold tracking-[0.4px] text-[#1A1C19]">
                        Email Address <span className="font-normal text-[#4B524A]">(or Mobile)</span>
                      </span>
                      <div className="relative flex items-center">
                        <Mail
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-[#4B524A]"
                        />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(
                            (errors.email && touched.email) || (errors.contact && touched.email)
                          )}
                          className={`${inputClass(
                            Boolean((errors.email && touched.email) || (errors.contact && touched.email))
                          )} pl-10`}
                        />
                      </div>
                      {errors.email && touched.email && (
                        <span role="alert" className="text-[12px] font-semibold text-[#93000A]">
                          {errors.email}
                        </span>
                      )}
                    </label>
                  </div>
                  {errors.contact && (touched.mobile || touched.email) && (
                    <p role="alert" className="-mt-2 text-[12px] font-semibold text-[#93000A]">
                      {errors.contact}
                    </p>
                  )}

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold tracking-[0.4px] text-[#1A1C19]">
                      Message <span className="font-normal text-[#4B524A]">(Optional)</span>
                    </span>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Write your general question here (no PNR, payment, or medical details)..."
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={inputClass(false)}
                    />
                  </label>

                  {/* Required Consent Checkbox + Privacy Policy Link */}
                  <div className="rounded-[8px] border border-[#DEDAD0] bg-[#FAF7F0] p-3.5">
                    <label className="flex cursor-pointer items-start gap-2.5">
                      <input
                        id="contact-consent"
                        name="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.consent && touched.consent)}
                        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#6E736C] text-[#0E5A1E] focus:ring-[#0E5A1E]"
                      />
                      <span className="text-[13px] leading-[19px] text-[#1A1C19]">
                        I agree that RailEase may use my contact details only to
                        respond to this general enquiry, in accordance with the{' '}
                        <Link
                          to="/privacy-policy"
                          className="font-semibold text-[#0E5A1E] underline hover:text-[#0A4215]"
                        >
                          Privacy Policy
                        </Link>
                        . <span className="text-[#C81E1E]">*</span>
                      </span>
                    </label>
                    {errors.consent && touched.consent && (
                      <p role="alert" className="mt-1.5 text-[12px] font-semibold text-[#93000A]">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {status === 'error' && feedbackMessage && (
                    <div
                      role="alert"
                      className="rounded-[8px] border border-[#BA1A1A] bg-[#FFDAD6] p-4 text-[14px] leading-[20px] text-[#93000A]"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <div>
                          <p>{feedbackMessage}</p>
                          <div className="mt-2 flex flex-wrap gap-4 text-[13px] font-semibold">
                            <a
                              href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                                `RailEase Enquiry: ${values.service}`
                              )}`}
                              className="underline"
                            >
                              Email {COMPANY_INFO.email}
                            </a>
                            <a href={`tel:${COMPANY_INFO.phoneHref}`} className="underline">
                              Call {COMPANY_INFO.phoneDisplay}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#0E5A1E] px-6 py-3 text-[14px] font-semibold tracking-[0.2px] text-white transition-colors duration-150 hover:bg-[#0A4215] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5A1E] disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Send Enquiry</span>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
