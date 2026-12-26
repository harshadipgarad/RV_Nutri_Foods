import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Check, ArrowRight, Brain, Zap } from 'lucide-react';

// --- CUSTOM SVGS TO MATCH MOCKUP ---

const CustomBrainIcon = () => (
  <Brain size={56} strokeWidth={1.2} color="#C0913A" />
);

const LightningCircleIcon = () => (
  <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1.2px solid #C0913A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Zap size={38} strokeWidth={1.2} color="#C0913A" />
  </div>
);

const MoleculeIcon = () => (
  <svg width="56" height="56" viewBox="3 2 18 18" fill="none" stroke="#C0913A" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {/* Left Hexagon */}
    <path d="M8 8l2.5 1.5v3L8 14 5.5 12.5v-3L8 8z" />
    {/* Top Right Hexagon */}
    <path d="M16 4l2.5 1.5v3L16 10l-2.5-1.5v-3L16 4z" />
    {/* Bottom Right Hexagon */}
    <path d="M16 14l2.5 1.5v3L16 20l-2.5-1.5v-3L16 14z" />
    {/* Connections */}
    <path d="M10.5 9.5l3-1.5" />
    <path d="M10.5 12.5l3 1.5" />
    <path d="M16 10v4" />
    {/* Inner bonds for realism */}
    <path d="M7 9.5v3" />
    <path d="M15 5.5v3" />
    <path d="M15 15.5v3" />
  </svg>
);

const AthleteIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.4))' }}>
    <img loading="lazy" src="/neon-athlete-half.png" alt="Athlete Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

const ProfessionalIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.4))' }}>
    <img loading="lazy" src="/neon-professional.png" alt="Professional Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

const MoonIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.4))' }}>
    <img loading="lazy" src="/neon-moon.png" alt="Moon Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

const PlaneIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.4))' }}>
    <img loading="lazy" src="/neon-plane.png" alt="Plane Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

// --- COMPONENT ---

const SleepRecoveryPage = ({ goalProducts, addCartItem }) => {
  return (
    <div className="goal-page-wrapper" style={{ background: '#050505', color: 'var(--text-primary)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <style>{`
        .sleep-hero-btn-primary {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: rgba(139, 92, 246, 0.1);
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
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.2);
          text-transform: uppercase;
        }
        .sleep-hero-btn-primary:hover {
          background-color: rgba(139, 92, 246, 0.2);
          box-shadow: 0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 15px rgba(139, 92, 246, 0.3);
        }
      `}</style>


      {/* 1. HERO SECTION */}
      <section className="goal-hero-section sleep-recovery-section" style={{
        backgroundColor: '#050505', // Match the dark theme background
        position: 'relative'
      }}>
        <div className="container goal-custom-hero sleep-recovery-hero" style={{
          backgroundImage: 'url(/core_magnesium.jpeg)',
          backgroundSize: 'auto 100%', // Fit the height perfectly
          backgroundPosition: 'right bottom', // Align to bottom right of container
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          zIndex: 2,
          minHeight: '650px',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '4rem',
          paddingBottom: '4rem'
        }}>
          {/* Deep blend gradient to mix the left side smoothly with the image on the right */}
          <div className="goal-blend-gradient" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}></div>

          <div className="hero-text-block" style={{ maxWidth: '700px', position: 'relative', zIndex: 3 }}>
            <div style={{ color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Sleep & Recovery
            </div>
            <h1 style={{ fontSize: '4rem', fontWeight: '600', lineHeight: '1.1', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Recover Starts<br />
              Tonight
            </h1>
            <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Clinical nutrition designed to support deeper sleep, faster muscle recovery, and a calmer nervous system—so you wake up restored and ready.
            </p>
            <Link to="/shop?goal=Sleep+%26+Recovery#shop-grid" className="sleep-hero-btn-primary">
              Explore Sleep & Recovery <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE SCIENCE BEHIND */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '2rem', textTransform: 'uppercase' }}>
          THE SCIENCE BEHIND SLEEP & RECOVERY
        </h2>
        <div className="science-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.8))' }}>
              <img loading="lazy" src="/neon-brain.png" alt="Brain Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Why It Matters</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Restorative sleep is essential for muscle repair, nervous system recovery, hormone balance, and overall physical performance.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.8))' }}>
              <img loading="lazy" src="/neon-lightning.png" alt="Lightning Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>What Depletes It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Intense training, stress, poor sleep habits, travel, and inadequate nutrition can reduce recovery quality and magnesium levels.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="science-icon-wrapper" style={{ flexShrink: 0, width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.8))' }}>
              <img loading="lazy" src="/neon-molecule.png" alt="Molecule Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>How RV Nutrifoods Addresses It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Bioavailable magnesium supports relaxation, muscle recovery, and healthy sleep cycles, while multivitamin support helps maintain daily nutrient balance.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. RECOMMENDED PRODUCTS */}
      <section className="container" style={{ paddingTop: '6rem', paddingBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '3rem', textTransform: 'uppercase' }}>
          RECOMMENDED FOR SLEEP & RECOVERY
        </h2>

        <div className="recommended-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

          {/* CORE CARD */}
          {goalProducts.core && (
            <div className="goal-product-card" style={{ background: '#15351E', border: '1px solid rgba(139, 92, 246, 0.4)', borderRadius: '16px', display: 'flex', overflow: 'hidden', boxShadow: '0 10px 40px rgba(139, 92, 246, 0.1)' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.core.image} alt="Core Magnesium" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '65% center', display: 'block', transform: 'scale(1.3)' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#15351E', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>LEAD</div>
                  <div style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>CORE</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>MAGNESIUM</h3>
                  <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    High absorption magnesium to support muscle recovery and better sleep.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem' }}>
                    {['Restorative Sleep', 'Muscle Recovery', 'Nervous System Function', 'Post-Training Repair'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#C0913A" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.core.id}`} style={{ marginTop: 'auto', color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW CORE MAGNESIUM &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* PRIME CARD */}
          {goalProducts.prime && (
            <div className="goal-product-card" style={{ background: '#F4F4F5', border: '1px solid #E4E4E7', borderRadius: '16px', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src="/prime_multivitamin.jpeg" alt="Prime Multivitamin" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% center', display: 'block' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#BE123C', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>SUPPORT</div>
                  <div style={{ color: '#BE123C', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>PRIME</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#111827', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>MULTIVITAMIN</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    Daily nutrition to support relaxation, recovery and overall wellness.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: '#4B5563', fontSize: '0.9rem' }}>
                    {['Daily Nutrient Coverage', 'Recovery Support', 'Baseline Wellness', 'Everyday Health'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#111827" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.prime.id}`} style={{ marginTop: 'auto', color: '#BE123C', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW PRIME MULTIVITAMIN &rarr;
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
                Training recovery and muscle repair.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><ProfessionalIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Busy Professionals</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Stress management and restorative rest.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><MoonIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Poor Sleepers</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Want deeper, more restorative sleep.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingLeft: '1.5rem' }}>
            <div style={{ flexShrink: 0 }}><PlaneIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Frequent Travellers</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Need support for disrupted sleep routines.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section style={{
        backgroundColor: '#EAEAEA',
        position: 'relative',
        borderTop: '1px solid rgba(0,0,0,0.05)'
      }}>
        <div className="container" style={{
          backgroundImage: 'url(/prime_multivitamin.jpeg)',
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
              READY TO IMPROVE YOUR<br />SLEEP & RECOVERY?
            </h2>
            <p style={{ color: '#4B5563', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Support deeper sleep, muscle recovery, and everyday wellness with clinically formulated solutions.
            </p>
            <Link to="/shop?goal=Sleep+%26+Recovery#shop-grid" className="sleep-hero-btn-primary" style={{ backgroundColor: '#1A1A1A', color: '#FFF' }}>
              Explore Sleep & Recovery <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SleepRecoveryPage;
