import React, { useEffect, useRef } from 'react';
import { PRODUCT_URL } from '../../lib/anim';

/**
 * Small floating glass cards on the hero. They are plain DOM, so they stay
 * perfectly sharp and the page background stays fully plain.
 */
const cards = [
  'GST reconciliation',
  'TDS reconciliation',
  'Form 3CD',
  'Schedule III',
  'Trial balance',
];

const HeroFloatCards: React.FC = () => (
  <div className="hero-float-backdrop" aria-hidden="true">
    {cards.map((label, i) => (
      <div key={label} className={`hero-float-card hero-float-card-${i + 1}`}>
        {label}
      </div>
    ))}
    <a
      href={PRODUCT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="hero-float-link"
    >
      Explore Rapt XI
    </a>
  </div>
);

export default HeroFloatCards;
export { HeroFloatCards as GlassStage };
