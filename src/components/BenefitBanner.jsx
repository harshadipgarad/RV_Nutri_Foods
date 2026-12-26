import React from 'react';
import { Moon, HeartPulse, ShieldCheck } from 'lucide-react';

const BenefitBanner = () => {
  return (
    <section className="benefit-banner">
      <div className="banner-item">
        <Moon size={34} strokeWidth={1.25} />
        <p>Establish a resilient daily foundation<br/>for optimal biological recovery.</p>
      </div>

      <div className="banner-item">
        <HeartPulse size={34} strokeWidth={1.25} />
        <p>Optimize cardiovascular efficiency<br/>and neurological performance.</p>
      </div>

      <div className="banner-item">
        <ShieldCheck size={34} strokeWidth={1.25} />
        <p>Fortify structural bone density and<br/>enhance immune response mechanisms.</p>
      </div>
    </section>
  );
};

export default BenefitBanner;
