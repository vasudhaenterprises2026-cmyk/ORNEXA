import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {BrandLogo} from './BrandLogo';
import type {PageRoute} from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCatalogueAll: () => void;
}

export function Navbar({currentPage, onNavigate, onOpenCatalogueAll}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (page: PageRoute, openAll?: boolean) => {
    setMobileOpen(false);
    if (openAll) {
      onOpenCatalogueAll();
    } else {
      onNavigate(page);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE7E0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('home');
          }}
          aria-label="ORNEXA Home"
          className="whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918]"
        >
          <BrandLogo variant="navbar" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-normal text-[#66615B]"
        >
          {[
            {label: 'Home', page: 'home' as PageRoute, openAll: false},
            {label: 'Collections', page: 'collections' as PageRoute, openAll: true},
            {label: 'About Us', page: 'about' as PageRoute, openAll: false},
            {label: 'Contact', page: 'contact' as PageRoute, openAll: false},
          ].map((item) => {
            const active =
              currentPage === item.page ||
              (item.page === 'collections' && currentPage === 'product');
            return (
              <a
                key={item.label}
                href={`#${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.page, item.openAll);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] ${
                  active ? 'text-[#1A1918] font-medium' : 'text-[#66615B] hover:text-[#1A1918]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#1A1918] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('quote')}
            className="inline-flex min-h-[40px] items-center justify-center bg-[#1A1918] px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#33312F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#E5E1D8] text-[#1A1918] hover:bg-[#F6F4F0]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAE7E0] bg-white px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {[
              {label: 'Home', page: 'home' as PageRoute, openAll: false},
              {label: 'Collections & Catalogue', page: 'collections' as PageRoute, openAll: true},
              {label: 'About Us', page: 'about' as PageRoute, openAll: false},
              {label: 'Contact Us', page: 'contact' as PageRoute, openAll: false},
              {label: 'Request a Quote', page: 'quote' as PageRoute, openAll: false},
            ].map((item) => (
              <a
                key={item.label}
                href={`#${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.page, item.openAll);
                }}
                className={`flex min-h-[44px] items-center px-3 text-sm ${
                  currentPage === item.page
                    ? 'bg-[#F6F4F0] font-medium text-[#1A1918]'
                    : 'text-[#66615B] hover:bg-[#F6F4F0] hover:text-[#1A1918]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
