import React, { useContext, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import AddToCartButton from './AddToCartButton';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const ProductList = ({ hideHeader = false, title = "Our supplements", subtitle = "", hideViewAll = false, centeredHeader = false }) => {
  const { products, wishlist, toggleWishlist } = useContext(AppContext);

  const [sectionRef] = useIntersectionObserver({ threshold: 0.1 });
  const carouselRef = useRef(null);

  // Featured products
  const featuredProducts = products.slice(0, 6);

  // Auto scroll logic for mobile carousel
  useEffect(() => {
    let scrollInterval;
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile && carouselRef.current) {
      scrollInterval = setInterval(() => {
        const container = carouselRef.current;
        if (!container) return;
        
        // Check if we are near the end
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
          // Scroll back to start
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Scroll by one card width (85% of container width)
          container.scrollBy({ left: container.clientWidth * 0.85, behavior: 'smooth' });
        }
      }, 3000);
    }
    
    return () => {
      if (scrollInterval) clearInterval(scrollInterval);
    };
  }, [featuredProducts]);

  return (
    <section className="product-section" ref={sectionRef} style={{ padding: 'clamp(3rem, 5vw, 6rem) 0 clamp(1.5rem, 3vw, 2.5rem) 0', background: 'var(--bg-primary)' }}>
      <div className="container">
        {!hideHeader && (
          <div className="section-header" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: centeredHeader ? 'center' : 'space-between', alignItems: centeredHeader ? 'center' : 'flex-end', marginBottom: '4rem', textAlign: centeredHeader ? 'center' : 'left' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '500', margin: '0', letterSpacing: '-0.02em' }}>{title}</h2>
              {subtitle && <p style={{ opacity: 0.7, marginTop: '0.75rem', fontSize: '1.1rem' }}>{subtitle}</p>}
            </div>
          </div>
        )}

        <div ref={carouselRef} className="rv-cards">
          {featuredProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="rv-card">
              <img src={product.image} alt={`${product.name} pack`} loading="lazy" />
              <small className="rv-brand">RV NutriFoods</small>
              <h3>{product.name}</h3>
              <small className="rv-with">with Himalayan Turmeric | 100% Natural</small>
              <p>{product.subtitle}</p>
              <div className="rv-card-foot">
                <div><strong>₹{product.price}</strong><small>{'30 sachets × 2 g'}</small></div>
                <button aria-label="Toggle wishlist" onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}>
                  <Heart size={20} fill={wishlist?.includes(product.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="rv-card-cta"><AddToCartButton product={product} /></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
