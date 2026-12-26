import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Shield, Activity, ShieldPlus, SunDim, UserPlus, Building, Heart } from 'lucide-react';

const AthleteIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/neon-athlete-half.png" alt="Athlete Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
);

const ProfessionalIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <img loading="lazy" src="/neon-professional.png" alt="Professional Icon" className="science-icon-img" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'hue-rotate(120deg)' }} />
  </div>
);

const CustomShieldIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Shield size={34} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomActivityIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Activity size={34} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomUserPlusIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <UserPlus size={34} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomBuildingIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Building size={34} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomHeartIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '72px', height: '72px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Heart size={34} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomShieldSmallIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Shield size={32} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomSunDimIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <SunDim size={32} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const CustomShieldPlusIcon = () => (
  <div className="science-icon-wrapper" style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid #C0913A', filter: 'drop-shadow(0 0 10px rgba(234, 88, 12, 0.6))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <ShieldPlus size={32} strokeWidth={1.5} color="#C0913A" />
  </div>
);

const BoneImmunityPage = ({ goalProducts }) => {
  return (
    <div className="goal-page-wrapper" style={{ background: '#050505', color: 'var(--text-primary)', minHeight: '100vh', paddingBottom: '4rem' }}>
      <style>{`
        .bi-hero-btn-primary {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: rgba(234, 88, 12, 0.1);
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
          box-shadow: 0 0 15px rgba(234, 88, 12, 0.2);
          text-transform: uppercase;
        }
        .bi-hero-btn-primary:hover {
          background-color: rgba(234, 88, 12, 0.2);
          box-shadow: 0 0 40px rgba(234, 88, 12, 0.6), inset 0 0 15px rgba(234, 88, 12, 0.3);
        }
      `}</style>

      {/* 1. HERO SECTION */}
      <section className="goal-hero-section bone-immunity-section" style={{ backgroundColor: '#050505', position: 'relative' }}>
        <div className="container goal-custom-hero bone-immunity-hero" style={{
          backgroundImage: 'url(/core_D3+K2.jpeg)',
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
              Bone & Immunity
            </div>
            <h1 style={{ fontSize: '4rem', fontWeight: '600', lineHeight: '1.1', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Skeletal Strength &<br />
              Immune Resilience
            </h1>
            <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Clinically formulated Vitamin D3 + K2 to support calcium utilization, bone integrity, immune resilience, and long-term skeletal health.
            </p>
            <Link to="/shop?goal=Bone+%26+Immunity#shop-grid" className="bi-hero-btn-primary">
              Explore Bone & Immunity <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE SCIENCE BEHIND */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '2rem', textTransform: 'uppercase' }}>
          THE SCIENCE BEHIND BONE & IMMUNITY
        </h2>
        <div className="science-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomShieldSmallIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Why It Matters</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Strong bones and a resilient immune system form the foundation of long-term health. Vitamin D3 and K2 work together to support calcium absorption, bone integrity, and immune function.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomSunDimIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>What Depletes It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Limited sunlight exposure, poor dietary intake, aging, intense physical activity, and modern indoor lifestyles can reduce Vitamin D levels and weaken bone and immune health.
              </p>
            </div>
          </div>

          <div style={{ background: 'transparent', border: '1px solid var(--box-border, rgba(255,255,255,0.1))', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0 }}>
              <CustomShieldPlusIcon />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Manrope', sans-serif", color: '#C0913A', fontSize: '1rem', fontWeight: '600', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>How RV Nutrifoods Addresses It</h3>
              <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                RV Nutrifoods combines clinically formulated Vitamin D3 + K2 to support calcium utilization, maintain bone strength, reinforce immune resilience, and promote long-term cardiovascular support.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. RECOMMENDED PRODUCTS */}
      <section className="container" style={{ paddingTop: '6rem', paddingBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '0.05em', marginBottom: '3rem', textTransform: 'uppercase' }}>
          RECOMMENDED FOR BONE & IMMUNITY
        </h2>

        <div className="recommended-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

          {/* CORE CARD */}
          {goalProducts.core && (
            <div className="goal-product-card" style={{ background: '#15351E', border: '1px solid rgba(234, 88, 12, 0.4)', borderRadius: '16px', display: 'flex', overflow: 'hidden', boxShadow: '0 10px 40px rgba(234, 88, 12, 0.1)' }}>
              <div style={{ width: '45%', position: 'relative', overflow: 'hidden' }}>
                <img loading="lazy" src={goalProducts.core.image} alt="Core D3+K2" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '65% center', display: 'block', transform: 'scale(1.3)' }} />
              </div>
              <div style={{ padding: '3rem 2rem', width: '55%', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', backgroundColor: '#C2410C', color: '#FFF', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '1rem' }}>LEAD</div>
                  <div style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>CORE</div>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '0.05em', lineHeight: '1.1' }}>D3 + K2</h3>
                  <p style={{ color: 'var(--desc-color, #D1D5DB)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    Clinical doses designed for high-impact sports to maximize calcium absorption and skeletal strength.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: 'var(--desc-color, #D1D5DB)', fontSize: '0.9rem' }}>
                    {['Maximum Density', 'Immune Drive', 'High-Impact Support', 'Arterial Health'].map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <Check size={16} color="#C0913A" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${goalProducts.core.id}`} style={{ marginTop: 'auto', color: '#C0913A', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  VIEW CORE D3+K2 &rarr;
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
                    A comprehensive blend of essential vitamins and minerals designed to reinforce your immune system and provide foundational support for overall health and vitality.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', color: '#4B5563', fontSize: '0.9rem' }}>
                    {['Comprehensive Immunity', 'Cellular Defense', 'Foundational Health', 'Vitality & Energy'].map((item, i) => (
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
            <div style={{ flexShrink: 0 }}><CustomActivityIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Active Individuals</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Support healthy bones and recovery through consistent nutrition.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><CustomUserPlusIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Adults 30+</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Maintain bone density and overall skeletal health as nutritional needs evolve.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, padding: '0 1.5rem', borderRight: '1px solid var(--divider-color, rgba(255,255,255,0.3))' }}>
            <div style={{ flexShrink: 0 }}><CustomBuildingIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Indoor Professionals</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Replenish essential Vitamin D levels affected by limited sunlight exposure.
              </p>
            </div>
          </div>

          <div className="persona-card" style={{ display: 'flex', gap: '1.5rem', flex: 1, paddingLeft: '1.5rem' }}>
            <div style={{ flexShrink: 0 }}><CustomHeartIcon /></div>
            <div>
              <h3 style={{ color: '#C0913A', fontSize: '1.1rem', fontWeight: '700', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Everyday Wellness</h3>
              <p style={{ color: 'var(--desc-color, #9CA3AF)', fontSize: '1rem', lineHeight: '1.6' }}>
                Build a stronger foundation for lifelong bone and immune health.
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
              BUILD STRONGER BONES<br />SUPPORT EVERDAY IMMUNITY?
            </h2>
            <p style={{ color: '#4B5563', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
              Support bone strength, cellular defense, and immune resilience with our comprehensive Prime Multivitamin.
            </p>
            <Link to="/shop?goal=Bone+%26+Immunity#shop-grid" className="bi-hero-btn-primary" style={{ backgroundColor: '#1A1A1A', color: '#FFF' }}>
              Explore Bone & Immunity <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BoneImmunityPage;
