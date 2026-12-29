import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY_INFO } from '../data/services';

export default function Terms() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Terms & Conditions — ${COMPANY_INFO.brandName}`;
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
          Terms &amp; Conditions
        </h1>
        <p className="mt-1 text-[13px] font-semibold text-[#991B1B]">
          Pre-Launch Informational Draft — Subject to final review by {COMPANY_INFO.legalName}.
        </p>

        <div className="mt-6 space-y-5 text-[15px] leading-[24px] text-[#1A1C19]">
          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              1. Informational Purpose Only
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              All content on {COMPANY_INFO.website} is provided strictly for
              pre-launch awareness and general enquiries.{' '}
              {COMPANY_INFO.preLaunchDisclaimer}
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              2. No Active Bookings or Transactions
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              Nothing on this website constitutes a confirmed booking, order,
              delivery commitment, medical service, pricing offer, or
              reservation. Submitting the General Enquiry form does not create a
              service contract.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              3. Independent Platform Notice
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              RailEase is an independent initiative of {COMPANY_INFO.legalName}.
              Not officially affiliated with Indian Railways or IRCTC.
            </p>
          </section>

          <section>
            <h2 className="font-display text-[20px] font-semibold text-[#0E5A1E]">
              4. Contact
            </h2>
            <p className="mt-1.5 text-[#4B524A]">
              For questions about these terms, reach us at{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-[#0E5A1E] underline"
              >
                {COMPANY_INFO.email}
              </a>{' '}
              or{' '}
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

