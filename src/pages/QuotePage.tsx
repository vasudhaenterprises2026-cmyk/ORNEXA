import {AlertCircle, CheckCircle2, ChevronDown, ChevronUp} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {RUG_PRODUCTS} from '../data/catalog';
import type {PageRoute, QuotePrefill} from '../types';

interface QuotePageProps {
  prefill?: QuotePrefill;
  onNavigate: (page: PageRoute) => void;
}

interface QuoteFormState {
  buyerName: string;
  companyName: string;
  businessEmail: string;
  phoneWhatsapp: string;
  country: string;
  productName: string;
  requiredQuantity: string;
  requiredDimensions: string;
  materialPreference: string;
  customDesignRequirements: string;
  destinationCountry: string;
  additionalMessage: string;
}

const INITIAL_STATE: QuoteFormState = {
  buyerName: '',
  companyName: '',
  businessEmail: '',
  phoneWhatsapp: '',
  country: '',
  productName: RUG_PRODUCTS[0].name,
  requiredQuantity: '',
  requiredDimensions: '',
  materialPreference: '',
  customDesignRequirements: '',
  destinationCountry: '',
  additionalMessage: '',
};

interface SubmissionResult {
  referenceId: string;
  message: string;
}

export function QuotePage({prefill, onNavigate}: QuotePageProps) {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);
  const [showSheetsGuide, setShowSheetsGuide] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(null);
    setForm((prev) => ({
      ...prev,
      productName: prefill.productName ?? prev.productName,
      materialPreference: prefill.materialPreference ?? prev.materialPreference,
      requiredDimensions: prefill.requiredDimensions ?? prev.requiredDimensions,
      customDesignRequirements:
        prefill.customDesignRequirements ?? prev.customDesignRequirements,
    }));
  }, [prefill]);

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    setForm((prev) => ({...prev, [key]: value}));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.buyerName.trim().length < 2) errors.buyerName = 'Please enter buyer name.';
    if (form.companyName.trim().length < 2) errors.companyName = 'Please enter company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.businessEmail.trim())) {
      errors.businessEmail = 'Please enter a valid business email.';
    }
    if (form.phoneWhatsapp.trim().length < 5) {
      errors.phoneWhatsapp = 'Please enter your phone or WhatsApp number.';
    }
    if (form.country.trim().length < 2) errors.country = 'Please enter your country.';
    if (!form.productName.trim()) errors.productName = 'Please select or enter a product name.';
    if (!form.requiredQuantity.trim()) {
      errors.requiredQuantity = 'Please specify the required quantity.';
    }
    if (form.destinationCountry.trim().length < 2) {
      errors.destinationCountry = 'Please enter the destination country.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitError('Please review the highlighted fields before submitting your quotation request.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors as Record<string, string>);
        }
        setSubmitError(
          data?.message ||
            'Your quotation request could not be delivered. Please verify your entries and try again.',
        );
        return;
      }

      setSubmitted({
        referenceId: String(data.referenceId || ''),
        message:
          data.message ||
          'Thank you for your enquiry. Our ORNEXA trade team will review your requirements and respond shortly.',
      });
    } catch {
      setSubmitError(
        'Network error: Unable to reach the enquiry server. Your quotation request has not been submitted yet.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="bg-[#F6F4F0] p-8 sm:p-12">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#1A1918]" aria-hidden="true" />
            <div>
              <h1 className="font-serif text-3xl font-medium text-[#1A1918]">
                Thank You for Your Enquiry
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#1A1918]">{submitted.message}</p>

              <p className="mt-5 border-y border-[#E5E1D8] py-4 text-sm text-[#66615B]">
                Enquiry Reference ID:{' '}
                <strong className="font-semibold text-[#1A1918] tabular-nums">
                  {submitted.referenceId}
                </strong>
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_STATE);
                  }}
                  className="min-h-[44px] bg-[#1A1918] px-6 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-white hover:bg-[#33312F]"
                >
                  Submit Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="min-h-[44px] border border-[#1A1918] px-6 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918] hover:bg-white"
                >
                  Browse Collections
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="border-b border-[#EAE7E0] pb-8">
        <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.25rem)] font-medium text-[#1A1918]">
          Request a Quotation
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#66615B]">
          Share your preferred rug designs, dimensions, materials, and quantities to receive a
          tailored quotation from ORNEXA.
        </p>

        {prefill?.productName && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-[#F6F4F0] px-5 py-3.5 text-sm">
            <span>
              Selected product:{' '}
              <strong className="font-semibold text-[#1A1918]">{prefill.productName}</strong>
            </span>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  productName: '',
                  materialPreference: '',
                  requiredDimensions: '',
                  customDesignRequirements: '',
                }))
              }
              className="text-xs font-medium uppercase tracking-[0.08em] text-[#66615B] hover:text-[#1A1918]"
            >
              Clear Selection
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-8">
        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-3 border border-[#8B2E2E] bg-[#FDF2F2] p-4 text-sm text-[#6B1D1D]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="buyerName" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Buyer Name *
            </label>
            <input
              id="buyerName"
              type="text"
              required
              value={form.buyerName}
              onChange={(e) => updateField('buyerName', e.target.value)}
              placeholder="Your full name"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.buyerName && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.buyerName}</p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Company Name *
            </label>
            <input
              id="companyName"
              type="text"
              required
              value={form.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              placeholder="Company, studio, or retail group"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.companyName && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.companyName}</p>
            )}
          </div>

          <div>
            <label htmlFor="businessEmail" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Business Email *
            </label>
            <input
              id="businessEmail"
              type="email"
              required
              value={form.businessEmail}
              onChange={(e) => updateField('businessEmail', e.target.value)}
              placeholder="name@company.com"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.businessEmail && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.businessEmail}</p>
            )}
          </div>

          <div>
            <label htmlFor="phoneWhatsapp" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Phone / WhatsApp *
            </label>
            <input
              id="phoneWhatsapp"
              type="tel"
              required
              value={form.phoneWhatsapp}
              onChange={(e) => updateField('phoneWhatsapp', e.target.value)}
              placeholder="Include country code"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.phoneWhatsapp && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.phoneWhatsapp}</p>
            )}
          </div>

          <div>
            <label htmlFor="country" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Country *
            </label>
            <input
              id="country"
              type="text"
              required
              value={form.country}
              onChange={(e) => updateField('country', e.target.value)}
              placeholder="Your country"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.country && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.country}</p>
            )}
          </div>

          <div>
            <label htmlFor="productName" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Product Name *
            </label>
            <input
              id="productName"
              type="text"
              required
              list="ornexa-products"
              value={form.productName}
              onChange={(e) => updateField('productName', e.target.value)}
              placeholder="Select or enter a product name"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            <datalist id="ornexa-products">
              {RUG_PRODUCTS.map((p) => (
                <option key={p.id} value={p.name} />
              ))}
            </datalist>
            {fieldErrors.productName && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.productName}</p>
            )}
          </div>

          <div>
            <label htmlFor="requiredQuantity" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Required Quantity *
            </label>
            <input
              id="requiredQuantity"
              type="text"
              required
              value={form.requiredQuantity}
              onChange={(e) => updateField('requiredQuantity', e.target.value)}
              placeholder="e.g. 50 rugs, 300 sq. meters"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.requiredQuantity && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.requiredQuantity}</p>
            )}
          </div>

          <div>
            <label htmlFor="requiredDimensions" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Required Dimensions
            </label>
            <input
              id="requiredDimensions"
              type="text"
              value={form.requiredDimensions}
              onChange={(e) => updateField('requiredDimensions', e.target.value)}
              placeholder="e.g. 200 x 300 cm, 8x10 ft, Custom"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="materialPreference" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Material Preference
            </label>
            <input
              id="materialPreference"
              type="text"
              value={form.materialPreference}
              onChange={(e) => updateField('materialPreference', e.target.value)}
              placeholder="e.g. Pure Wool, Cotton, Natural Jute"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="destinationCountry" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Destination Country *
            </label>
            <input
              id="destinationCountry"
              type="text"
              required
              value={form.destinationCountry}
              onChange={(e) => updateField('destinationCountry', e.target.value)}
              placeholder="Final delivery country"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
            {fieldErrors.destinationCountry && (
              <p className="mt-1.5 text-xs text-[#8B2E2E]">{fieldErrors.destinationCountry}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="customDesignRequirements" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Custom Design Requirements
            </label>
            <input
              id="customDesignRequirements"
              type="text"
              value={form.customDesignRequirements}
              onChange={(e) => updateField('customDesignRequirements', e.target.value)}
              placeholder="Custom patterns, colour matching, backing, or private label requirements"
              className="mt-2 min-h-[44px] w-full border border-[#D4CFC7] bg-white px-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="additionalMessage" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#1A1918]">
              Additional Message
            </label>
            <textarea
              id="additionalMessage"
              rows={4}
              value={form.additionalMessage}
              onChange={(e) => updateField('additionalMessage', e.target.value)}
              placeholder="Share project timelines, sample requests, or additional notes..."
              className="mt-2 w-full border border-[#D4CFC7] bg-white p-3.5 text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
            />
          </div>
        </div>

        <div className="border-t border-[#EAE7E0] pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[50px] w-full items-center justify-center bg-[#1A1918] px-8 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#33312F] disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? 'SUBMITTING REQUEST...' : 'REQUEST QUOTATION'}
          </button>
        </div>
      </form>

      <div className="mt-12 bg-[#F6F4F0]">
        <button
          type="button"
          onClick={() => setShowSheetsGuide((prev) => !prev)}
          aria-expanded={showSheetsGuide}
          className="flex min-h-[46px] w-full items-center justify-between px-6 py-3.5 text-left text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918]"
        >
          <span>Google Sheets Enquiry Sync Readiness</span>
          {showSheetsGuide ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
        {showSheetsGuide && (
          <div className="border-t border-[#E5E1D8] px-6 py-4 text-sm leading-relaxed text-[#66615B]">
            Submitted quotations are validated and saved directly on the server before confirmation.
            Configure <code className="bg-white px-1.5 py-0.5 text-xs">GOOGLE_SHEETS_WEBHOOK_URL</code>{' '}
            in the server environment to mirror incoming enquiries automatically into Google Sheets.
          </div>
        )}
      </div>
    </div>
  );
}
