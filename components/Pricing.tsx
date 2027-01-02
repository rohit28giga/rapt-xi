import React, { useState } from 'react';
import { Check } from 'lucide-react';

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
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({
    boutique: 0,
    professional: 0,
  });

  const handleOptionChange = (cardId: string, index: number) => {
    setSelectedOptions((prev) => ({ ...prev, [cardId]: index }));
  };

  return (
    <section id="pricing" className="scroll-mt-24 border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="mono-label">Pricing</p>
          <h2 className="h2 mt-3 t-ink">Partner-based pricing</h2>
          <p className="copy mt-4">
            Scale your workflow according to your firm&rsquo;s size and partnership structure.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pricingData.map((card) => {
            const selectedIdx = selectedOptions[card.id] || 0;
            const currentOption = card.options[selectedIdx];
            const hasMultipleOptions = card.options.length > 1;
            const featured = !!card.highlighted;
            const mutedText = featured ? 'text-white/65' : 't-muted';

            return (
              <div
                key={card.id}
                className={`relative flex flex-col rounded-[14px] border p-6 ${
                  featured
                    ? 'border-[#232823] bg-[#141714] text-white'
                    : 'card'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`text-[1.05rem] font-semibold ${featured ? 'text-white' : 't-ink'}`}>
                    {card.name}
                  </h3>
                  {featured && (
                    <span className="rounded-md bg-[var(--accent)] px-2 py-1 text-[0.62rem] font-semibold text-[#111]">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-[1.75rem] font-semibold tracking-[-0.03em] tabular ${
                        featured ? 'text-white' : 't-ink'
                      }`}
                    >
                      {currentOption.price}
                    </span>
                    {currentOption.price.includes('Rs.') && (
                      <span className={`text-[0.75rem] ${mutedText}`}>/year</span>
                    )}
                  </div>
                  <p className={`mono-label mt-1.5 !text-[0.6rem] ${featured ? '!text-white/60' : ''}`}>
                    {currentOption.partners}
                  </p>

                  {hasMultipleOptions && (
                    <div
                      className={`mt-4 flex rounded-lg border p-1 ${
                        featured ? 'border-white/15' : 'border-[var(--line)] bg-[var(--surface-2)]'
                      }`}
                    >
                      {card.options.map((option, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleOptionChange(card.id, oIdx)}
                          aria-pressed={selectedIdx === oIdx}
                          className={`flex-1 rounded-md px-1 py-1.5 text-[0.66rem] font-semibold ${
                            selectedIdx === oIdx
                              ? 'bg-[var(--accent)] text-[#111]'
                              : featured
                                ? 'text-white/65 hover:text-white'
                                : 't-muted hover:text-[var(--ink)]'
                          }`}
                        >
                          {option.label.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <ul className="mt-6 flex-grow space-y-2.5">
                  {card.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2 text-[0.82rem] leading-snug ${
                        featured ? 'text-white/80' : 't-muted'
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${featured ? 'text-[var(--accent)]' : 't-ink'}`}
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onNavigate?.('/contact')}
                  className={`${featured ? 'btn-primary' : 'btn-secondary'} mt-7 w-full`}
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
