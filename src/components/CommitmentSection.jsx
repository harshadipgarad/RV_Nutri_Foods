import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { FlaskConical, ShieldCheck, Crosshair, Zap } from 'lucide-react';

const commitments = [
  {
    id: 1,
    title: 'Quality you can read',
    description: 'Each product page is the place for your ingredient list and directions.',
    icon: <FlaskConical size={32} strokeWidth={1.5} />,
    color: '#FFFFFF',
    textColor: '#15351E'
  },
  {
    id: 2,
    title: 'Made for daily use',
    description: 'Simple formats that are easy to add to your routine.',
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    color: '#FFFFFF',
    textColor: '#15351E',
    border: '1px solid #E4E4E7'
  },
  {
    id: 3,
    title: 'Clear choices',
    description: 'Four clearly named products, each with a single purpose.',
    icon: <Crosshair size={32} strokeWidth={1.5} />,
    color: '#FFFFFF',
    textColor: '#15351E'
  },
  {
    id: 4,
    title: 'Here to help',
    description: 'Questions about a product? Get in touch with our team.',
    icon: <Zap size={32} strokeWidth={1.5} />,
    color: '#FFFFFF',
    textColor: '#15351E',
    border: '1px solid #E4E4E7'
  }
];

const CommitmentCard = ({ commitment }) => {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.2 });

  return (
    <div 
      ref={ref}
      className={`commitment-card reveal-up ${isVisible ? 'is-visible' : ''}`}
      style={{ 
        backgroundColor: commitment.color, 
        color: commitment.textColor,
        border: commitment.border || 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="commitment-icon" style={{ background: commitment.textColor === '#FFFFFF' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }}>
          {commitment.icon}
        </div>
        <h3 className="commitment-title">{commitment.title}</h3>
      </div>
      <p className="commitment-desc">{commitment.description}</p>
    </div>
  );
};

const CommitmentSection = () => {
  return (
    <section className="commitment-section" id="commitment">
      <div className="commitment-container container">
        <div className="commitment-left">
          <div className="commitment-sticky">
            <span className="hero-eyebrow">RV Nutrifoods</span>
            <h2>Our Commitment</h2>
            <p>
              Straightforward supplements for everyday wellbeing.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', color: 'var(--text-primary)' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2v5l-6 11c-.5.9.1 2 1.2 2h13.6c1.1 0 1.7-1.1 1.2-2l-6-11V2" />
                  <path d="M8.5 2h7" />
                  <path d="M5.5 14c1.5-1 3-1 4.5.5s3 1.5 4.5.5 2-1 3-1" />
                  <circle cx="9" cy="17" r="1.5" />
                  <circle cx="14" cy="17" r="1.5" />
                </svg>
                <span style={{ fontWeight: 500, fontSize: '13px', letterSpacing: '0.05em' }}>DAILY ESSENTIALS</span>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <span style={{ fontWeight: 500, fontSize: '13px', letterSpacing: '0.05em' }}>CLEAR PRODUCT NAMES</span>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v4" />
                  <path d="M12 18v4" />
                  <path d="M2 12h4" />
                  <path d="M18 12h4" />
                </svg>
                <span style={{ fontWeight: 500, fontSize: '13px', letterSpacing: '0.05em' }}>EASY TO CHOOSE</span>
              </div>
            </div>
          </div>
        </div>
        <div className="commitment-right">
          {commitments.map(commitment => (
            <CommitmentCard key={commitment.id} commitment={commitment} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommitmentSection;
