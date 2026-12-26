import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ShieldCheck, CheckCircle, FileText, ChevronDown, Check, Beaker, Star, ExternalLink, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { pdpData } from '../data/pdpData';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addCartItem } = useContext(AppContext);
  
  const product = products.find(p => p.id === parseInt(id));

  // State
  const [packSize, setPackSize] = useState(1); // 1, 2, or 3 packs
  const [activeTab, setActiveTab] = useState("benefits");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    if (product) {
      if (product.range === 'CORE') {
        document.body.className = 'theme-core';
      } else if (product.range === 'PRIME') {
        document.body.className = 'theme-prime';
      }
    }
    return () => { document.body.className = ''; };
  }, [product]);

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem', textAlign: 'center' }}>
        <h2>Product not found.</h2>
        <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addCartItem(product, packSize, "Tablets", `${packSize * 60} tabs`);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  const accentColor = product.bgColor || 'var(--accent-primary)';
  const isCore = product.range === 'CORE';
  const borderColor = isCore ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  const data = pdpData[product.name] || {};
  const introText = data.intro || product.subtitle || 'Short clinical intro line about the formula and who it is for.';
  const stats = data.stats || [
    { value: "330mg", label: "Elemental", subtext: "" },
    { value: "MULTI", label: "Form", subtext: "" },
    { value: "0", label: "Fillers", subtext: "" },
    { value: "24h", label: "Time-Release", subtext: "" }
  ];
  const clinicalEvidence = data.clinicalEvidence || [
    { title: "Stat or Outcome summary here", stat: "100%", description: "Detailed clinical explanation of the outcome based on trials." },
    { title: "Stat or Outcome summary here", stat: "100%", description: "Detailed clinical explanation of the outcome based on trials." }
  ];
  const benefits = data.benefits || [
    { title: "Benefit Block Title", description: "What it does and why it matters, written in RV Nutrifoods's clinical, non-hype tone." },
    { title: "Benefit Block Title", description: "What it does and why it matters, written in RV Nutrifoods's clinical, non-hype tone." },
    { title: "Benefit Block Title", description: "What it does and why it matters, written in RV Nutrifoods's clinical, non-hype tone." }
  ];
  const personas = data.personas || {
    CORE: { title: "Persona 1", description: "Framed for the line (Core = training/heavy load)." },
    PRIME: { title: "Persona 2", description: "Framed for the line (Prime = daily baseline)." }
  };
  const currentPersona = isCore ? personas.CORE : personas.PRIME;
  
  const ingredients = data.ingredients || product.facts || [];
  
  const faq = data.faq || [
    { q: "Dosage & Timing", a: "Detailed answer goes here." },
    { q: "Who should take this?", a: "Detailed answer goes here." },
    { q: "Side Effects & Safety", a: "Detailed answer goes here." },
    { q: "Stacking with other RV Nutrifoods products", a: "Detailed answer goes here." }
  ];

  return (
    <main className="pdp-page" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontFamily: "'Manrope', sans-serif" }}>
      
      {/* Back Link */}
      <div className="container" style={{ marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.7, padding: 0 }}>
          <ArrowLeft size={16} /> Back to Collection
        </button>
      </div>

      {/* 1. GALLERY + BUY BOX */}
      <section className="container pdp-top-section mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'start', marginBottom: '4rem' }}>
        
        {/* Gallery */}
        <motion.div 
          className="pdp-sticky-col"
          style={{ position: 'sticky', top: '120px' }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '24px', padding: '3rem', display: 'flex', justifyContent: 'center', alignItems: 'center', border: `1px solid ${borderColor}`, aspectRatio: '1/1' }}>
            <img loading="lazy" src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          {/* Thumbnails placeholder */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ width: '80px', height: '80px', borderRadius: '12px', backgroundColor: 'var(--bg-secondary)', border: `1px solid ${borderColor}` }}></div>
            ))}
          </div>
        </motion.div>

        {/* Buy Box */}
        <div className="pdp-sticky-col" style={{ position: 'sticky', top: '120px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', letterSpacing: '-0.02em', lineHeight: '1.1', marginBottom: '0.5rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.8, lineHeight: '1.5', marginBottom: '2.5rem' }}>{introText}</p>

          {/* Pack Selector */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.6, marginBottom: '1rem' }}>Select Supply</div>
            <div className="pdp-pack-selector" style={{ display: 'flex', gap: '1rem' }}>
              {[1, 2, 3].map(num => (
                <button
                  key={num}
                  onClick={() => setPackSize(num)}
                  style={{
                    flex: 1,
                    padding: '1.25rem 1rem',
                    borderRadius: '12px',
                    border: packSize === num ? `2px solid ${accentColor}` : `1px solid ${borderColor}`,
                    background: packSize === num ? (isCore ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)') : 'transparent',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.25rem',
                    transition: 'all 0.2s'
                  }}
                >
                  <span style={{ fontWeight: packSize === num ? '700' : '500', fontSize: '1rem' }}>Pack of {num}</span>
                  <span style={{ opacity: 0.6, fontSize: '0.8rem' }}>{num * 30} sachets</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700' }}>₹{(product.price * packSize).toFixed(2)}</div>
            <div style={{ opacity: 0.6, fontSize: '0.9rem' }}>₹{(product.price / 30).toFixed(2)} / day</div>
          </div>

          <button className="rv-atc rv-atc-wide" onClick={handleAddToCart} style={{ width: '100%', padding: '1.25rem', backgroundColor: isCore ? '#FFF' : '#111827', color: isCore ? '#000' : '#FFF', border: 'none', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', marginBottom: '1.5rem' }}>
            <ShoppingBag size={20} /> ADD TO CART
          </button>

          {addedMessage && (
            <div style={{ background: '#E2ECE6', color: '#004A3A', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', fontWeight: '500' }}>
              <Check size={18} /> Added to cart!
            </div>
          )}

          {/* Trust Badges */}
          <div className="pdp-trust-badges" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', opacity: 0.7, fontSize: '0.8rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={16} color={accentColor} /> Lab-tested</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle size={16} color={accentColor} /> Heavy-metal tested</div>
          </div>
        </div>
      </section>

      {/* 2. TABBED QUICK FACTS */}
      <section className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem', borderTop: `1px solid ${borderColor}`, borderBottom: `1px solid ${borderColor}` }}>
        <div className="pdp-tabs-container" style={{ display: 'flex', gap: '2rem' }}>
          {['benefits', 'ingredients', 'how-to-use', 'lab-reports'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '1rem 0',
                fontSize: '0.9rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: activeTab === tab ? accentColor : 'var(--text-primary)',
                opacity: activeTab === tab ? 1 : 0.5,
                borderBottom: activeTab === tab ? `2px solid ${accentColor}` : '2px solid transparent',
                marginBottom: '-1px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab.replace(/-/g, ' ')}
            </button>
          ))}
        </div>
        <div style={{ paddingTop: '2rem', opacity: 0.8, lineHeight: '1.6' }}>
          {data.tabs ? (
            Array.isArray(data.tabs[activeTab]) ? (
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
                {data.tabs[activeTab].map((item, idx) => (
                  <li key={idx} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', color: '#E5E7EB' }}>
                    <span style={{ color: accentColor, fontWeight: 'bold' }}>"“</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{data.tabs[activeTab]}</p>
            )
          ) : (
            <p>[{activeTab.toUpperCase()}] Quick summary text specific to this tab goes here...</p>
          )}
        </div>
      </section>

      {/* 3. KEY STAT BAND */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: accentColor, fontFamily: "'Manrope', sans-serif" }}>{stat.value}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9, marginTop: '0.5rem' }}>{stat.label}</div>
              {stat.subtext && <div style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.25rem', lineHeight: '1.4' }}>{stat.subtext}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT COMPARES */}
      {data.comparison && (
        <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9CA3AF' }}>How It Compares</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr>
                  <th style={{ padding: '1.5rem 1rem', borderBottom: `2px solid ${borderColor}`, backgroundColor: 'rgba(255,255,255,0.02)', fontWeight: '700', fontSize: '1.1rem' }}>Feature</th>
                  <th style={{ padding: '1.5rem 1rem', borderBottom: `2px solid ${borderColor}`, backgroundColor: accentColor, color: '#000', fontWeight: '700', fontSize: '1.1rem', textAlign: 'center' }}>RV Nutrifoods</th>
                  <th style={{ padding: '1.5rem 1rem', borderBottom: `2px solid ${borderColor}`, backgroundColor: 'rgba(255,255,255,0.05)', fontWeight: '700', fontSize: '1.1rem', textAlign: 'center', color: '#9CA3AF' }}>Typical product</th>
                </tr>
              </thead>
              <tbody>
                {data.comparison.map((row, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                    <td style={{ padding: '1.5rem 1rem', fontWeight: '600' }}>{row.feature}</td>
                    <td style={{ padding: '1.5rem 1rem', textAlign: 'center', color: accentColor, fontWeight: '700' }}>{row.form6}</td>
                    <td style={{ padding: '1.5rem 1rem', textAlign: 'center', color: '#9CA3AF' }}>{row.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. WHY IT MATTERS */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '4rem', letterSpacing: '-0.02em' }}>Why It Matters</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '800px' }}>
          {benefits.map((benefit, i) => (
            <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ minWidth: '32px', height: '32px', borderRadius: '50%', backgroundColor: isCore ? 'rgba(255,255,255,0.05)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${borderColor}`, flexShrink: 0 }}>
                <Check size={16} color={accentColor} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>{benefit.title}</h3>
                {benefit.description && <p style={{ opacity: 0.8, lineHeight: '1.6', fontSize: '1rem' }}>{benefit.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHO IT'S FOR */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', letterSpacing: '-0.02em' }}>Who It's For</h2>
        <div style={{ borderTop: `1px solid ${borderColor}`, paddingTop: '2rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>{currentPersona.title}</h3>
          <p style={{ opacity: 0.8, lineHeight: '1.6', fontSize: '1.1rem', maxWidth: '800px' }}>{currentPersona.description}</p>
        </div>
      </section>

      {/* 7. NUTRITIONAL INFORMATION */}
      {data.nutritionalInfo && (
        <section className="container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9CA3AF' }}>Nutritional Information (Per Serving, Approx.)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '2px solid var(--border-color)', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700' }}>Nutrient</th>
                  <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700', textAlign: 'center' }}>Qty / serving</th>
                  <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700', textAlign: 'center' }}>%RDA</th>
                </tr>
              </thead>
              <tbody>
                {data.nutritionalInfo.map((info, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>{info.name}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>{info.amount}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>{info.dv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 8. COMPOSITION / KEY ACTIVES */}
      <section className="container" style={{ paddingTop: data.nutritionalInfo ? '2rem' : '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9CA3AF' }}>Composition / Key Actives</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '2px solid var(--border-color)', borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700' }}>Composition</th>
                <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700', textAlign: 'center' }}>Qty / serving</th>
                <th style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: '700', textAlign: 'center' }}>%RDA</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map((fact, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${borderColor}` }}>
                  <td style={{ padding: '1rem', fontWeight: '600' }}>{fact.name}</td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>{fact.amount}</td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>{fact.dv || '(t)'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ fontSize: '0.85rem', opacity: 0.6, fontStyle: 'italic', marginTop: '1rem', lineHeight: '1.5' }}>
            %RDA per ICMR 2020 guidelines for moderate working men; energy based on a 2000 kcal diet. (t) = RDA not established. Natural values may vary batch to batch.
          </div>
        </div>
      </section>

      {/* 8. SYNERGY / CO-NUTRIENTS & SCIENCE MODULE */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        {data.scienceModule ? (
          <>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', letterSpacing: '-0.02em' }}>{data.scienceModule.title}</h2>
            <div style={{ borderTop: `2px solid ${accentColor}`, paddingTop: '1.5rem', maxWidth: '800px', marginBottom: '4rem' }}>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', opacity: 0.8 }}>{data.scienceModule.description}</p>
            </div>
            
            {/* Chart Module */}
            <div className="science-chart-container" style={{ backgroundColor: '#FFF', padding: '3rem 3rem 4rem 4rem', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.1)', color: '#15351E' }}>
              <div className="science-chart-legend" style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '600' }}>
                  <div style={{ width: '24px', height: '4px', backgroundColor: accentColor }}></div>
                  {data.scienceModule.chartLabels ? data.scienceModule.chartLabels.form6 : 'RV Nutrifoods (astaxanthin-protected)'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '600', opacity: 0.6 }}>
                  <div style={{ width: '24px', height: '0', borderBottom: '3px dashed #666' }}></div>
                  {data.scienceModule.chartLabels ? data.scienceModule.chartLabels.standard : 'Standard fish oil'}
                </div>
              </div>
              <div style={{ position: 'relative', height: '300px', borderLeft: '2px solid rgba(0,0,0,0.8)', borderBottom: '2px solid rgba(0,0,0,0.8)', marginLeft: '40px', marginBottom: '40px' }}>
                {/* Y-axis labels */}
                <div style={{ position: 'absolute', left: '-45px', top: '0', bottom: '0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.6, height: '100%', textAlign: 'right', width: '35px' }}>
                  <span style={{ transform: 'translateY(-50%)' }}>100%</span>
                  <span style={{ transform: 'translateY(-50%)' }}>80%</span>
                  <span style={{ transform: 'translateY(-50%)' }}>60%</span>
                  <span style={{ transform: 'translateY(-50%)' }}>40%</span>
                  <span style={{ transform: 'translateY(-50%)' }}>20%</span>
                  <span style={{ transform: 'translateY(50%)' }}>0%</span>
                </div>
                <div style={{ position: 'absolute', left: '-120px', top: '0', bottom: '0', width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ transform: 'rotate(-90deg)', fontSize: '0.85rem', opacity: 0.8, letterSpacing: '0.05em', fontWeight: '600', whiteSpace: 'nowrap' }}>
                    {data.scienceModule.chartLabels ? data.scienceModule.chartLabels.yAxis : 'Omega-3 potency (% absorbed)'}
                  </span>
                </div>
                
                {/* Lines */}
                <svg width="100%" height="100%" viewBox="0 0 1000 300" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}>
                  <path d="M 0 300 C 100 150, 150 120, 200 120 L 1000 120" stroke={accentColor} strokeWidth="5" fill="none" />
                  <path d="M 200 120 C 300 200, 500 290, 1000 295" stroke="#666" strokeWidth="4" strokeDasharray="12,12" fill="none" />
                </svg>

                {/* X-axis labels */}
                <div style={{ position: 'absolute', bottom: '-25px', left: '0', right: '0', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.6 }}>
                  <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
                </div>
                <div style={{ position: 'absolute', bottom: '-50px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.9rem', fontWeight: '600' }}>
                  {data.scienceModule.chartLabels ? data.scienceModule.chartLabels.xAxis : 'Time after ingestion'}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', letterSpacing: '-0.02em' }}>Synergy & Co-Nutrients</h2>
            <div style={{ borderTop: `2px solid ${accentColor}`, paddingTop: '1.5rem', maxWidth: '800px' }}>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', opacity: 0.8 }}>
                Explanation of why the combination works (e.g., D3 + K2, or Magnesium + co-factors). Emphasizing clinical bioavailability.
              </p>
            </div>
          </>
        )}
      </section>

      {/* 9. LAB REPORT */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <div className="mobile-stack" style={{ display: 'flex', gap: '4rem', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>Third-Party Verified</h2>
            <p style={{ opacity: 0.7, lineHeight: '1.6', marginBottom: '2rem', fontSize: '1.1rem' }}>Every batch is independently tested for heavy metals, microbes, and active compound potency to ensure clinical-grade purity.</p>
            <button style={{ padding: '1rem 2rem', border: `1px solid ${accentColor}`, color: accentColor, background: 'none', borderRadius: '8px', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={16} /> View Lab Report
            </button>
          </div>
          <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', height: '300px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${borderColor}` }}>
            <span style={{ opacity: 0.3, textTransform: 'uppercase', letterSpacing: '0.1em' }}>[Lab Report Preview]</span>
          </div>
        </div>
      </section>

      {/* 10. REVIEWS */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '4rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Clinical Feedback</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', color: accentColor }}>
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill={accentColor} />)}
              </div>
              <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>4.9/5</span>
              <span style={{ opacity: 0.5, fontSize: '0.9rem' }}>(128 Reviews)</span>
            </div>
          </div>
        </div>
        <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ paddingTop: '2rem', borderTop: `1px solid ${borderColor}` }}>
              <div style={{ display: 'flex', color: accentColor, marginBottom: '1rem' }}>
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill={accentColor} />)}
              </div>
              <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>"Noticeable difference"</h4>
              <p style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>"Results-led review content goes here. Focused on clinical outcomes rather than hype."</p>
              <div style={{ fontSize: '0.8rem', opacity: 0.5, fontWeight: '500' }}>— Verified Buyer</div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: `1px solid ${borderColor}` }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', letterSpacing: '-0.02em' }}>Frequently Asked Questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {faq.map((q, i) => (
            <div key={i} onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)} style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer', borderTop: `1px solid ${borderColor}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600' }}>{q.q}</span>
                <Plus size={20} style={{ opacity: 0.5, transform: openFaqIndex === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s ease' }} />
              </div>
              {openFaqIndex === i && (
                <div style={{ opacity: 0.7, fontSize: '0.95rem', lineHeight: '1.6', marginTop: '0.5rem' }}>
                  {q.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 12. CROSS-SELL */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', letterSpacing: '-0.02em' }}>Build Your Stack</h2>
        <div className="mobile-stack" style={{ display: 'flex', gap: '2rem' }}>
          <div style={{ flex: 1, paddingTop: '2rem', paddingBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'center', borderTop: `1px solid ${borderColor}` }}>
            <div style={{ width: '120px', height: '120px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${borderColor}` }}>
              <span style={{ opacity: 0.3 }}>Image</span>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: accentColor, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>PAIRS WELL WITH</div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{data.crossSell ? (typeof data.crossSell === 'string' ? data.crossSell : data.crossSell.name) : 'Complementary Product'}</h4>
              <p style={{ opacity: 0.7, fontSize: '0.9rem', marginBottom: '1rem' }}>{data.crossSell?.reason || 'Short reason why they work together.'}</p>
              <Link to="#" style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-primary)', textDecoration: 'none' }}>VIEW PRODUCT &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default ProductDetail;
