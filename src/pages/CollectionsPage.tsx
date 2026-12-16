import {Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {SafeImage} from '../components/SafeImage';
import {COLLECTION_CATEGORIES, RUG_PRODUCTS} from '../data/catalog';
import type {CollectionCategory, QuotePrefill, RugProduct} from '../types';

interface CollectionsPageProps {
  selectedCategory: CollectionCategory | 'All';
  onSelectCategory: (category: CollectionCategory | 'All') => void;
  onSelectProduct: (product: RugProduct) => void;
  onEnquireQuote: (prefill?: QuotePrefill) => void;
}

export function CollectionsPage({
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onEnquireQuote,
}: CollectionsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return RUG_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory ||
        Boolean(product.categories?.includes(selectedCategory));
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.designCode && product.designCode.toLowerCase().includes(q)) ||
        product.material.toLowerCase().includes(q) ||
        product.technique.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="border-b border-[#E5E1D8] pb-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="font-serif text-[clamp(2.25rem,3.6vw,3.3rem)] font-medium tracking-tight text-[#1A1918]">
              {selectedCategory === 'All' ? 'Collections & Catalogue' : selectedCategory}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#66615B]">
              Explore handcrafted designs across thirteen signature collections, tailored for custom
              dimensions, material preferences, and wholesale enquiries.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="catalogue-search" className="sr-only">
              Search collections and designs
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66615B]"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, material, or weave..."
                className="min-h-[44px] w-full border border-[#D4CFC7] bg-white pl-10 pr-4 text-sm text-[#1A1918] placeholder:text-[#8A8177] focus:border-[#1A1918] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Clean Uncluttered Category Navigation */}
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`min-h-[36px] border-b-2 pb-1 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'All'
                ? 'border-[#1A1918] text-[#1A1918]'
                : 'border-transparent text-[#66615B] hover:text-[#1A1918]'
            }`}
          >
            All ({RUG_PRODUCTS.length})
          </button>
          {COLLECTION_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`min-h-[36px] border-b-2 pb-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#1A1918] text-[#1A1918]'
                    : 'border-transparent text-[#66615B] hover:text-[#1A1918]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Borderless Gallery Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 bg-[#F6F4F0] p-12 text-center">
          <p className="font-serif text-2xl font-medium text-[#1A1918]">No matching designs found</p>
          <p className="mt-2 text-sm text-[#66615B]">
            Reset your filters or request a custom specification tailored to your project.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
              className="min-h-[42px] border border-[#1A1918] px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#1A1918]"
            >
              Show All Collections
            </button>
            <button
              type="button"
              onClick={() =>
                onEnquireQuote({
                  productName: RUG_PRODUCTS[0]?.name || 'Custom Rug Specification',
                  customDesignRequirements: 'Custom design enquiry',
                })
              }
              className="min-h-[42px] bg-[#1A1918] px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] text-white"
            >
              Request a Quote
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4F0] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918]"
              >
                <SafeImage
                  src={product.galleryImages[0]}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs text-[#66615B]">{product.category}</p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#1A1918]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-[#66615B] transition-colors"
                    >
                      {product.name}
                    </button>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#66615B]">
                    {product.shortDescription}
                  </p>

                  <dl className="mt-4 space-y-1.5 border-t border-[#EAE7E0] pt-3.5 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#66615B] shrink-0">Material</dt>
                      <dd className="text-right font-medium text-[#1A1918]">{product.material}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#66615B] shrink-0">Technique</dt>
                      <dd className="text-right font-medium text-[#1A1918]">{product.technique}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#66615B] shrink-0">Available sizes</dt>
                      <dd className="text-right text-[#1A1918]">{product.availableSizes}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#66615B] shrink-0">Available colours</dt>
                      <dd className="flex items-center gap-1.5">
                        {product.colourOptions.map((c) => (
                          <span
                            key={c.name}
                            title={c.name}
                            className="inline-block h-3 w-3 rounded-full border border-[#D4CFC7]"
                            style={{backgroundColor: c.hex}}
                          />
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="min-h-[40px] border border-[#D4CFC7] px-3 py-2 text-xs font-medium tracking-[0.06em] uppercase text-[#1A1918] transition-colors hover:border-[#1A1918]"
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
                    className="min-h-[40px] bg-[#1A1918] px-3 py-2 text-xs font-medium tracking-[0.06em] uppercase text-white transition-colors hover:bg-[#33312F]"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
