import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Brain, Heart, HeartPulse, BatteryWarning, ShieldCheck, Activity } from 'lucide-react';

const AthleteIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/hb-athlete.png" alt="Athlete Icon" className="science-icon-img" style={{ width: '95%', height: '95%', objectFit: 'contain' }} />
  </div>
);

const ProfessionalIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/hb-professional.png" alt="Professional Icon" className="science-icon-img" style={{ width: '95%', height: '95%', objectFit: 'contain' }} />
  </div>
);

const CustomComplexHeartIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
    <Heart size={34} strokeWidth={1.5} color="#C0913A" />
    <Activity size={18} strokeWidth={2} color="#C0913A" style={{ position: 'absolute' }} />
  </div>
);

const StudentIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/hb-student.png" alt="Student Icon" className="science-icon-img" style={{ width: '95%', height: '95%', objectFit: 'contain' }} />
  </div>
);

const CustomHeartPulseIcon = () => (
  <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '1.2px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))' }}>
    <HeartPulse size={32} strokeWidth={1.2} color="#C0913A" />
  </div>
);

const CustomBatteryWarningIcon = () => (
  <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '1.2px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))' }}>
    <BatteryWarning size={32} strokeWidth={1.2} color="#C0913A" />
  </div>
);

const CustomShieldCheckIcon = () => (
  <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '1.2px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))' }}>
    <ShieldCheck size={32} strokeWidth={1.2} color="#C0913A" />
  </div>
);

const HeartBrainPage = ({ goalProducts }) => {
  return (
    <div className="goal-page-wrapper" style={{ background: '#050505', color: 'var(--text-primary)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <style>{`
        .hb-hero-btn-primary {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: rgba(6, 182, 212, 0.1);
          color: #C0913A;
          border: 1px solid #C0913A;
          border-radius: 6px;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.2);
          text-transform: uppercase;
        }
        .hb-hero-btn-primary:hover {
          background-color: rgba(6, 182, 212, 0.2);
          box-shadow: 0 0 40px rgba(6, 182, 212, 0.6), inset 0 0 15px rgba(6, 182, 212, 0.3);
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="goal-hero-section heart-brain-section" style={{ backgroundColor: '#050505', position: 'relative' }}>
        <div className="container goal-custom-hero heart-brain-hero" style={{
          backgroundImage: 'url(/core_omega.jpeg)',
          backgroundSize: 'auto 100%',
          backgroundPosition: 'right bottom',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          zIndex: 2,
          minHeight: '650px',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '4rem',
          paddingBottom: '4rem'
        }}>
          <div className="goal-blend-gradient" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}></div>

          <div className="hero-text-block" style={{ maxWidth: '700px', position: 'relative', zIndex: 3 }}>
            <div style={{ color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Heart & Brain
            </div>
            <h1 style={{ fontSize: '4rem', fontWeight: '600', lineHeight: '1.1', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Sharper Thinking<br />
              Stronger Heart
            </h1>
            <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              High-potency Omega 3 formulas designed to optimize mental clarity, reduce joint inflammation, and support long-term heart health.
            </p>
            <Link to="/shop?goal=Heart+%26+Brain#shop-grid" className="hb-hero-btn-primary">
              Explore Heart & Brain <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE SCIENCE BEHIND */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '2rem', textTransform: 'uppercase' }}>
          THE SCIENCE BEHIND HEART & BRAIN
        </h2>
        <div className="science-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '84px', height: '84px', borderRadius: '50%', overflow: 'hidden' }}>
              <img loading="lazy" src="/hb-brain.png" alt="Brain Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Why It Matters</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Your heart and brain work together every second of the day. Healthy circulation and essential fatty acids are critical for delivering oxygen, supporting cognitive function, and maintaining long-term cardiovascular health.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '84px', height: '84px', borderRadius: '50%', overflow: 'hidden' }}>
              <img loading="lazy" src="/hb-arrow.png" alt="Down Arrow Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>What Depletes It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Poor dietary intake, chronic stress, aging, and intense physical activity can reduce Omega-3 levels and affect heart and brain function.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '84px', height: '84px', borderRadius: '50%', overflow: 'hidden' }}>
              <img loading="lazy" src="/hb-molecule.png" alt="Molecule Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>How RV Nutrifoods Addresses It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                High-potency Omega-3 delivers EPA and DHA to support cardiovascular health, cognitive performance, joint comfort, and a healthy inflammatory response.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. RECOMMENDED PRODUCTS */}
      <section className="container" style={{ paddingTop: '6rem', paddingBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '3rem', textTransform: 'uppercase' }}>
          RECOMMENDED FOR HEART & BRAIN
        </h2>

        <div className="recommended-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

          {/* CORE CARD */}
          {goalProducts.core && (
            <div className="goal-product-card" style={{ background: '#15351E', border: '1px solid rgba(6, 182, 212, 0.4)', borderRadius: '16px', display: 'flex', overflow: 'hidden', boxShadow: '0 10px 40px rgba(6, 182, 212, 0.1)' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.core.image} alt="Core Omega" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '65% center', display: 'block', transform: 'scale(1.3)' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#0891B2', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>LEAD</div>
                  <div style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>CORE</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>OMEGA 3</h3>
                  <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    Maximum potency Omega 3 tailored for professional athletes to crush joint inflammation.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem' }}>
                    {['Joint Protection', 'Cardiovascular Output', 'High EPA/DHA', 'Accelerated Repair'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#C0913A" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.core.id}`} style={{ marginTop: 'auto', color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW CORE OMEGA 3 &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* PRIME CARD */}
          {goalProducts.prime && (
            <div className="goal-product-card" style={{ background: '#F4F4F5', border: '1px solid #E4E4E7', borderRadius: '16px', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.prime.image} alt="Prime Omega" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% center', display: 'block' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#0891B2', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>LEAD</div>
                  <div style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>PRIME</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#111827', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>OMEGA 3</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    Essential Omega 3 fatty acids to support brain health and cognitive focus daily.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: '#4B5563', fontSize: '0.9rem' }}>
                    {['Cognitive Focus', 'Heart Health', 'Daily Wellness', 'Mental Clarity'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#111827" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.prime.id}`} style={{ marginTop: 'auto', color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW PRIME OMEGA 3 &rarr;
                </Link>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 4. WHO IS THIS FOR? */}
      <section className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem', borderTop: '1px solid var(--border-color, rgba(255,255,255,0.05))' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '3rem', textTransform: 'uppercase' }}>
          WHO IS THIS FOR?
        </h2>
        <div className="mobile-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch' }}>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingRight: '1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><AthleteIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Athletes</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Combat joint inflammation and protect cardiovascular output.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><ProfessionalIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Professionals</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Sustain cognitive focus during demanding mental tasks.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><CustomComplexHeartIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Older Adults</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Maintain cardiovascular health and cognitive function as you age.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingLeft: '1.5rem' }}>
            <div style={{ flexShrink: 0 }}><StudentIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Students</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Enhance memory retention and mental clarity.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. BOTTOM CTA SECTION */}
      <section style={{
        backgroundColor: '#EAEAEA',
        position: 'relative',
        borderTop: '1px solid rgba(0,0,0,0.05)'
      }}>
        <div className="container" style={{
          backgroundImage: 'url(/prime_omega.jpeg)',
          backgroundSize: 'auto 100%',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          zIndex: 2,
          minHeight: '500px',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '6rem',
          paddingBottom: '6rem'
        }}>
          {/* Gradient Overlay for Text Readability & Edge Blending */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, #EAEAEA 20%, rgba(234,234,234,0.8) 45%, transparent 65%)',
            pointerEvents: 'none',
            zIndex: 1
          }}></div>

          <div style={{ maxWidth: '500px', position: 'relative', zIndex: 10 }}>
            <h2 style={{ fontSize: '3rem', fontWeight: '800', color: '#1A1A1A', marginBottom: '1rem', lineHeight: '1.1', textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
              POWER WHAT<br />POWERS YOU?
            </h2>
            <p style={{ color: '#4B5563', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Support long-term heart health and cognitive performance with clinically formulated Omega-3.
            </p>
            <Link to="/shop?goal=Heart+%26+Brain#shop-grid" className="hb-hero-btn-primary" style={{ backgroundColor: '#1A1A1A', color: '#FFF' }}>
              Explore Heart & Brain <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HeartBrainPage;
