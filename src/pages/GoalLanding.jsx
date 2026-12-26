import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ArrowLeft, ShoppingBag, Heart, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const goalMappings = {
  'sleep-recovery': {
    title: 'Sleep & Recovery',
    subtitle: 'Deep sleep, recovery, calm',
    productNameMatch: 'Magnesium',
    color: '#15351E'
  },
  'heart-brain': {
    title: 'Heart & Brain',
    subtitle: 'Heart, focus, joints',
    productNameMatch: 'Omega',
    color: '#C0913A'
  },
  'bone-immunity': {
    title: 'Bone & Immunity',
    subtitle: 'Bone, immune, heart',
    productNameMatch: 'D3 + K2',
    primeProductNameMatch: 'Multivitamin',
    color: '#C0913A'
  },
  'daily-foundation': {
    title: 'Daily Foundation',
    subtitle: 'Gaps, energy, base layer',
    productNameMatch: 'Multivitamin',
    color: '#15351E'
  }
};

import SleepRecoveryPage from '../components/SleepRecoveryPage';
import HeartBrainPage from '../components/HeartBrainPage';
import BoneImmunityPage from '../components/BoneImmunityPage';
import DailyFoundationPage from '../components/DailyFoundationPage';
const GoalLanding = () => {
  const { goalId } = useParams();
  const navigate = useNavigate();
  const { products, addCartItem, wishlist, toggleWishlist } = useContext(AppContext);
  const [addedItems, setAddedItems] = useState({});
  const [goal, setGoal] = useState(null);
  const [goalProducts, setGoalProducts] = useState({ core: null, prime: null });

  useEffect(() => {
    const currentGoal = goalMappings[goalId];
    if (currentGoal) {
      setGoal(currentGoal);
      const coreProduct = products.find(p => p.range === 'CORE' && p.name.includes(currentGoal.productNameMatch));
      const primeMatch = currentGoal.primeProductNameMatch || currentGoal.productNameMatch;
      const primeProduct = products.find(p => p.range === 'PRIME' && p.name.includes(primeMatch));
      
      setGoalProducts({ core: coreProduct, prime: primeProduct });
    } else {
      // If goal not found, redirect to goals list
      navigate('/goals');
    }
  }, [goalId, products, navigate]);

  if (!goal) return <div className="page-transition container" style={{ paddingTop: '100px' }}>Loading...</div>;

  const PageWrapper = ({ children, goalId }) => (
    <motion.div
      key={goalId}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );

  if (goalId === 'sleep-recovery') {
    return <PageWrapper goalId={goalId}><SleepRecoveryPage goal={goal} goalProducts={goalProducts} addCartItem={addCartItem} /></PageWrapper>;
  }
  
  if (goalId === 'heart-brain') {
    return <PageWrapper goalId={goalId}><HeartBrainPage goal={goal} goalProducts={goalProducts} addCartItem={addCartItem} /></PageWrapper>;
  }
  
  if (goalId === 'bone-immunity') {
    return <PageWrapper goalId={goalId}><BoneImmunityPage goal={goal} goalProducts={goalProducts} addCartItem={addCartItem} /></PageWrapper>;
  }
  
  if (goalId === 'daily-foundation') {
    return <PageWrapper goalId={goalId}><DailyFoundationPage goal={goal} goalProducts={goalProducts} addCartItem={addCartItem} /></PageWrapper>;
  }

  return (
    <main className="goal-landing-page page-transition" style={{ paddingTop: 'var(--header-height)' }}>
      
      {/* Hero Section */}
      <section className="goal-hero" style={{ 
        backgroundColor: 'var(--bg-primary)', 
        borderBottom: `2px solid ${goal.color}`,
        padding: '4rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <Link to="/goals" style={{ color: 'var(--text-secondary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <ArrowLeft size={16} /> Back to Goals
            </Link>
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
            {goal.title}
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            {goal.subtitle}
          </p>
        </div>
      </section>

      {/* Products Comparison Section */}
      <section className="section container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '3rem',
          marginTop: '2rem'
        }}>
          {/* CORE Product */}
          {goalProducts.core && (
            <div className="product-card" style={{ 
              background: '#1A1C1E', 
              borderRadius: '12px',
              padding: '2rem',
              border: '1px solid #3B3F45'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '4px 12px', 
                  background: 'rgba(255,255,255,0.1)', 
                  color: '#F0F2F5',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  letterSpacing: '0.05em'
                }}>
                  CORE (Professional Series)
                </span>
              </div>
              
              <Link to={`/product/${goalProducts.core.id}`} style={{ display: 'block', textDecoration: 'none' }}>
                <div style={{ height: '300px', marginBottom: '1.5rem', background: '#15351E', borderRadius: '8px', overflow: 'hidden' }}>
                  <img loading="lazy" src={goalProducts.core.image} alt={goalProducts.core.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <h3 style={{ color: '#F0F2F5', fontSize: '1.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>{goalProducts.core.name}</h3>
                <p style={{ color: '#9BA1A6', fontSize: '0.9rem', textAlign: 'center', marginBottom: '1.5rem', minHeight: '3em' }}>{goalProducts.core.subtitle}</p>
              </Link>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid #3B3F45', paddingTop: '1.5rem' }}>
                <span style={{ color: '#F0F2F5', fontSize: '1.25rem', fontWeight: '600' }}>₹{goalProducts.core.price.toFixed(2)}</span>
                <div className="goal-action-buttons" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <button
                    aria-label="Toggle Wishlist"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(goalProducts.core.id);
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: wishlist?.includes(goalProducts.core.id) ? '#EF4444' : '#F0F2F5', display: 'flex' }}
                  >
                    <Heart size={20} fill={wishlist?.includes(goalProducts.core.id) ? "#EF4444" : "none"} style={{ opacity: wishlist?.includes(goalProducts.core.id) ? 1 : 0.6 }} />
                  </button>
                  <button 
                    onClick={() => {
                      addCartItem(goalProducts.core, 1, goalProducts.core.format, goalProducts.core.sizes[0]);
                      setAddedItems({ ...addedItems, [goalProducts.core.id]: true });
                      setTimeout(() => {
                        setAddedItems(prev => ({ ...prev, [goalProducts.core.id]: false }));
                      }, 2000);
                    }}
                    style={{ 
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      background: '#F0F2F5', color: '#15351E', 
                      border: 'none', padding: '0.5rem 1rem', borderRadius: '4px',
                      fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    {addedItems[goalProducts.core.id] ? <Check size={18} /> : <ShoppingBag size={18} />} {addedItems[goalProducts.core.id] ? 'Added' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PRIME Product */}
          {goalProducts.prime && (
            <div className="product-card" style={{ 
              background: '#E4E4E7', 
              borderRadius: '12px',
              padding: '2rem',
              border: '1px solid #D4D4D8'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '4px 12px', 
                  background: 'rgba(0,0,0,0.05)', 
                  color: '#15351E',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  letterSpacing: '0.05em'
                }}>
                  PRIME (Daily Longevity)
                </span>
              </div>
              
              <Link to={`/product/${goalProducts.prime.id}`} style={{ display: 'block', textDecoration: 'none' }}>
                <div style={{ height: '300px', marginBottom: '1.5rem', background: '#FFFFFF', borderRadius: '8px', overflow: 'hidden' }}>
                  <img loading="lazy" src={goalProducts.prime.image} alt={goalProducts.prime.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <h3 style={{ color: '#15351E', fontSize: '1.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>{goalProducts.prime.name}</h3>
                <p style={{ color: '#3F3F46', fontSize: '0.9rem', textAlign: 'center', marginBottom: '1.5rem', minHeight: '3em' }}>{goalProducts.prime.subtitle}</p>
              </Link>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid #D4D4D8', paddingTop: '1.5rem' }}>
                <span style={{ color: '#15351E', fontSize: '1.25rem', fontWeight: '600' }}>₹{goalProducts.prime.price.toFixed(2)}</span>
                <div className="goal-action-buttons" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <button
                    aria-label="Toggle Wishlist"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleWishlist(goalProducts.prime.id);
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: wishlist?.includes(goalProducts.prime.id) ? '#EF4444' : '#15351E', display: 'flex' }}
                  >
                    <Heart size={20} fill={wishlist?.includes(goalProducts.prime.id) ? "#EF4444" : "none"} style={{ opacity: wishlist?.includes(goalProducts.prime.id) ? 1 : 0.6 }} />
                  </button>
                  <button 
                    onClick={() => {
                      addCartItem(goalProducts.prime, 1, goalProducts.prime.format, goalProducts.prime.sizes[0]);
                      setAddedItems({ ...addedItems, [goalProducts.prime.id]: true });
                      setTimeout(() => {
                        setAddedItems(prev => ({ ...prev, [goalProducts.prime.id]: false }));
                      }, 2000);
                    }}
                    style={{ 
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      background: '#15351E', color: '#FFFFFF', 
                      border: 'none', padding: '0.5rem 1rem', borderRadius: '4px',
                      fontWeight: '600', cursor: 'pointer'
                    }}
                  >
                    {addedItems[goalProducts.prime.id] ? <Check size={18} /> : <ShoppingBag size={18} />} {addedItems[goalProducts.prime.id] ? 'Added' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default GoalLanding;
