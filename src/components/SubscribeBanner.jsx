import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const SubscribeBanner = () => {
  return (
    <section className="subscribe-banner mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', backgroundColor: 'var(--bg-primary)', alignItems: 'stretch', minHeight: 'auto' }}>
      <div className="subscribe-text" style={{ padding: 'clamp(1rem, 3vw, 2rem) clamp(3rem, 6vw, 6rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span className="micro-header" style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-primary)' }}></span>
          SUBSCRIBE & SAVE
        </span>
        <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: '400', color: 'var(--text-primary)', margin: '0 0 1.5rem 0', lineHeight: '1.1', letterSpacing: '-0.02em' }}>Systematize Your Protocol</h2>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-primary)', margin: '0 0 2rem 0', opacity: 0.8, lineHeight: '1.4', fontWeight: '400' }}>
          Maintain peak biological baseline.<br />
          One tablet at a time.
        </p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 3rem 0', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: '400', opacity: 0.9 }}>
          <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Check size={20} /> Subscribe for 10% structural discount</li>
          <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Check size={20} /> Uninterrupted supply</li>
          <li style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Check size={20} /> Cancel protocol anytime</li>
        </ul>
        <div className="subscribe-btn-wrapper">
          <Link
            to="/subscribe"
            className="feature-btn"
          >
            GET STARTED
          </Link>
        </div>
      </div>
      <div className="subscribe-image" style={{ width: '100%', height: '100%', backgroundColor: 'transparent', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '1rem', paddingBottom: '2rem' }}>
        <img loading="lazy" src="/core_prime_bundles.jpeg" alt="RV Nutrifoods Subscription Routine" style={{ width: '100%', maxWidth: '500px', height: '100%', maxHeight: '500px', objectFit: 'cover', borderRadius: '16px', boxShadow: 'var(--sub-img-shadow)' }} />
      </div>
    </section>
  );
};

export default SubscribeBanner;
