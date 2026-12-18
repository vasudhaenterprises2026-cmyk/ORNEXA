import {AlertCircle, ArrowRight, Check, CheckCircle2, Copy, MessageSquare, Phone} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {BrandLogo} from '../components/BrandLogo';
import type {PageRoute} from '../types';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface PublicConfig {
  businessEmailDisplay: string;
  officeAddressDisplay: string;
  phoneNumbersDisplay: string;
}

export function ContactPage({onNavigate}: ContactPageProps) {
  const [config, setConfig] = useState<PublicConfig>({
    businessEmailDisplay: 'ornexarugs@gmail.com',
    officeAddressDisplay:
      'Acharaya Commercial Complex, 2nd Floor, Office No. 225, Near ICICI Bank, Chembur, Mumbai 400074, India',
    phoneNumbersDisplay: '9619001111 / 9115156666',
  });

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [country, setCountry] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successRef, setSuccessRef] = useState('');
  const [copiedWhatsappDraft, setCopiedWhatsappDraft] = useState(false);

  useEffect(() => {
    fetch('/api/config/public')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.businessEmailDisplay) {
          setConfig((prev) => ({
            businessEmailDisplay: data.businessEmailDisplay || prev.businessEmailDisplay,
            officeAddressDisplay: data.officeAddressDisplay || prev.officeAddressDisplay,
            phoneNumbersDisplay:
              data.phoneNumbersDisplay || data.whatsappDisplay || prev.phoneNumbersDisplay,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      fullName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(businessEmail.trim()) ||
      country.trim().length < 2 ||
      subject.trim().length < 3 ||
      message.trim().length < 10
    ) {
      setErrorMsg('Please fill in all required fields with a valid email and message.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName,
          companyName,
          businessEmail,
          country,
          subject,
          message,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setErrorMsg(data?.message || 'Unable to send your message right now. Please try again.');
        return;
      }
      setSuccessRef(String(data.referenceId || 'CONFIRMED'));
      setFullName('');
      setCompanyName('');
      setBusinessEmail('');
      setCountry('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg('Network error: Unable to submit your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappTemplate =
    'Hello ORNEXA, I would like to discuss a rug collection and quotation enquiry.';

  const copyWhatsappTemplate = async () => {
    try {
      await navigator.clipboard.writeText(whatsappTemplate);
      setCopiedWhatsappDraft(true);
      setTimeout(() => setCopiedWhatsappDraft(false), 2500);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="border-b border-[#EAE7E0] pb-10">
        <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.25rem)] font-medium text-[#1A1918]">
          Contact Us
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#66615B]">
          Reach out to ORNEXA &mdash; Manufacturer &amp; Exporter of handcrafted rugs and carpets
          &mdash; for collection catalogues, bespoke project collaborations, or wholesale quotations.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="bg-[#F6F4F0] p-8 space-y-6">
            <dl className="space-y-4 text-sm">
              <div className="border-b border-[#E5E1D8] pb-4">
                <dt className="sr-only">Brand</dt>
                <dd>
                  <BrandLogo variant="lockup" className="w-36" />
                </dd>
              </div>
              <div className="border-b border-[#E5E1D8] pb-3">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#66615B]">
                  Company
                </dt>
                <dd className="mt-1 font-serif text-xl font-medium text-[#1A1918]">
                  Onkar World Trade LLP
                </dd>
                <dd className="mt-0.5 text-xs font-medium tracking-[0.04em] text-[#66615B]">
                  Manufacturer &amp; Exporter
                </dd>
              </div>
              <div className="border-b border-[#E5E1D8] pb-3">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#66615B]">
                  Office Address
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#1A1918]">
                  {config.officeAddressDisplay}
                </dd>
              </div>
              <div className="border-b border-[#E5E1D8] pb-3">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#66615B]">
                  Manufacturing Unit
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#1A1918]">
                  Bhadohi, Uttar Pradesh (UP), 221401, India
                </dd>
              </div>
              <div className="border-b border-[#E5E1D8] pb-3">
                <dt className="text-xs uppercase tracking-[0.08em] text-[#66615B]">
                  Business Email
                </dt>
                <dd className="mt-1 text-sm text-[#1A1918]">
                  <a
                    href={`mailto:${config.businessEmailDisplay}`}
                    className="underline decoration-[#D4CFC7] underline-offset-4 hover:decoration-[#1A1918] transition-colors"
                  >
                    {config.businessEmailDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.08em] text-[#66615B]">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="mt-2 space-y-2.5 text-sm text-[#1A1918] tabular-nums">
                  {config.phoneNumbersDisplay
                    .split('/')
                    .map((num) => num.trim())
                    .filter(Boolean)
                    .map((num) => {
                      const digits = num.replace(/\D/g, '');
                      const e164 = digits.length === 10 ? `91${digits}` : digits;
                      const encodedText = encodeURIComponent(whatsappTemplate);
                      return (
                        <div
                          key={num}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <a
                            href={`tel:+${e164}`}
                            className="font-medium underline decoration-[#D4CFC7] underline-offset-4 hover:decoration-[#1A1918] transition-colors"
                          >
                            +91 {num}
                          </a>
                          <div className="flex items-center gap-3 text-xs">
                            <a
                              href={`tel:+${e164}`}
                              className="inline-flex items-center gap-1 border border-[#D4CFC7] bg-white px-2.5 py-1 text-[#1A1918] transition-colors hover:border-[#1A1918]"
                            >
                              <Phone className="h-3 w-3" aria-hidden="true" />
                              <span>Call</span>
                            </a>
                            <a
                              href={`https://wa.me/${e164}?text=${encodedText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-[#D4CFC7] bg-white px-2.5 py-1 text-[#1A1918] transition-colors hover:border-[#1A1918]"
                            >
                              <MessageSquare className="h-3 w-3" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                </dd>
              </div>
            </dl>

            <div className="bg-white p-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                <MessageSquare className="h-4 w-4 text-[#66615B]" aria-hidden="true" />
                <span>Direct WhatsApp &amp; Quick Enquiry</span>
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#66615B]">
                Start a WhatsApp conversation directly with our office or copy an introductory
                message:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.phoneNumbersDisplay
                  .split('/')
                  .map((num) => num.trim())
                  .filter(Boolean)
                  .map((num) => {
                    const digits = num.replace(/\D/g, '');
                    const e164 = digits.length === 10 ? `91${digits}` : digits;
                    const encodedText = encodeURIComponent(whatsappTemplate);
                    return (
                      <a
                        key={`wa-${num}`}
                        href={`https://wa.me/${e164}?text=${encodedText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#1A1918] bg-[#1A1918] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#33312F]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="tabular-nums">WhatsApp {num}</span>
                      </a>
                    );
                  })}
                <button
                  type="button"
                  onClick={copyWhatsappTemplate}
                  className="inline-flex min-h-[38px] items-center gap-2 border border-[#D4CFC7] px-3.5 py-1.5 text-xs font-medium text-[#1A1918] hover:border-[#1A1918]"
                >
                  {copiedWhatsappDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Enquiry Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#1A1918] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#33312F]"
            >
              <span>Request Quotation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-medium text-[#1A1918]">Send a Message</h2>
          <p className="mt-1.5 text-sm text-[#66615B]">
            Have a question about our collections or custom capabilities? Write to us below.
          </p>

          {successRef && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 bg-[#F6F4F0] p-4 text-sm text-[#1A1918]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A1918]" aria-hidden="true" />
              <div>
                <p className="font-medium">Thank you for contacting ORNEXA.</p>
                <p className="mt-1 text-xs text-[#66615B]">
                  Reference ID: <span className="font-semibold tabular-nums">{successRef}</span>
                </p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 border border-[#8B2E2E] bg-[#FDF2F2] p-4 text-sm text-[#6B1D1D]"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-company" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                  Company Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                  Business Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-country" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                  Country *
                </label>
                <input
                  id="contact-country"
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Collection enquiry, hospitality project, or custom order"
                className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your requirements..."
                className="mt-2 w-full border border-[#D4CFC7] bg-white p-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] items-center justify-center bg-[#1A1918] px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#33312F] disabled:opacity-60"
            >
              {isSubmitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
