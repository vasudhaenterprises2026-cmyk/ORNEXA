interface BrandLogoProps {
  variant?: 'navbar' | 'lockup';
  className?: string;
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/ornexa_logo_eb8422f9.jpeg';

export function BrandLogo({variant = 'navbar', className = ''}: BrandLogoProps) {
  if (variant === 'lockup') {
    return (
      <span
        className={`relative block aspect-[13/10] w-44 overflow-hidden select-none ${className}`}
      >
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="ORNEXA Rugs & Carpets official logo"
          className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-90 grayscale contrast-[1.8] brightness-[1.18] mix-blend-multiply"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative block h-11 w-11 shrink-0 overflow-hidden">
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="ORNEXA official woven emblem"
          className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[306%] max-w-none -translate-x-1/2 -translate-y-[39.9%] opacity-90 grayscale contrast-[1.8] brightness-[1.18] mix-blend-multiply"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[21px] font-medium tracking-[0.18em] text-[#1A1918]">
          ORNEXA
        </span>
        <span className="mt-1 text-[8.5px] font-medium tracking-[0.28em] uppercase text-[#4A4640]">
          Rugs &amp; Carpets
        </span>
      </span>
    </span>
  );
}
