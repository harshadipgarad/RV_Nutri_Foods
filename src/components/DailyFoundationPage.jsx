import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Battery, Target, Activity, BatteryWarning, Layers, Briefcase, GraduationCap, Users, Heart } from 'lucide-react';

const AthleteIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/neon-athlete-half.png" alt="Athlete Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

const ProfessionalIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/neon-professional.png" alt="Professional Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'hue-rotate(90deg)' }} />
  </div>
);

const CustomBatteryIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Battery size={34} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomBriefcaseIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Briefcase size={34} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomGraduationCapIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <GraduationCap size={34} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomUsersIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Users size={34} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomHeartIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Heart size={34} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomActivitySmallIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Activity size={32} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomBatteryWarningIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <BatteryWarning size={32} strokeWidth={1.5} color="#15351E" />
  </div>
);

const CustomLayersIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #15351E', filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Layers size={32} strokeWidth={1.5} color="#15351E" />
  </div>
);

const DailyFoundationPage = ({ goalProducts }) => {
  return (
    <div className="goal-page-wrapper" style={{ background: '#050505', color: 'var(--text-primary)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <style>{`
        .df-hero-btn-primary {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: rgba(220, 38, 38, 0.1);
          color: #15351E;
          border: 1px solid #15351E;
          border-radius: 6px;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          box-shadow: 0 0 15px rgba(220, 38, 38, 0.2);
          text-transform: uppercase;
        }
        .df-hero-btn-primary:hover {
          background-color: rgba(220, 38, 38, 0.2);
          box-shadow: 0 0 40px rgba(220, 38, 38, 0.6), inset 0 0 15px rgba(220, 38, 38, 0.3);
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="goal-hero-section daily-foundation-section" style={{ backgroundColor: '#050505', position: 'relative' }}>
        <div className="container goal-custom-hero daily-foundation-hero" style={{
          backgroundImage: 'url(/core_multivitamin.jpeg)',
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
            <div style={{ color: '#15351E', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              Daily Foundation
            </div>
            <h1 style={{ fontSize: '4rem', fontWeight: '600', lineHeight: '1.1', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Ultimate Nutritional<br />
              Base Layer
            </h1>
            <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              A robust complex of bioavailable vitamins, minerals, and adaptogens designed to fill nutritional gaps, sustain energy, and support extreme metabolic demands.
            </p>
            <Link to="/shop?goal=Daily+Foundation#shop-grid" className="df-hero-btn-primary">
              Explore Daily Foundation <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE SCIENCE BEHIND */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '2rem', textTransform: 'uppercase' }}>
          THE SCIENCE BEHIND DAILY FOUNDATION
        </h2>
        <div className="science-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomActivitySmallIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#15351E', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Why It Matters</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Your body depends on a consistent supply of essential vitamins and minerals to support energy production, immune function, metabolism, and overall wellbeing. A strong nutritional foundation helps you perform at your best every day.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomBatteryWarningIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#15351E', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>What Depletes It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Busy schedules, processed diets, stress, poor sleep, and inconsistent eating habits can create nutritional gaps that affect energy, immunity, and overall health.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomLayersIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#15351E', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>How RV Nutrifoods Addresses It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                RV Nutrifoods Multivitamin delivers a complete spectrum of essential vitamins and minerals in bioavailable forms to help fill daily nutrient gaps, support sustained energy, strengthen immune health, and maintain overall wellness.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. RECOMMENDED PRODUCTS */}
      <section className="container" style={{ paddingTop: '6rem', paddingBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '3rem', textTransform: 'uppercase' }}>
          RECOMMENDED FOR DAILY FOUNDATION
        </h2>

        <div className="recommended-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

          {/* CORE CARD */}
          {goalProducts.core && (
            <div className="goal-product-card" style={{ background: '#15351E', border: '1px solid rgba(220, 38, 38, 0.4)', borderRadius: '16px', display: 'flex', overflow: 'hidden', boxShadow: '0 10px 40px rgba(220, 38, 38, 0.1)' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.core.image} alt="Core Multivitamin" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '65% center', display: 'block', transform: 'scale(1.3)' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#B91C1C', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>LEAD</div>
                  <div style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>CORE</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>MULTIVITAMIN</h3>
                  <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    The ultimate foundational support for professionals to meet extreme metabolic demands.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem' }}>
                    {['Peak Performance', 'Metabolic Support', 'Adaptogenic Matrix', 'Full Spectrum'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#15351E" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.core.id}`} style={{ marginTop: 'auto', color: '#15351E', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW CORE MULTIVITAMIN &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* PRIME CARD */}
          {goalProducts.prime && (
            <div className="goal-product-card" style={{ background: '#F4F4F5', border: '1px solid #E4E4E7', borderRadius: '16px', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.prime.image} alt="Prime Multivitamin" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% center', display: 'block' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#B91C1C', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>SUPPORT</div>
                  <div style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>PRIME</div>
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
                <Link to={`/product/${goalProducts.prime.id}`} style={{ marginTop: 'auto', color: '#15351E', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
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
            <div style={{ flexShrink: 0 }}><CustomBriefcaseIcon /></div>
            <div>
              <h3 style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Busy Professionals</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Support everyday performance despite demanding schedules.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><CustomGraduationCapIcon /></div>
            <div>
              <h3 style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Students</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Maintain consistent nutrition during study and active lifestyles.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><CustomUsersIcon /></div>
            <div>
              <h3 style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Families</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Build a reliable nutritional foundation for everyday wellbeing.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingLeft: '1.5rem' }}>
            <div style={{ flexShrink: 0 }}><CustomHeartIcon /></div>
            <div>
              <h3 style={{ color: '#15351E', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Everyday Wellness</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Fill daily nutrient gaps and support long-term health.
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
              BUILD A BETTER<br />FOUNDATION EVERY DAY?
            </h2>
            <p style={{ color: '#4B5563', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Fill nutritional gaps and support long-term wellness with a complete daily multivitamin.
            </p>
            <Link to="/shop?goal=Daily+Foundation#shop-grid" className="df-hero-btn-primary" style={{ backgroundColor: '#1A1A1A', color: '#FFF' }}>
              Explore Daily Foundation <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DailyFoundationPage;
