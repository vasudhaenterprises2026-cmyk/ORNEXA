import {useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {RUG_PRODUCTS} from './data/catalog';
import {AboutPage} from './pages/AboutPage';
import {CollectionsPage} from './pages/CollectionsPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {LegalPage} from './pages/LegalPages';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {QuotePage} from './pages/QuotePage';
import type {CollectionCategory, PageRoute, QuotePrefill, RugProduct} from './types';

const PAGE_SEO: Record<PageRoute, {title: string; description: string}> = {
  home: {
    title: 'ORNEXA | Rugs That Define Your Space',
    description:
      'Discover thoughtfully crafted rugs and carpets that bring warmth, character and timeless elegance to every space.',
  },
  collections: {
    title: 'Collections & Catalogue | ORNEXA',
    description:
      'Explore Wool, Hand-Knotted, Hand-Tufted, Modern, Traditional, Contemporary, Cotton, Jute, Natural Fibre, Flatweave, Geometric, Custom Rugs and Luxury Hotel Carpets.',
  },
  product: {
    title: 'Product Details | ORNEXA',
    description:
      'Detailed rug specifications, material composition, weave technique, available sizes, and quotation enquiry.',
  },
  about: {
    title: 'About ORNEXA | Crafted With Care. Designed to Belong.',
    description:
      'ORNEXA brings together timeless craftsmanship, thoughtful design, and the beauty of Indian textile traditions.',
  },
  quote: {
    title: 'Request a Quotation | ORNEXA',
    description:
      'Submit your rug and carpet requirements for custom dimensions, material preferences, and bulk wholesale quotations.',
  },
  contact: {
    title: 'Contact Us | ORNEXA',
    description:
      'Connect with ORNEXA for collection catalogues, custom orders, and trade enquiries.',
  },
  privacy: {
    title: 'Privacy Policy | ORNEXA',
    description: 'Privacy policy for ORNEXA website enquiries.',
  },
  terms: {
    title: 'Terms and Conditions | ORNEXA',
    description: 'Terms and conditions for ORNEXA collection showcase and quotation enquiries.',
  },
};

function parseHashRoute(): {page: PageRoute; productSlug?: string} {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return {page: 'home'};
  if (raw.startsWith('product/')) {
    const slug = raw.slice('product/'.length);
    return {page: 'product', productSlug: slug};
  }
  const validPages: PageRoute[] = [
    'home',
    'collections',
    'about',
    'quote',
    'contact',
    'privacy',
    'terms',
  ];
  if (validPages.includes(raw as PageRoute)) {
    return {page: raw as PageRoute};
  }
  return {page: 'home'};
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory | 'All'>('All');
  const [selectedProduct, setSelectedProduct] = useState<RugProduct>(() => {
    if (initial.productSlug) {
      return RUG_PRODUCTS.find((p) => p.slug === initial.productSlug) || RUG_PRODUCTS[0];
    }
    return RUG_PRODUCTS[0];
  });
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      if (next.page === 'product' && next.productSlug) {
        const match = RUG_PRODUCTS.find((p) => p.slug === next.productSlug);
        if (match) setSelectedProduct(match);
      }
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[currentPage];
    document.title =
      currentPage === 'product' ? `${selectedProduct.name} | ORNEXA` : seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        currentPage === 'product' ? selectedProduct.shortDescription : seo.description,
      );
    }
  }, [currentPage, selectedProduct]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = page === 'product' ? `#product/${selectedProduct.slug}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenCatalogueAll = () => {
    setSelectedCategory('All');
    navigate('collections');
  };

  const handleSelectProduct = (product: RugProduct) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.location.hash = `#product/${product.slug}`;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleEnquireQuote = (prefill?: QuotePrefill) => {
    setQuotePrefill(prefill);
    navigate('quote');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1918]">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenCatalogueAll={handleOpenCatalogueAll}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={handleSelectProduct}
            onEnquireQuote={handleEnquireQuote}
          />
        )}

        {currentPage === 'collections' && (
          <CollectionsPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={handleSelectProduct}
            onEnquireQuote={handleEnquireQuote}
          />
        )}

        {currentPage === 'product' && (
          <ProductDetailPage
            key={selectedProduct.id}
            product={selectedProduct}
            onBackToCollections={() => navigate('collections')}
            onEnquireProduct={handleEnquireQuote}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={navigate} onEnquireQuote={handleEnquireQuote} />
        )}

        {currentPage === 'quote' && (
          <QuotePage prefill={quotePrefill} onNavigate={navigate} />
        )}

        {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}

        {currentPage === 'privacy' && <LegalPage mode="privacy" />}

        {currentPage === 'terms' && <LegalPage mode="terms" />}
      </main>

      <Footer onNavigate={navigate} onOpenCatalogueAll={handleOpenCatalogueAll} />
    </div>
  );
}
