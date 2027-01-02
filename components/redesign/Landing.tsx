import React from 'react';
import Hero, { IntegrationStrip } from './Hero';
import Capabilities from './Capabilities';
import { HowItWorks, BuiltForFirms, AccuracyControl, FinalCTA } from './Sections';
import { RulesTracePreview } from './ProductPreviews';
import Pricing from '../Pricing';

interface LandingProps {
  onNavigate: (path: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onNavigate }) => (
  <main>
    <Hero onNavigate={onNavigate} />
    <IntegrationStrip />
    <Capabilities />
    <HowItWorks />
    <BuiltForFirms />
    <AccuracyControl Preview={RulesTracePreview} />
    <Pricing onNavigate={onNavigate} />
    <FinalCTA onNavigate={onNavigate} />
  </main>
);

export default Landing;
