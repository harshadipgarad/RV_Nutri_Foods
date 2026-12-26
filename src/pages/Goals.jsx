import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Hexagon, ArrowRight, Moon, HeartPulse, Shield, Zap, Target, Package, Calendar, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const goalData = [
  {
    id: 'sleep-recovery',
    icon: Moon,
    title: 'Better Sleep',
    ingredient: 'Magnesium',
    productImage: '/core_magnesium.jpeg',
    benefits: 'Support deeper sleep, muscle relaxation, and overnight recovery.',
    color: '#C0913A' // Violet accent
  },
  {
    id: 'heart-brain',
    icon: HeartPulse,
    title: 'Heart & Brain',
    ingredient: 'Omega-3',
    productImage: '/core_omega.jpeg',
    benefits: 'Promote cardiovascular health and cognitive performance.',
    color: '#C0913A' // Aqua accent
  },
  {
    id: 'bone-immunity',
    icon: Shield,
    title: 'Bone & Immunity',
    ingredient: 'Vitamin D3 + K2',
    productImage: '/core_D3+K2.jpeg',
    benefits: 'Strengthen bones and support a healthy immune system.',
    color: '#F97316' // Orange accent
  },
  {
    id: 'daily-foundation',
    icon: Zap,
    title: 'Daily Foundation',
    ingredient: 'Multivitamin',
    productImage: '/core_multivitamin.jpeg',
    benefits: 'Complete daily nutritional support for long-term wellness.',
    color: '#EF4444' // Red accent
  }
];

const Goals = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const cards = document.querySelectorAll('.science-feature-card, .fade-up-element');
    cards.forEach(card => observerRef.current.observe(card));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <main className="goals-page page-transition" style={{ marginTop: '-var(--header-height)' }}>
      <section className="hero goal-page-hero" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>

        <div className="container hero-container" style={{ position: 'relative', zIndex: 1, paddingTop: 'calc(var(--header-height) + 2rem)' }}>
          <motion.div 
            className="hero-content" 
            initial={{ opacity: 0, y: "-5vh" }}
            animate={{ opacity: 1, y: "-10vh" }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
          >
            <div className="hero-text-block" style={{ maxWidth: '750px' }}>
              <motion.span 
                className="hero-eyebrow" 
                style={{ display: 'block', position: 'relative', fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '14px', color: '#C0913A', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                SCIENTIFICALLY FORMULATED SOLUTIONS
              </motion.span>
              <motion.h1 
                style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--text-primary)', lineHeight: '1.1', margin: '1rem 0', letterSpacing: '0.02em' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Find the Right Formula<br/>for Your Goal
              </motion.h1>
              <motion.div 
                className="bg-gradient-to-r from-[#C0913A] to-transparent" 
                style={{ width: '60px', height: '3px', margin: '1.5rem 0', borderRadius: '4px' }}
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 60 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              ></motion.div>
              <motion.p 
                style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: 'clamp(16px, 1.25vw, 18px)', color: 'var(--text-secondary)', lineHeight: '1.6', opacity: 0.9, marginBottom: '2.5rem', maxWidth: '580px' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                From better sleep and cardiovascular health to stronger bones and everyday vitality, discover clinically formulated solutions engineered for every stage of your wellness journey.
              </motion.p>
              <motion.div 
                className="hero-actions" 
                style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <a href="#goals-grid" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('goals-grid').scrollIntoView({ behavior: 'smooth' });
                }} className="btn goal-hero-btn-primary">
                  Explore Goals <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                </a>
                <Link to="/shop" className="btn goal-hero-btn">
                  Shop All
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section container" id="goals-grid" style={{ paddingTop: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text-primary)', letterSpacing: '0.02em' }}>
            Explore by Health Goal
          </h2>
          <motion.div 
            className="bg-gradient-to-r from-transparent via-[#C0913A] to-transparent" 
            style={{ height: '3px', margin: '1.5rem auto', borderRadius: '4px' }}
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          ></motion.div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            Every wellness journey is different. Choose the health goal you want to improve,<br />and discover clinically formulated solutions designed to support it.
          </p>
        </div>

        <div className="goals-grid" style={{ 
          display: 'grid', 
          gap: '2.5rem' 
        }}>
          {goalData.map((goal) => (
            <Link 
              key={goal.id} 
              to={`/goal/${goal.id}`}
              className="goal-tile"
              style={{
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                background: '#15351E',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '2rem',
                transition: 'all 0.3s ease',
                color: 'var(--text-primary)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Accent Glow on Hover */}
              <div className="goal-tile-glow" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: goal.color, opacity: 0, transition: 'opacity 0.3s ease' }}></div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', color: goal.color }}>
                  <goal.icon size={28} strokeWidth={1.5} />
                </span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', letterSpacing: '-0.02em', margin: 0 }}>
                  {goal.title}
                </h2>
              </div>
              
              <div style={{ 
                width: '100%', 
                height: '220px', 
                background: '#1A1A1A', 
                borderRadius: '8px', 
                marginBottom: '1.5rem',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img loading="lazy" src={goal.productImage} alt={goal.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="goal-tile-img" />
              </div>

              <div style={{ flexGrow: 1 }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Ingredient: <span style={{ color: 'var(--text-primary)' }}>{goal.ingredient}</span>
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', fontWeight: '500', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                  {goal.benefits}
                </p>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                color: goal.color, 
                fontWeight: '600', 
                fontSize: '1.1rem',
                marginTop: 'auto'
              }}>
                Explore <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 3 - Science Behind Every Goal */}
      <section className="section container" style={{ padding: 'clamp(3rem, 6vw, 6rem)' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text-primary)', letterSpacing: '0.02em' }}>
            Science Behind Every Goal
          </h2>
          <motion.div 
            className="bg-gradient-to-r from-transparent via-[#C0913A] to-transparent" 
            style={{ height: '3px', margin: '1.5rem auto', borderRadius: '4px' }}
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          ></motion.div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            Every RV Nutrifoods formulation is built on clinical research and precision engineering. We carefully select bioavailable ingredients, optimize dosages, and combine them into formulations that support real health outcomes—not marketing claims.
          </p>
        </div>

        <div className="science-grid" style={{ 
          display: 'grid', 
          gap: '4rem',
          alignItems: 'center',
          padding: '0 1rem'
        }}>
          {/* Left Side: Graphic */}
          <div className="science-graphic" style={{ position: 'relative', width: '100%', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', maxWidth: '400px' }}>
              <Hexagon className="animate-spin-slow" size={280} strokeWidth={0.5} color="#FFFFFF" style={{ position: 'absolute', right: '-40px', top: '10%', opacity: 0.2 }} />
              <Hexagon className="animate-spin-slow" size={220} strokeWidth={0.5} color="#FFFFFF" style={{ position: 'absolute', left: '-20px', bottom: '15%', opacity: 0.2 }} />
              <svg width="100%" height="100%" viewBox="0 0 500 500" style={{ position: 'absolute', top: 0, left: 0, zIndex: 2 }}>
                <defs>
                  <pattern id="science-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <line x1="10" y1="10" x2="90" y2="90" stroke="#C0913A" strokeWidth="1" opacity="0.6" />
                    <line x1="90" y1="10" x2="10" y2="90" stroke="#C0913A" strokeWidth="1" opacity="0.6" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="#C0913A" strokeWidth="1" opacity="0.6" />
                    <circle cx="10" cy="10" r="3" fill="#FFFFFF" filter="drop-shadow(0 0 4px #C0913A)" />
                    <circle cx="90" cy="90" r="3" fill="#FFFFFF" />
                    <circle cx="50" cy="50" r="4.5" fill="#C0913A" filter="drop-shadow(0 0 6px #C0913A)" />
                  </pattern>
                </defs>
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="480" fontWeight="900" fontFamily="Manrope, sans-serif" fill="url(#science-pattern)" stroke="#C0913A" strokeWidth="1.5" opacity="0.8">6</text>
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="480" fontWeight="900" fontFamily="Manrope, sans-serif" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.15">6</text>
              </svg>
            </div>
          </div>

          {/* Right Side: Features */}
          <div className="science-features" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {[
              { title: 'Clinically Researched Formulations', desc: 'Built using evidence-backed ingredients.' },
              { title: 'Bioavailable Ingredients', desc: 'Designed for better absorption and effectiveness.' },
              { title: 'Precision Dosage', desc: 'Every formulation is carefully balanced.' },
              { title: 'Quality You Can Trust', desc: 'Manufactured to high quality standards.' }
            ].map((feature, idx) => (
              <div key={idx} className="science-feature-card">
                <div style={{ color: '#C0913A', marginTop: '0.2rem' }}>
                  <CheckCircle size={24} strokeWidth={2} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '0.5rem', letterSpacing: '0.01em' }}>
                    {feature.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.5' }}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 - Choose Your Formula */}
      <section className="section s4-premium-bg" style={{ position: 'relative', padding: 'clamp(3rem, 6vw, 6rem)', background: 'var(--bg-primary)', overflow: 'hidden' }}>
        {/* Background Blueprint Layers */}
        <div className="section-5-blueprint" style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 'clamp(28px, 3vw, 42px)', color: 'var(--text-primary)', letterSpacing: '0.02em' }}>
              Choose the Formula That Fits Your Lifestyle
            </h2>
            <motion.div 
              className="bg-gradient-to-r from-transparent via-[#C0913A] to-transparent" 
              style={{ height: '3px', margin: '1.5rem auto', borderRadius: '4px' }}
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            ></motion.div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
              RV Nutrifoods offers two distinct product lines designed for different needs. Whether you're focused on performance and recovery or long-term wellness and daily health, there's a formulation built specifically for your journey.
            </p>
          </div>

          <div className="formula-split-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            width: '100%',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>

            {/* Left Side: CORE */}
            <div className="s4-card s4-core-card">
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#FFFFFF', letterSpacing: '0.15em', marginBottom: '1rem' }}>CORE</h3>
              <p style={{ color: '#A0AAB0', fontSize: '1rem', marginBottom: '2.5rem', maxWidth: '350px', minHeight: '48px' }}>
                Designed for individuals focused on performance, recovery, and physical strength.
              </p>
              
              <div className="product-render" style={{ width: '100%', maxWidth: '280px', aspectRatio: '1/1', marginBottom: '3rem', position: 'relative', overflow: 'hidden', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                 <img loading="lazy" src="/core_magnesium.jpeg" alt="Core Formula" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                 <div style={{ position: 'absolute', inset: 0, borderRadius: '24px', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', pointerEvents: 'none' }}></div>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0', color: '#FFFFFF', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left', width: '100%', maxWidth: '280px' }}>
                {['Faster Recovery', 'Muscle Performance', 'Endurance Support', 'Active Lifestyle'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <CheckCircle size={20} color="#C0913A" /> <span style={{ opacity: 0.9 }}>{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* Right Side: PRIME */}
            <div className="s4-card s4-prime-card">
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0B2F1D', letterSpacing: '0.15em', marginBottom: '1rem' }}>PRIME</h3>
              <p style={{ color: '#3F3F46', fontSize: '1rem', marginBottom: '2.5rem', maxWidth: '350px', minHeight: '48px' }}>
                Created for everyday wellness, long-term health, and preventive nutrition.
              </p>
              
              <div className="product-render" style={{ width: '100%', maxWidth: '280px', aspectRatio: '1/1', marginBottom: '3rem', position: 'relative', overflow: 'hidden', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                 <img loading="lazy" src="/prime_omega.jpeg" alt="Prime Formula" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                 <div style={{ position: 'absolute', inset: 0, borderRadius: '24px', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)', pointerEvents: 'none' }}></div>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0', color: '#0B2F1D', fontSize: '1.05rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left', width: '100%', maxWidth: '280px' }}>
                {['Daily Wellness', 'Longevity', 'Immune Health', 'Healthy Aging'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <CheckCircle size={20} color="#15351E" /> <span style={{ opacity: 0.9 }}>{item}</span>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - Ready to Begin? (Premium Redesign) */}
      <section className="section section-5-premium fade-up-element" style={{ position: 'relative', padding: '2rem 0 8rem 0', background: 'var(--bg-primary)', overflow: 'hidden' }}>
        {/* Background Layers */}
        <div className="section-5-blueprint" style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none' }}></div>
        <div className="section-5-glow" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top left, rgba(34, 211, 238, 0.15) 0%, transparent 50%)', pointerEvents: 'none' }}></div>
        
        {/* Floating Particles */}
        <div className="particle particle-1" style={{ position: 'absolute', top: '20%', left: '15%', width: '4px', height: '4px', background: '#C0913A', borderRadius: '50%', boxShadow: '0 0 10px #C0913A', opacity: 0.5, pointerEvents: 'none' }}></div>
        <div className="particle particle-2" style={{ position: 'absolute', bottom: '30%', right: '20%', width: '3px', height: '3px', background: '#FFFFFF', borderRadius: '50%', boxShadow: '0 0 8px #FFF', opacity: 0.4, pointerEvents: 'none' }}></div>
        <div className="particle particle-3" style={{ position: 'absolute', top: '40%', right: '10%', width: '2px', height: '2px', background: '#C0913A', borderRadius: '50%', boxShadow: '0 0 6px #C0913A', opacity: 0.6, pointerEvents: 'none' }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-5-grid">
            {/* Left Column */}
            <div style={{ textAlign: 'left', maxWidth: '500px' }}>
              <h2 style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 'clamp(32px, 4vw, 48px)', color: 'var(--text-primary)', letterSpacing: '0.02em', marginBottom: '1.5rem', lineHeight: '1.2' }}>
                Your Health Journey Starts Here
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: '1.6' }}>
                Every health goal begins with the right foundation. Choose science-backed formulations engineered to support your long-term wellness.
              </p>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              
              {/* Center Visual: Floating Products */}
              <div className="section-5-visuals" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', marginBottom: '3rem', position: 'relative' }}>
                {/* Core Box */}
                <div className="visual-box visual-core" style={{ position: 'relative' }}>
                   <div style={{ width: '180px', height: '180px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', position: 'relative' }}>
                     <img loading="lazy" src="/core_magnesium.jpeg" alt="Core Formula" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)', transformOrigin: 'center center' }} />
                     <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', pointerEvents: 'none' }}></div>
                   </div>
                   {/* Reflection */}
                   <div className="reflection" style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '80px', background: 'url(/core_magnesium.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '16px', transform: 'scaleY(-1)', opacity: 0.15, maskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)' }}></div>
                </div>
                
                {/* Prime Box */}
                <div className="visual-box visual-prime" style={{ position: 'relative', marginTop: '40px' }}>
                   <div style={{ width: '180px', height: '180px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.6)', position: 'relative' }}>
                     <img loading="lazy" src="/prime_omega.jpeg" alt="Prime Formula" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.25)', transformOrigin: 'center center' }} />
                     <div style={{ position: 'absolute', inset: 0, borderRadius: '16px', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)', pointerEvents: 'none' }}></div>
                   </div>
                   {/* Reflection */}
                   <div className="reflection" style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '80px', background: 'url(/prime_omega.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '16px', transform: 'scaleY(-1)', opacity: 0.15, maskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 30%, black 100%)' }}></div>
                </div>
              </div>

              {/* CTA Buttons and Indicators */}
              <div className="section-5-cta-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%', maxWidth: '450px', position: 'relative', zIndex: 10 }}>
                {/* Core Column */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Link to="/shop" className="btn section-5-btn btn-cyan" style={{ width: '100%', maxWidth: '180px', marginBottom: '1.5rem', textAlign: 'center', padding: '1rem 0' }}>
                Shop CORE
              </Link>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', color: 'var(--text-primary)' }}>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem', letterSpacing: '0.1em' }}>CORE</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Performance</div>
                  </div>
                </div>

                {/* Prime Column */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', color: 'var(--text-primary)' }}>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem', letterSpacing: '0.1em' }}>PRIME</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Everyday Wellness</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          {/* Bottom Small Text */}
          <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem', paddingTop: '2.5rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: '500' }}>
              Engineered with Science. Built for Everyday Performance.
            </p>
          </div>
        </div>
      </section>
      
      <style>{`
        .product-render img {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .s4-card {
          padding: 3.5rem 2rem;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        /* CORE Card Styling */
        .s4-core-card {
          background-color: #15351E;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .s4-core-card:hover {
          box-shadow: 0 20px 50px rgba(26, 28, 30, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.03);
          border-color: #3B3F45;
          transform: translateY(-10px);
        }
        .s4-core-card:hover .product-render img {
          transform: scale(1.1);
        }
        .s4-core-card:hover .s4-btn-core {
          background-color: #1A1C1E;
          color: #F0F2F5;
          border-color: #3B3F45;
          box-shadow: 0 0 20px rgba(26, 28, 30, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.05);
        }

        /* PRIME Card Styling */
        .s4-prime-card {
          background-color: #FFFFFF;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }
        .s4-prime-card:hover {
          box-shadow: 0 0 50px rgba(255, 255, 255, 0.35), 0 20px 40px rgba(255, 255, 255, 0.15);
          transform: translateY(-10px);
        }
        .s4-prime-card:hover .product-render img {
          transform: scale(1.1);
        }
        .s4-prime-card:hover .s4-btn-prime {
          background-color: #E4E4E7;
          color: #15351E;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }

        /* Button Common Styling */
        .s4-btn {
          width: 100%;
          max-width: 280px;
          margin-top: auto;
          border-radius: 6px;
          padding: 0.75rem 1.5rem;
          font-weight: 600;
          font-family: 'Manrope', sans-serif;
          transition: all 0.4s ease;
          text-decoration: none;
        }
        .s4-btn-core {
          border: 1px solid rgba(255,255,255,0.3);
          background: transparent;
          color: #FFFFFF;
        }
        .s4-btn-prime {
          border: 1px solid rgba(0,0,0,0.3);
          background: transparent;
          color: #0B2F1D;
        }
        
        .goal-tile:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          border-color: rgba(255, 255, 255, 0.15);
        }
        
        .line-card:hover {
          transform: translateY(-8px);
        }
        .core-card:hover {
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
          border-color: rgba(255,255,255,0.2);
        }
        .prime-card:hover {
          box-shadow: 0 20px 40px rgba(255,255,255,0.1);
        }

        .line-btn {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 200px;
          text-align: center;
          border-radius: 8px;
          padding: 1rem 2rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .core-btn {
          background-color: transparent;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .core-btn:hover {
          background-color: #FFFFFF;
          color: #15351E;
        }

        .prime-btn {
          background-color: transparent;
          color: #15351E;
          border: 1px solid rgba(17, 17, 17, 0.4);
        }
        .prime-btn:hover {
          background-color: #15351E;
          color: #FFFFFF;
        }
        .goal-tile:hover .goal-tile-glow {
          opacity: 1 !important;
        }
        .goal-tile:hover .goal-tile-img {
          transform: scale(1.05);
        }
        
        .goal-hero-btn {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: transparent;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 6px;
          padding: 0.75rem 1.5rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }
        
        .goal-hero-btn:hover {
          color: #C0913A;
          border-color: #C0913A;
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.3), inset 0 0 10px rgba(34, 211, 238, 0.1);
        }

        .goal-hero-btn-primary {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 16px;
          min-width: 180px;
          text-align: center;
          background-color: rgba(34, 211, 238, 0.1);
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
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.2);
        }

        .goal-hero-btn-primary:hover {
          background-color: rgba(34, 211, 238, 0.2);
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.4), inset 0 0 10px rgba(34, 211, 238, 0.2);
        }
        
        .timeline-step:hover .timeline-icon-container {
          border-color: rgba(34, 211, 238, 0.6) !important;
          box-shadow: 0 0 30px rgba(34, 211, 238, 0.15), inset 0 0 15px rgba(34, 211, 238, 0.1) !important;
          transform: translateY(-5px);
          color: #FFFFFF !important;
        }

        @media (max-width: 768px) {
          .timeline-connector {
            display: none;
          }
          .goals-grid {
            grid-template-columns: 1fr;
          }
          .science-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (min-width: 769px) {
          .goals-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        .formula-split-grid {
          grid-template-columns: 1fr;
          gap: 4rem;
        }
        .formula-divider {
          display: none;
        }

        @media (min-width: 992px) {
          .science-grid {
            grid-template-columns: 40% 60%;
          }
          .formula-split-grid {
            grid-template-columns: 1fr 1fr;
            gap: 0;
          }
          .formula-divider {
            display: block !important;
          }
        }
        
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 50s linear infinite;
        }

        .science-feature-card {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          border: 1px solid transparent;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding: 1.5rem;
          border-radius: 12px;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .science-feature-card:last-child {
          border-bottom-color: transparent;
        }
        .science-feature-card.in-view {
          opacity: 1;
          transform: translateY(0);
        }
        .science-feature-card:hover {
          border-color: #C0913A;
          transform: translateY(-5px);
          background: rgba(34, 211, 238, 0.03);
        }
        
        .section-5-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          align-items: center;
        }
        @media (min-width: 992px) {
          .section-5-grid {
            grid-template-columns: 45% 55%;
          }
        }
        
        /* Section 5 Animations */
        .section-5-blueprint {
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          animation: blueprintGlow 8s ease-in-out infinite alternate;
        }

        @keyframes blueprintGlow {
          0% { opacity: 0.1; }
          100% { opacity: 0.25; }
        }

        .visual-core {
          animation: floatBox 6s ease-in-out infinite;
        }
        .visual-prime {
          animation: floatBox 7s ease-in-out infinite;
          animation-delay: 1s;
        }
        .floating-tablet {
          animation: floatBox 5s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        .particle {
          animation: floatBox 4s ease-in-out infinite;
        }

        @keyframes floatBox {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        .section-5-btn {
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
          font-size: 1.1rem;
          padding: 1rem 2.5rem;
          border-radius: 6px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          background-color: transparent;
          border: 1px solid rgba(255,255,255,0.3);
          color: #FFFFFF;
        }
        .section-5-btn.btn-cyan:hover {
          background-color: #1A1C1E;
          border-color: #3B3F45;
          color: #F0F2F5;
          box-shadow: 0 0 30px rgba(26, 28, 30, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.05);
          transform: scale(1.05);
        }
        .section-5-btn.btn-white:hover {
          background-color: #E4E4E7;
          border-color: #D4D4D8;
          color: #15351E;
          box-shadow: 0 0 30px rgba(228, 228, 231, 0.6), inset 0 0 10px rgba(255, 255, 255, 0.5);
          transform: scale(1.05);
        }

        .fade-up-element {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .fade-up-element.in-view {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </main>
  );
};

export default Goals;
