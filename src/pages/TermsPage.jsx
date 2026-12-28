import { COMPANY } from '../data/siteData';
import PageHero from '../components/PageHero';
import { PageShell } from '../components/MotionPrimitives';

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        badge="Legal Information"
        title="Terms &"
        highlight="Conditions"
        subtitle={`General terms governing quotations, supply, and use of the ${COMPANY.name} website.`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed">
          <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-slate-200 text-sm">
            <strong className="text-[#0B1F4D]">Business:</strong> {COMPANY.name} ({COMPANY.proprietor})
            &nbsp;|&nbsp; <strong className="text-[#0B1F4D]">GSTIN:</strong> {COMPANY.gstin}
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              1. Acceptance of Terms
            </h2>
            <p className="text-sm sm:text-base">
              By accessing this website or placing an order with {COMPANY.name}, you agree to be
              bound by these terms and conditions. All product listings, images, and technical
              highlights are provided for reference and B2B quotation purposes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              2. Quotations, Pricing &amp; Taxes
            </h2>
            <p className="text-sm sm:text-base">
              All quoted prices are exclusive of applicable GST unless specified otherwise in a
              formal proforma invoice issued under GSTIN <strong>{COMPANY.gstin}</strong>. Custom
              control panel pricing depends on final single-line diagrams (SLD), switchgear brand
              selection, and enclosure specifications.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              3. Warranty &amp; Support
            </h2>
            <p className="text-sm sm:text-base">
              Branded components (such as CG Emotron, INVT, Schneider Electric, L&amp;T, Siemens,
              and ABB) carry their respective OEM manufacturer warranties. Damage caused by improper
              installation, voltage surges without protection, or unauthorized modification is not
              covered.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              4. Delivery &amp; Jurisdiction
            </h2>
            <p className="text-sm sm:text-base">
              Dispatch timelines are confirmed at the time of order placement. All transactions and
              disputes are subject to Ghaziabad, Uttar Pradesh jurisdiction.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0B1F4D] mb-2">
              5. Contact Details
            </h2>
            <p className="text-sm sm:text-base">
              {COMPANY.address} — Phone: <strong>{COMPANY.primaryPhoneFormatted}</strong>,{' '}
              <strong>{COMPANY.secondaryPhoneFormatted}</strong>.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
