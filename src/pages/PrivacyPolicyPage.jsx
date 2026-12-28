import { COMPANY } from '../data/siteData';
import PageHero from '../components/PageHero';
import { PageShell } from '../components/MotionPrimitives';

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        badge="Legal Information"
        title="Privacy"
        highlight="Policy"
        subtitle={`How ${COMPANY.name} handles and protects information shared through our website and inquiry channels.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed">
          <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-slate-200 text-sm">
            <strong className="text-[#0B1F4D]">Effective Date:</strong> December 2026 &nbsp;|&nbsp;
            <strong className="text-[#0B1F4D]">Business Name:</strong> {COMPANY.name} &nbsp;|&nbsp;
            <strong className="text-[#0B1F4D]">GSTIN:</strong> {COMPANY.gstin}
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              1. Information We Collect
            </h2>
            <p className="text-sm sm:text-base">
              When you request a quotation, call us, or submit a form on our website, we may collect
              basic business contact details including your name, phone number, company name, and
              technical product requirements (such as control panel specifications, VFD ratings, or
              material quantities).
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
              <li>To prepare accurate technical quotations and GST invoices.</li>
              <li>To coordinate product dispatch, delivery, and after-sales support.</li>
              <li>To respond to inquiries regarding Electrical Control Panels, AC Drives (VFD), Earthing Rods, and Contactors.</li>
              <li>To improve our catalog, service quality, and customer communication.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              3. Data Security &amp; Sharing
            </h2>
            <p className="text-sm sm:text-base">
              We do not sell, rent, or trade your personal or business contact information to third
              parties. Details are shared solely when necessary to fulfill logistics, warranty
              claims, or legal GST compliance requirements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              4. Contact Regarding Privacy
            </h2>
            <p className="text-sm sm:text-base">
              For any privacy-related questions, please contact <strong>{COMPANY.proprietor}</strong>{' '}
              at <strong>{COMPANY.address}</strong> or call{' '}
              <strong>{COMPANY.primaryPhoneFormatted}</strong> /{' '}
              <strong>{COMPANY.secondaryPhoneFormatted}</strong>.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
