import {ArrowRight} from 'lucide-react';
import {SafeImage} from '../components/SafeImage';
import {IMAGES} from '../data/catalog';
import type {PageRoute, QuotePrefill} from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onEnquireQuote: (prefill?: QuotePrefill) => void;
}

const MISSION_POINTS = [
  'Present thoughtfully designed rug and carpet collections.',
  'Build long-term relationships with international buyers.',
  'Offer flexible bulk sourcing and customisation opportunities.',
  'Focus on craftsmanship, product presentation and quality.',
  'Make Indian rug designs accessible to global markets.',
];

const OFFERINGS = [
  {
    title: 'Thoughtful Collections',
    detail: 'A variety of traditional, contemporary, modern and designer-inspired rugs.',
  },
  {
    title: 'Custom Design Opportunities',
    detail:
      'Enquiries for customised patterns, colours, dimensions and materials according to buyer requirements.',
  },
  {
    title: 'Wholesale & Bulk Supply',
    detail:
      'Business enquiries for importers, distributors, retailers, interior designers and hospitality projects.',
  },
  {
    title: 'Global Business Approach',
    detail:
      'Professional communication and coordination for international sourcing and export enquiries.',
  },
];

export function AboutPage({onNavigate, onEnquireQuote}: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Editorial Hero */}
      <section className="bg-[#F6F4F0]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.08] text-[#1A1918] [text-wrap:balance]">
              CRAFTED WITH CARE. DESIGNED TO BELONG.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#66615B] sm:text-lg">
              ORNEXA &ndash; Where Craftsmanship Meets Contemporary Living. Created to bring
              together timeless craftsmanship, thoughtful design, and the beauty of Indian textile
              traditions.
            </p>
          </div>
          <div className="aspect-[4/3] overflow-hidden lg:col-span-6">
            <SafeImage
              src={IMAGES.minimalistLiving}
              alt="ORNEXA contoured green hand-tufted rug inside a serene contemporary living space"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Story & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-serif text-3xl font-medium text-[#1A1918] sm:text-4xl">
              Our Story
            </h2>
            <p className="text-base leading-relaxed text-[#66615B]">
              We believe a rug is more than just a floor covering. It is an essential part of a
              space that adds warmth, personality, comfort and character.
            </p>
            <p className="text-base leading-relaxed text-[#66615B]">
              Inspired by India&rsquo;s rich carpet-making heritage, ORNEXA celebrates the
              artistry, creativity and attention to detail behind beautifully crafted rugs. Our
              collections bring together traditional inspiration and contemporary aesthetics, offering
              designs suited to modern homes, elegant interiors, hospitality spaces and commercial
              projects.
            </p>
            <p className="text-base leading-relaxed text-[#66615B]">
              From classic patterns to modern minimal designs, our focus is on developing
              collections that reflect quality, design versatility and craftsmanship for
              international markets.
            </p>
          </div>

          <div className="flex flex-col justify-between bg-[#F6F4F0] p-8 sm:p-10 lg:col-span-5">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#66615B]">
                Our Vision
              </h3>
              <p className="mt-3 font-serif text-2xl font-medium leading-snug text-[#1A1918]">
                To establish ORNEXA as a recognised international rug and carpet brand,
                connecting Indian craftsmanship with homes and businesses around the world.
              </p>
            </div>

            <div className="mt-8 border-t border-[#E5E1D8] pt-6">
              <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#66615B]">
                Our Craftsmanship
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#66615B]">
                Every rug has a story behind its design, materials and making process. We value the
                skills, techniques and dedication involved in carpet making and aim to present
                products that combine visual appeal with functional elegance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & What We Offer */}
      <section className="bg-[#F6F4F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-medium text-[#1A1918]">Our Mission</h2>
              <ul className="mt-6 divide-y divide-[#E5E1D8] border-y border-[#E5E1D8] text-sm text-[#1A1918]">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="py-4 leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium text-[#1A1918]">What We Offer</h2>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {OFFERINGS.map((item) => (
                  <div key={item.title} className="border-t border-[#D4CFC7] pt-5">
                    <h3 className="font-serif text-xl font-medium text-[#1A1918]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#66615B]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="aspect-[4/3] overflow-hidden lg:col-span-5">
            <SafeImage
              src={IMAGES.bedroomWool}
              alt="Sage meadow ombre fringed rug styled beneath a sunlit minimalist bed"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#1A1918]">
              Our Promise
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#66615B]">
              At ORNEXA, we believe beautiful spaces begin with thoughtful details. Our
              commitment is to connect timeless rug designs, Indian craftsmanship and international
              opportunities through a brand built around quality, creativity and trust.
            </p>
            <p className="mt-5 font-serif text-xl italic text-[#1A1918]">
              ORNEXA — Crafted with Care. Designed to Belong.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#1A1918] px-6 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-white hover:bg-[#33312F]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onEnquireQuote()}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#1A1918] px-6 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1918] hover:bg-[#F6F4F0]"
              >
                Request Quotation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
