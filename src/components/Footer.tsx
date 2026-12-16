import {BrandLogo} from './BrandLogo';
import type {PageRoute} from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCatalogueAll: () => void;
}

export function Footer({onNavigate, onOpenCatalogueAll}: FooterProps) {
  return (
    <footer className="border-t border-[#E5E1D8] bg-[#F6F4F0] text-[#1A1918]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="ORNEXA Home"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <BrandLogo variant="lockup" className="w-40" />
            </a>
            <p className="font-serif text-lg italic text-[#4A4640]">
              Crafted with Care. Designed to Belong.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#66615B]">
              Thoughtfully crafted rugs and carpets bringing warmth, character, and timeless elegance
              to residential, commercial, and hospitality interiors.
            </p>
            <div className="pt-2 space-y-1.5 text-sm text-[#4A4640]">
              <p>
                <a
                  href="mailto:ornexarugs@gmail.com"
                  className="hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-4 transition-colors"
                >
                  ornexarugs@gmail.com
                </a>
              </p>
              <div className="space-y-1 text-xs text-[#4A4640] tabular-nums">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <a
                    href="tel:+919619001111"
                    className="text-sm font-medium hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-4 transition-colors"
                  >
                    +91 9619001111
                  </a>
                  <span className="text-[#8A8177]">
                    (
                    <a
                      href="tel:+919619001111"
                      className="hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-2"
                    >
                      Call
                    </a>
                    {' · '}
                    <a
                      href="https://wa.me/919619001111?text=Hello%20ORNEXA%2C%20I%20would%20like%20to%20discuss%20an%20enquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-2"
                    >
                      WhatsApp
                    </a>
                    )
                  </span>
                </p>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <a
                    href="tel:+919115156666"
                    className="text-sm font-medium hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-4 transition-colors"
                  >
                    +91 9115156666
                  </a>
                  <span className="text-[#8A8177]">
                    (
                    <a
                      href="tel:+919115156666"
                      className="hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-2"
                    >
                      Call
                    </a>
                    {' · '}
                    <a
                      href="https://wa.me/919115156666?text=Hello%20ORNEXA%2C%20I%20would%20like%20to%20discuss%20an%20enquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1A1918] underline decoration-[#D4CFC7] underline-offset-2"
                    >
                      WhatsApp
                    </a>
                    )
                  </span>
                </p>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#66615B]">
                Acharaya Commercial Complex, 2nd Floor, Office No. 225, Near ICICI Bank, Chembur,
                Mumbai 400074, India
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#1A1918]">
                Collections
              </h2>
              <ul className="space-y-2.5 text-sm text-[#66615B]">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#collections"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCatalogueAll();
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    All Collections
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('about');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#1A1918]">
                Enquiries
              </h2>
              <ul className="space-y-2.5 text-sm text-[#66615B]">
                <li>
                  <a
                    href="#quote"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('quote');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Request a Quote
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h2 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#1A1918]">
                Legal
              </h2>
              <ul className="space-y-2.5 text-sm text-[#66615B]">
                <li>
                  <a
                    href="#privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('privacy');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#terms"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('terms');
                    }}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Terms and Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#E5E1D8] pt-8 text-xs text-[#66615B] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} ORNEXA. All rights reserved.</p>
          <p>Crafted with Care. Designed to Belong.</p>
        </div>
      </div>
    </footer>
  );
}
