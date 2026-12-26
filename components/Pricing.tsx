import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useScene } from '../lib/anim';

interface PricingOption {
  partners: string;
  price: string;
  label: string;
}

interface PricingCardData {
  id: string;
  name: string;
  options: PricingOption[];
  features: string[];
  cta: string;
  highlighted?: boolean;
}

/* Pricing facts are unchanged from the existing site. */
const pricingData: PricingCardData[] = [
  {
    id: 'solo',
    name: 'Solo',
    options: [{ partners: '1 Partner', price: 'Rs. 18,000', label: '1 Partner' }],
    features: ['Full audit workflow automation', 'Unlimited clients', 'Priority support'],
    cta: 'Get Started',
  },
  {
    id: 'boutique',
    name: 'Boutique',
    options: [
      { partners: '2 to 3 Partners', price: 'Rs. 25,000', label: '2-3 Partners' },
      { partners: '4 to 5 Partners', price: 'Rs. 38,000', label: '4-5 Partners' },
    ],
    features: ['Everything in Solo', 'Multi-partner collaboration', 'Advanced reconciliations'],
    cta: 'Get Started',
    highlighted: true,
  },
  {
    id: 'professional',
    name: 'Professional',
    options: [
      { partners: '6 to 10 Partners', price: 'Rs. 72,000', label: '6-10 Partners' },
      { partners: '11 to 20 Partners', price: 'Rs. 1,00,000', label: '11-20 Partners' },
    ],
    features: ['Everything in Boutique', 'Complete compliance suite', 'Dedicated onboarding'],
    cta: 'Get Started',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    options: [{ partners: '21+ Partners', price: 'Custom Pricing', label: '21+ Partners' }],
    features: ['Everything in Professional', 'Custom workflows', 'White-glove support'],
    cta: 'Contact Sales',
  },
];

interface PricingProps {
  onNavigate?: (path: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLElement>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({
    boutique: 0,
    professional: 0,
  });

  useScene(rootRef, (g, _ST, root) => {
    const tl = g.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 55%', scrub: 0.7 },
    });
    tl.fromTo(
      root.querySelectorAll('.price-card'),
      { y: 26, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.09, duration: 0.32, ease: 'power2.out' },
      0,
    );
  });

  const handleOptionChange = (cardId: string, index: number) => {
    setSelectedOptions((prev) => ({ ...prev, [cardId]: index }));
  };

  return (
    <section id="pricing" ref={rootRef} className="relative scroll-mt-28 py-20 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-label inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[var(--ink)] opacity-30" />
            Pricing
          </span>
          <h2 className="h2 mt-4 t-ink">Partner-based pricing</h2>
          <p className="copy mx-auto mt-4 max-w-xl">
            Scale your AI workforce according to your firm&rsquo;s size and partnership structure.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4 md:mt-14">
          {pricingData.map((card) => {
            const selectedIdx = selectedOptions[card.id] || 0;
            const currentOption = card.options[selectedIdx];
            const hasMultipleOptions = card.options.length > 1;
            const featured = !!card.highlighted;

            return (
              <div
                key={card.id}
                className={`price-card relative flex flex-col rounded-[28px] p-6 transition-transform duration-500 ${
                  featured ? 'pricing-featured' : 'glass glass-hover'
                }`}
              >
                {featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#111] shadow-[0_8px_20px_-8px_rgba(190,225,20,0.9)]">
                    Most popular
                  </div>
                )}

                <div className="mb-5">
                  <h3 className={`text-[1.15rem] font-bold ${featured ? 'text-white' : 't-ink'}`}>
                    {card.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-4 flex flex-col justify-center">
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-[1.85rem] font-extrabold tracking-tight tabular-nums ${
                          featured ? 'text-white' : 't-ink'
                        }`}
                      >
                        {currentOption.price}
                      </span>
                      {currentOption.price.includes('Rs.') && (
                        <span className={`text-[0.72rem] ${featured ? 'text-white/55' : 't-muted'}`}>
                          /year
                        </span>
                      )}
                    </div>
                    <div className={`mono-label mt-1.5 !text-[0.56rem] ${featured ? '!text-white/50' : ''}`}>
                      {currentOption.partners}
                    </div>
                  </div>

                  {/* Partner selector */}
                  {hasMultipleOptions && (
                    <div
                      className={`mt-4 flex rounded-full border p-1 ${
                        featured ? 'border-white/15 bg-white/5' : 'border-[var(--line)] bg-[var(--chip-bg)]'
                      }`}
                    >
                      {card.options.map((option, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleOptionChange(card.id, oIdx)}
                          aria-pressed={selectedIdx === oIdx}
                          className={`flex-1 rounded-full px-1 py-2 text-[0.62rem] font-bold transition-all duration-300 ${
                            selectedIdx === oIdx
                              ? 'bg-[var(--accent)] text-[#111]'
                              : featured
                                ? 'text-white/60 hover:text-white'
                                : 't-muted hover:text-[var(--ink)]'
                          }`}
                        >
                          {option.label.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mb-7 flex-grow">
                  <ul className="space-y-3">
                    {card.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[0.8rem] leading-snug ${
                          featured ? 'text-white/80' : 't-muted'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            featured ? 'bg-[var(--accent)]' : 'bg-[var(--surface)]'
                          }`}
                        >
                          <Check className={`h-2.5 w-2.5 ${featured ? 'text-[#111]' : 't-ink'}`} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate?.('/contact')}
                  className={featured ? 'btn-primary w-full' : 'btn-ghost w-full'}
                >
                  {card.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
