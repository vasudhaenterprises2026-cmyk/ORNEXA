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
              className="inline-block font-serif text-2xl font-semibold tracking-[0.16em] text-[#1A1918] hover:text-[#66615B] transition-colors"
            >
              ORNEXA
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
              <p className="max-w-sm text-xs leading-relaxed text-[#66615B]">
                Acharaya Complex, 2nd Floor, ICICI Bank, Chembur, Mumbai 400072, India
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
          <p>International Rug &amp; Carpet Collection Showcase</p>
        </div>

        {/* Discreet Origin & Distribution Notice at the Very Bottom */}
        <div className="mt-6 border-t border-[#EAE7E0] pt-5 text-[11px] leading-relaxed text-[#8A8177]">
          <p>Manufactured in Bhadohi, Uttar Pradesh, India.</p>
          <p>Distribution Company: ONKAR WORLD TRADE LLP, India.</p>
        </div>
      </div>
    </footer>
  );
}
