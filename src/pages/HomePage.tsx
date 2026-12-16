import {ArrowRight} from 'lucide-react';
import {SafeImage} from '../components/SafeImage';
import {COLLECTION_CARDS, IMAGES, RUG_PRODUCTS} from '../data/catalog';
import type {CollectionCategory, PageRoute, QuotePrefill, RugProduct} from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: CollectionCategory | 'All') => void;
  onSelectProduct: (product: RugProduct) => void;
  onEnquireQuote: (prefill?: QuotePrefill) => void;
}

const LIFESTYLE_SPACES = [
  {
    title: 'Living Spaces',
    caption: 'Contoured modern wool rugs bringing calm architectural warmth to living rooms.',
    image: IMAGES.minimalistLiving,
  },
  {
    title: 'Private Bedrooms',
    caption: 'Softly gradated ombre textures woven for serene underfoot comfort.',
    image: IMAGES.bedroomWool,
  },
  {
    title: 'Hospitality & Suites',
    caption: 'Custom medallion runners and suite carpets tailored for boutique hotels and corridors.',
    image: IMAGES.hospitalitySuite,
  },
];

export function HomePage({
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onEnquireQuote,
}: HomePageProps) {
  const featuredProducts = RUG_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative overflow-hidden bg-[#1A1918]">
        <div className="relative h-[540px] w-full sm:h-[640px] lg:h-[700px]">
          <SafeImage
            src={IMAGES.heroLiving}
            alt="Handcrafted ORNEXA wool area rug styled inside a sunlit luxury living room"
            className="h-full w-full object-cover"
            fallbackLabel="ORNEXA — Crafted With Care"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10"
          />

          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
              <div className="max-w-2xl text-white">
                <h1 className="font-serif text-[clamp(2.35rem,4.5vw,4.1rem)] font-medium leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                  RUGS THAT DEFINE YOUR SPACE
                </h1>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
                  Discover thoughtfully crafted rugs and carpets that bring warmth, character and
                  timeless elegance to every space.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('All');
                      onNavigate('collections');
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2.5 bg-white px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] transition-colors duration-200 hover:bg-[#F6F4F0]"
                  >
                    <span>EXPLORE COLLECTIONS</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquireQuote()}
                    className="inline-flex min-h-[46px] items-center justify-center border border-white/80 px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors duration-200 hover:bg-white/15"
                  >
                    ENQUIRE NOW
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Lifestyle Spaces Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {LIFESTYLE_SPACES.map((space) => (
            <figure key={space.title} className="group">
              <div className="aspect-[4/3] overflow-hidden bg-[#F6F4F0]">
                <SafeImage
                  src={space.image}
                  alt={space.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4">
                <h2 className="font-serif text-2xl font-medium text-[#1A1918]">{space.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#66615B]">{space.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 3. Shop By Collection (All 13 Collections) */}
      <section className="bg-[#F6F4F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1A1918] sm:text-4xl">
                Shop By Collection
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#66615B]">
                Thirteen thoughtfully curated rug and carpet collections spanning classic craft,
                contemporary minimalism, natural fibres, and custom hospitality interiors.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onNavigate('collections');
              }}
              className="inline-flex min-h-[40px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTION_CARDS.map((col, idx) => (
              <article
                key={col.name}
                className={`group flex flex-col ${
                  idx === 12 ? 'sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(col.name);
                    onNavigate('collections');
                  }}
                  className={`block w-full overflow-hidden bg-white text-left ${
                    idx === 12
                      ? 'aspect-[16/9] lg:col-span-7 lg:aspect-[16/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={col.image}
                    alt={col.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
                <div className={`mt-4 flex flex-col justify-between ${idx === 12 ? 'lg:col-span-5 lg:mt-0' : ''}`}>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#1A1918]">{col.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#66615B]">{col.subtitle}</p>
                  </div>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(col.name);
                        onNavigate('collections');
                      }}
                      className="inline-flex min-h-[38px] items-center gap-2 border border-[#1A1918] px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918] transition-colors hover:bg-[#1A1918] hover:text-white"
                    >
                      <span>View Collection</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Product Catalogue */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1A1918] sm:text-4xl">
              Selected Designs
            </h2>
            <p className="mt-2 text-base text-[#66615B]">
              Signature pieces crafted in wool, cotton, jute, and bespoke contract textures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onNavigate('collections');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 border-b border-[#1A1918] pb-1 text-xs font-medium tracking-[0.12em] uppercase text-[#1A1918] whitespace-nowrap shrink-0 hover:opacity-70"
          >
            <span>Explore All Pieces</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4F0] text-left"
              >
                <SafeImage
                  src={product.galleryImages[0]}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#66615B]">
                    <span>
                      {product.category} &middot; {product.technique}
                    </span>
                    <div className="flex items-center gap-1">
                      {product.colourOptions.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="inline-block h-2.5 w-2.5 rounded-full border border-[#D4CFC7]"
                          style={{backgroundColor: c.hex}}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1A1918]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-[#66615B] transition-colors"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#66615B]">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918] border-b border-[#1A1918] pb-0.5 hover:opacity-70"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireQuote({
                        productName: product.name,
                        materialPreference: product.material,
                      })
                    }
                    className="text-xs font-medium tracking-[0.1em] uppercase text-[#66615B] hover:text-[#1A1918]"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Brand Identity Editorial Band (20%) */}
      <section className="bg-[#F6F4F0]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="aspect-[4/3] overflow-hidden lg:col-span-6">
            <SafeImage
              src={IMAGES.closeupTexture}
              alt="Tonal swatches of ORNEXA handloom carpets in chocolate, charcoal, sand beige, olive green, and terracotta"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#1A1918] sm:text-4xl">
              CRAFTED WITH CARE. DESIGNED TO BELONG.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#66615B]">
              We believe a rug is more than a floor covering—it is an essential foundation that
              brings warmth, personality, comfort, and timeless elegance to modern homes, elegant
              interiors, and hospitality spaces.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#1A1918] px-6 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918] transition-colors hover:bg-[#1A1918] hover:text-white"
              >
                <span>Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Understated Trade Enquiry Band (10%) */}
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-medium text-[#1A1918] sm:text-4xl">
          Custom Dimensions &amp; Trade Quotations
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#66615B]">
          Share your preferred designs, material specifications, dimensions, and order quantities
          for a dedicated quotation.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => onEnquireQuote()}
            className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#1A1918] px-8 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#33312F]"
          >
            <span>REQUEST QUOTATION</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
