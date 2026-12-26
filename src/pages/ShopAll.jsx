import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart, ChevronDown } from 'lucide-react';
import AddToCartButton from '../components/AddToCartButton';
import { AppContext } from '../context/AppContext';
import './ShopAll.css';

// Labels shown on the page, matched to the category names in the product data.
const FILTERS = [
  { label: 'All Products', value: 'All' },
  { label: 'Immunity', value: 'Immunity Support' },
  { label: 'Digestion', value: 'Digestive Wellness' },
  { label: 'Muscle Recovery', value: 'Muscle Recovery' },
  { label: 'Joint Comfort', value: 'Joint Care' },
];

const SORTS = { best: 'Best-selling', new: 'Newest' };

const ShopAll = () => {
  const { products, wishlist, toggleWishlist } = useContext(AppContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') || '';
  const goalParam = (searchParams.get('goal') || 'All').toLowerCase();
  const goal = FILTERS.find((f) => f.value.toLowerCase() === goalParam)?.value || 'All';

  const [sortBy, setSortBy] = useState('Featured');

  useEffect(() => {
    setSortBy(SORTS[searchParams.get('sort')] || 'Featured');
    if (window.location.hash !== '#shop-grid') return undefined;
    const timer = setTimeout(() => document.getElementById('shop-grid')?.scrollIntoView({ behavior: 'smooth' }), 100);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const visible = products
    .filter((p) => {
      const categories = [].concat(p.category);
      const matchesGoal = goal === 'All' || categories.includes(goal);
      const text = `${p.name} ${p.subtitle} ${p.description}`.toLowerCase();
      return matchesGoal && text.includes(query.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === 'Price') return a.price - b.price;
      if (sortBy === 'Best-selling') return a.stock - b.stock;
      if (sortBy === 'Newest') return b.id - a.id;
      return 0;
    });

  return (
    <main className="shop-page rvs">
      <header className="rvs-hero">
        <h1>Natural Wellness. Everyday Strength.</h1>
        <p>Explore our range of 100% natural nutrition products powered by Himalayan Turmeric and Coconut, thoughtfully crafted to support your everyday wellness.</p>
      </header>

      <div className="rvs-wrap" id="shop-grid">
        <div className="rvs-toolbar">
          <div className="rvs-filters" role="group" aria-label="Filter products">
            {FILTERS.map((f) => (
              <button key={f.value} type="button" aria-pressed={goal === f.value} onClick={() => updateParam('goal', f.value)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="rvs-sort">
            <select aria-label="Sort products" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="Featured">Sort: Featured</option>
              <option value="Price">Price</option>
              <option value="Best-selling">Best-selling</option>
              <option value="Newest">Newest</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>

        <p className="rvs-count" role="status">
          Showing {visible.length} {visible.length === 1 ? 'product' : 'products'}
          {query && <> for “{query}” <button type="button" onClick={() => updateParam('q', '')}>Clear search</button></>}
        </p>

        {visible.length > 0 ? (
          <ul className="rvs-grid">
            {visible.map((product) => {
              const saved = wishlist?.includes(product.id);
              return (
                <li key={product.id} className="rvs-card">
                  <button type="button" className={`rvs-heart ${saved ? 'saved' : ''}`} aria-label={`Save ${product.name} to wishlist`} aria-pressed={saved} onClick={() => toggleWishlist(product.id)}>
                    <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
                  </button>
                  <Link to={`/product/${product.id}`} className="rvs-link">
                    <img src={product.image} alt={product.name} width="1000" height="1000" loading="lazy" />
                    <h2>{product.name}</h2>
                    <p>{product.subtitle}</p>
                  </Link>
                  <div className="rvs-foot">
                    <div className="rvs-price"><strong>₹{product.price}</strong><span>30 sachets</span></div>
                    <AddToCartButton product={product} />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rvs-empty">
            <p>No products match your selection.</p>
            <button type="button" onClick={() => setSearchParams({})}>View all products</button>
          </div>
        )}
      </div>
    </main>
  );
};

export default ShopAll;
