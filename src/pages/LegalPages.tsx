interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({mode}: LegalPageProps) {
  if (mode === 'privacy') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-8">
        <header className="border-b border-[#EAE7E0] pb-8">
          <h1 className="font-serif text-4xl font-medium text-[#1A1918]">Privacy Policy</h1>
        </header>
        <div className="space-y-6 text-sm leading-relaxed text-[#66615B]">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#1A1918]">
              1. Information Collected
            </h2>
            <p>
              When you submit a quotation enquiry or contact message on the ORNEXA website,
              we collect the contact details and product requirements you voluntarily submit,
              including your name, company name, business email, phone/WhatsApp, country, and
              product preferences.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#1A1918]">
              2. Use of Information
            </h2>
            <p>
              Submitted details are used solely to review your rug and carpet enquiries, prepare
              commercial quotations, and coordinate custom or wholesale discussions.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#1A1918]">
              3. Data Confidentiality
            </h2>
            <p>
              We do not sell, rent, or trade buyer enquiry information to unrelated third parties.
            </p>
          </section>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-8">
      <header className="border-b border-[#EAE7E0] pb-8">
        <h1 className="font-serif text-4xl font-medium text-[#1A1918]">
          Terms and Conditions
        </h1>
      </header>
      <div className="space-y-6 text-sm leading-relaxed text-[#66615B]">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-medium text-[#1A1918]">
            1. Showcase &amp; Enquiry Portal
          </h2>
          <p>
            This website serves as a product showcase and trade quotation portal for ORNEXA
            collections. It does not offer online cart checkout, direct retail pricing, or
            online payment processing.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-medium text-[#1A1918]">
            2. Specifications &amp; Quotations
          </h2>
          <p>
            All product dimensions, material compositions, custom design terms, minimum quantities,
            pricing, and delivery schedules are confirmed individually through formal quotation
            correspondence.
          </p>
        </section>
      </div>
    </article>
  );
}
