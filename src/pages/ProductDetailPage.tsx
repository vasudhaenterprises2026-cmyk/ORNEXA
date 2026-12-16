import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useState} from 'react';
import {SafeImage} from '../components/SafeImage';
import {WeavePlate} from '../components/WeavePlates';
import type {QuotePrefill, RugProduct} from '../types';

interface ProductDetailPageProps {
  product: RugProduct;
  onBackToCollections: () => void;
  onEnquireProduct: (prefill: QuotePrefill) => void;
}

export function ProductDetailPage({
  product,
  onBackToCollections,
  onEnquireProduct,
}: ProductDetailPageProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizePresets[0] || '');
  const [selectedColour, setSelectedColour] = useState<string>(
    product.colourOptions[0]?.name || '',
  );

  const totalSlides = product.galleryImages.length + 2;

  const handleEnquire = () => {
    onEnquireProduct({
      productName: product.name,
      materialPreference: product.material,
      requiredDimensions: selectedSize,
      customDesignRequirements: selectedColour
        ? `Preferred colourway: ${selectedColour}`
        : undefined,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackToCollections}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#66615B] hover:text-[#1A1918] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Collections</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Multi-Photograph Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4F0]">
            {activeSlideIndex < product.galleryImages.length && (
              <SafeImage
                src={product.galleryImages[activeSlideIndex]}
                alt={`${product.name} photograph ${activeSlideIndex + 1}`}
                className="h-full w-full object-cover"
              />
            )}
            {activeSlideIndex === product.galleryImages.length && (
              <WeavePlate product={product} variant="construction" />
            )}
            {activeSlideIndex === product.galleryImages.length + 1 && (
              <WeavePlate product={product} variant="palette" />
            )}
          </div>

          <div className="grid grid-cols-5 gap-3">
            {product.galleryImages.map((imgSrc, idx) => (
              <button
                key={`${product.id}-img-${idx}`}
                type="button"
                onClick={() => setActiveSlideIndex(idx)}
                className={`aspect-[4/3] overflow-hidden border transition-opacity ${
                  activeSlideIndex === idx
                    ? 'border-[#1A1918] opacity-100'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={imgSrc}
                  alt={`${product.name} view ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => setActiveSlideIndex(product.galleryImages.length)}
              className={`flex aspect-[4/3] flex-col items-center justify-center border bg-[#F6F4F0] p-1 text-center transition-colors ${
                activeSlideIndex === product.galleryImages.length
                  ? 'border-[#1A1918]'
                  : 'border-[#E5E1D8] opacity-75 hover:opacity-100'
              }`}
            >
              <span className="font-serif text-xs font-medium text-[#1A1918] sm:text-sm">
                Weave
              </span>
              <span className="text-[10px] text-[#66615B]">Detail</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSlideIndex(totalSlides - 1)}
              className={`flex aspect-[4/3] flex-col items-center justify-center border bg-[#F6F4F0] p-1 text-center transition-colors ${
                activeSlideIndex === totalSlides - 1
                  ? 'border-[#1A1918]'
                  : 'border-[#E5E1D8] opacity-75 hover:opacity-100'
              }`}
            >
              <span className="font-serif text-xs font-medium text-[#1A1918] sm:text-sm">
                Colours
              </span>
              <span className="text-[10px] text-[#66615B]">Palette</span>
            </button>
          </div>
        </div>

        {/* Right: Specifications & Enquiry Module */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border-b border-[#EAE7E0] pb-6">
            <p className="text-xs tracking-[0.12em] uppercase text-[#66615B]">
              {product.category}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#1A1918] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#66615B]">
              {product.fullDescription}
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918]">
                Available Dimensions
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizePresets.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                      selectedSize === size
                        ? 'border-[#1A1918] bg-[#1A1918] text-white'
                        : 'border-[#D4CFC7] bg-white text-[#1A1918] hover:border-[#1A1918]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#66615B]">{product.availableSizes}</p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918]">
                Available Colours ({selectedColour})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colourOptions.map((colour) => (
                  <button
                    key={colour.name}
                    type="button"
                    onClick={() => setSelectedColour(colour.name)}
                    className={`inline-flex min-h-[38px] items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                      selectedColour === colour.name
                        ? 'border-[#1A1918] bg-[#F6F4F0] font-medium text-[#1A1918]'
                        : 'border-[#E5E1D8] bg-white text-[#66615B] hover:border-[#1A1918]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#D4CFC7]"
                      style={{backgroundColor: colour.hex}}
                      aria-hidden="true"
                    />
                    <span>{colour.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <dl className="divide-y divide-[#EAE7E0] border-y border-[#EAE7E0] text-sm">
            {product.designCode && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#66615B]">Design Reference</dt>
                <dd className="text-right font-medium text-[#1A1918]">{product.designCode}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#66615B]">Material</dt>
              <dd className="text-right font-medium text-[#1A1918]">{product.material}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#66615B]">Technique</dt>
              <dd className="text-right font-medium text-[#1A1918]">{product.technique}</dd>
            </div>
            {product.shapeFormat && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#66615B]">Shape / Format</dt>
                <dd className="text-right font-medium text-[#1A1918]">{product.shapeFormat}</dd>
              </div>
            )}
            {product.edgeFinish && (
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#66615B]">Edge &amp; Border Finish</dt>
                <dd className="text-right font-medium text-[#1A1918]">{product.edgeFinish}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#66615B]">Customisation</dt>
              <dd className="text-right font-medium text-[#1A1918]">
                {product.customisationOptions}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#66615B]">Detailed Specifications &amp; Lead Time</dt>
              <dd className="text-right text-[#1A1918]">{product.technicalDetailsNote}</dd>
            </div>
          </dl>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleEnquire}
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#1A1918] px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors hover:bg-[#33312F]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-center text-xs text-[#66615B]">
              Opens the quotation form with {product.name} automatically selected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
