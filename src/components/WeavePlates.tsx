import type {RugProduct} from '../types';

interface WeavePlateProps {
  product: RugProduct;
  variant: 'construction' | 'palette';
}

export function WeavePlate({product, variant}: WeavePlateProps) {
  if (variant === 'construction') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F6F4F0] p-6 sm:p-10 text-[#1A1918]">
        <div className="flex items-center justify-between border-b border-[#E5E1D8] pb-4">
          <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#66615B]">
            Weave Structure
          </span>
          <span className="text-xs text-[#66615B]">ORNEXA</span>
        </div>

        <div className="my-auto py-6">
          <svg
            viewBox="0 0 480 220"
            className="mx-auto w-full max-w-md"
            role="img"
            aria-label={`${product.technique} structural diagram`}
          >
            <rect
              x="20"
              y="20"
              width="440"
              height="180"
              fill="#FFFFFF"
              stroke="#E5E1D8"
              strokeWidth="1.5"
            />
            {product.weaveStyle === 'hand-knotted' && (
              <g stroke="#1A1918" strokeWidth="1.5" fill="none">
                {[70, 120, 170, 220, 270, 320, 370, 410].map((x) => (
                  <line key={x} x1={x} y1="36" x2={x} y2="184" stroke="#B7AEA2" strokeWidth="1.2" />
                ))}
                {[95, 145, 195, 245, 295, 345, 390].map((x) => (
                  <g key={x}>
                    <path d={`M ${x - 16} 118 C ${x - 16} 76, ${x + 16} 76, ${x + 16} 118`} />
                    <path d={`M ${x - 8} 118 L ${x - 14} 58`} stroke="#1A1918" strokeWidth="2.5" />
                    <path d={`M ${x + 8} 118 L ${x + 14} 58`} stroke="#8A8177" strokeWidth="2.5" />
                  </g>
                ))}
                <line x1="40" y1="126" x2="440" y2="126" stroke="#66615B" strokeWidth="2" />
                <line x1="40" y1="146" x2="440" y2="146" stroke="#66615B" strokeWidth="2" />
              </g>
            )}
            {product.weaveStyle === 'hand-tufted' && (
              <g fill="none">
                <rect x="44" y="138" width="392" height="14" fill="#E5E1D8" />
                <rect x="44" y="152" width="392" height="12" fill="#1A1918" opacity="0.16" />
                {[66, 94, 122, 150, 178, 206, 234, 262, 290, 318, 346, 374, 402].map((x, idx) => {
                  const pileTop = idx % 3 === 0 ? 74 : 54;
                  return (
                    <path
                      key={x}
                      d={`M ${x - 6} 138 L ${x - 4} ${pileTop} M ${x + 6} 138 L ${x + 4} ${pileTop}`}
                      stroke={idx % 2 === 0 ? '#1A1918' : '#7D756B'}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            )}
            {(product.weaveStyle === 'flatweave' ||
              product.weaveStyle === 'braided-natural' ||
              product.weaveStyle === 'hospitality-custom') && (
              <g fill="none">
                {[60, 100, 140, 180, 220, 260, 300, 340, 380, 420].map((x, i) => (
                  <path
                    key={x}
                    d={`M ${x} 46 Q ${x + (i % 2 === 0 ? 14 : -14)} 110 ${x} 174`}
                    stroke="#B7AEA2"
                    strokeWidth="2.5"
                  />
                ))}
                {[70, 95, 120, 145].map((y, idx) => (
                  <line
                    key={y}
                    x1="44"
                    y1={y}
                    x2="436"
                    y2={y}
                    stroke={idx % 2 === 0 ? '#1A1918' : '#66615B'}
                    strokeWidth="5"
                    strokeDasharray="14 6"
                  />
                ))}
              </g>
            )}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-[#E5E1D8] pt-4 text-xs">
          <div>
            <p className="text-[#66615B]">Technique</p>
            <p className="mt-0.5 font-medium text-[#1A1918]">{product.technique}</p>
          </div>
          <div>
            <p className="text-[#66615B]">Material</p>
            <p className="mt-0.5 font-medium text-[#1A1918]">{product.material}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F6F4F0] p-6 sm:p-10 text-[#1A1918]">
      <div className="flex items-center justify-between border-b border-[#E5E1D8] pb-4">
        <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#66615B]">
          Colourway Palette
        </span>
        <span className="text-xs text-[#66615B]">Custom Dye Matching Available</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-4 py-6">
        {product.colourOptions.map((swatch) => (
          <div
            key={swatch.name}
            className="flex items-center gap-4 bg-white p-3.5"
          >
            <span
              className="h-12 w-12 shrink-0 border border-[#E5E1D8]"
              style={{backgroundColor: swatch.hex}}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-medium text-[#1A1918]">
                {swatch.name}
              </p>
              <p className="text-xs text-[#66615B]">Standard &amp; Custom</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E5E1D8] pt-4 text-xs text-[#66615B]">
        {product.customisationOptions}
      </div>
    </div>
  );
}
