import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Privacy Policy — ${COMPANY_INFO.brandName}`;
  }, []);

  return (
    <main id="main-content" className="bg-[#FAF7F0] py-16 md:py-20">
      <article className="mx-auto max-w-3xl rounded-[12px] border border-[#DEDAD0] bg-white p-7 shadow-sm sm:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0E5A1E] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <h1 className="mt-6 font-display text-[32px] font-bold tracking-[-0.2px] text-[#1A1C19]">
          Privacy Policy
        </h1>
        <p className="mt-1 text-[13px] font-semibold text-[#991B1B]">
          Pre-Launch Informational Draft — Subject to final review by {COMPANY_INFO.legalName}.
        </p>

        <div className="mt-6 space-y-5 text-[15px] leading-[24px] text-[#1A1C19]">
          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              1. Scope of This Website
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              This website introduces upcoming services planned by{' '}
              {COMPANY_INFO.legalName} ({COMPANY_INFO.brandName}). All listed
              services are currently marked Coming Soon. No active bookings,
              orders, payments, or account logins operate on this site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              2. Information We Collect
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              Through the General Enquiry form, we collect only your name,
              either your mobile number or email address (or both), an optional
              service of interest, an optional message, and your consent. We do
              not collect PNR numbers, train/coach/seat details, payment
              information, prescriptions, medical details, or parcel contents.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              3. How We Use Enquiries
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              Enquiry details are used solely to respond to your question or
              general request regarding RailEase. Submitting an enquiry does not
              create a service booking or confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              4. Contact Us
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              For privacy questions or requests to remove an enquiry, email{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-[#0E5A1E] underline"
              >
                {COMPANY_INFO.email}
              </a>{' '}
              or call{' '}
              <a
                href={`tel:${COMPANY_INFO.phoneHref}`}
                className="font-semibold text-[#0E5A1E] underline"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

