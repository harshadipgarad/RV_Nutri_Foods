import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, Plus, Minus, Trash2, Heart, ArrowLeft, Sun, Moon } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { AppContext } from '../context/AppContext';

const Header = () => {
  const { cart, removeCartItem, updateCartItemQty, clearCart, user, products, wishlist, toggleWishlist, clearWishlist, theme, toggleTheme } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();

  const isSolidPage = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerState, setHeaderState] = useState(isSolidPage ? 'solid' : 'transparent');
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Close mobile menu on resize back to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1080) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock page scroll while the menu, search, cart or wishlist is open
  useEffect(() => {
    if (!(mobileOpen || searchOpen || cartOpen || wishlistOpen)) return;
    lenis?.stop();
    document.body.classList.add('no-scroll');
    document.documentElement.classList.add('no-scroll');
    return () => {
      document.body.classList.remove('no-scroll');
      document.documentElement.classList.remove('no-scroll');
      lenis?.start();
    };
  }, [mobileOpen, searchOpen, cartOpen, wishlistOpen, lenis]);

  // Close the mobile menu when the page changes (including browser back)
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Live Search Filter Logic from live products
  const filteredSearchProducts = searchQuery.trim() === ''
    ? []
    : products.filter(product => {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        (product.range || '').toLowerCase().includes(query) ||
        (Array.isArray(product.category)
          ? product.category.some(c => c.toLowerCase().includes(query))
          : product.category?.toLowerCase().includes(query))
      );
    });

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setSearchOpen(false);
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  // Sync header solid state on route change
  useEffect(() => {
    if (window.scrollY < 50) {
      const isSolid = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));
      setHeaderState(isSolid ? 'solid' : 'transparent');
    }
  }, [location.pathname]);

  // Scroll handler for transparent vs solid vs hidden header
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (mobileOpen || cartOpen) return;
      const currentScrollY = window.scrollY;
      const isSolidPath = ['/subscribe', '/checkout', '/account', '/admin', '/blog', '/legal'].some(path => location.pathname.startsWith(path));

      if (currentScrollY < 50) {
        setHeaderState(isSolidPath ? 'solid' : 'transparent');
      } else {
        setHeaderState('solid');
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, mobileOpen, cartOpen]);

  // Listen for ESC key to close search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalCartQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/science', label: 'Our Science' },
    { href: '/about-contact', label: 'Our Story' },
    { href: '/shop', label: 'Wellness' },
  ];

  return (
    <>
      <header className="rvn">
        <div className="rvn-bar">
          <Link to="/" className="rvn-logo" aria-label="RV NutriFoods home"><img src="/rv-logo.png" alt="RV NutriFoods" /></Link>

          <nav className="rvn-nav" aria-label="Main navigation">
            {navLinks.map(link => (
              <Link key={link.label} to={link.href} className={`rvn-link ${location.pathname === link.href && link.label !== 'Wellness' ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="rvn-icons">
            <button aria-label="Search" onClick={() => { setMobileOpen(false); setSearchOpen(true); }}><Search size={22} strokeWidth={1.5} /></button>
            <button className="rvn-wide" aria-label="Wishlist" onClick={() => setWishlistOpen(true)}>
              <Heart size={20} strokeWidth={1.5} />{wishlist?.length > 0 && <i>{wishlist.length}</i>}
            </button>
            <button className="rvn-wide" aria-label="Account" onClick={() => navigate('/account')}><User size={20} strokeWidth={1.5} /></button>
            <button aria-label={`Shopping bag (${totalCartQty} items)`} onClick={() => { setMobileOpen(false); setCartOpen(true); }}>
              <ShoppingBag size={22} strokeWidth={1.5} />{totalCartQty > 0 && <i>{totalCartQty}</i>}
            </button>
            <button className="rvn-toggle" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}>
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="rvn-drawer" aria-label="Mobile navigation" data-lenis-prevent>
            {navLinks.map(link => (
              <Link key={link.label} className="rvn-top" to={link.href} onClick={() => setMobileOpen(false)}>{link.label}</Link>
            ))}
            <div className="rvn-drawer-extra">
              <button onClick={() => { setMobileOpen(false); setWishlistOpen(true); }}><Heart size={18} />Wishlist</button>
              <button onClick={() => { setMobileOpen(false); navigate('/account'); }}><User size={18} />Account</button>
              {user && user.loggedIn && user.role === 'Administrator' && <Link to="/admin" onClick={() => setMobileOpen(false)}>Admin Panel</Link>}
            </div>
          </nav>
        )}
      </header>

      {/* Sliding Cart Drawer */}
      {cartOpen && (
        <div className="cart-drawer-overlay">
          <div className="cart-drawer-backdrop" onClick={() => setCartOpen(false)} />
          <div className="cart-drawer-content" data-lenis-prevent>
            <div className="cart-drawer-header">
              <h3>Your Cart ({totalCartQty})</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {cart.length > 0 && (
                  <button onClick={clearCart} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', opacity: 0.7, textDecoration: 'underline', color: 'inherit' }}>
                    Remove All
                  </button>
                )}
                <button className="cart-drawer-close" aria-label="Close cart" onClick={() => setCartOpen(false)}>
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="cart-drawer-body">
              {cart.length === 0 ? (
                <div className="empty-cart-message">
                  <ShoppingBag size={48} strokeWidth={1.2} />
                  <p>Your cart is empty.</p>
                  <Link to="/shop" className="btn btn-primary" onClick={() => setCartOpen(false)}>
                    Shop Our Range
                  </Link>
                </div>
              ) : (
                <div className="cart-drawer-items">
                  {cart.map((item, idx) => (
                    <div className="cart-drawer-item" key={`${item.product.id}-${item.flavor}-${item.size}-${idx}`}>
                      <div className="cart-item-img-container" style={{ borderTop: `4px solid ${item.product.bgColor || 'var(--accent-primary)'}` }}>
                        <img loading="lazy" src={item.product.image} alt={item.product.name} />
                      </div>
                      <div className="cart-item-info">
                        
                        <h4>{item.product.name}</h4>
                        {item.flavor && <p className="cart-item-variant">Flavor: {item.flavor}</p>}
                        {item.size && <p className="cart-item-variant">Size: {item.size}</p>}
                        <span className="cart-item-price">₹{(item.product.price * item.quantity).toFixed(2)}</span>

                        <div className="cart-item-controls">
                          <div className="qty-control">
                            <button onClick={() => updateCartItemQty(item.product.id, item.quantity - 1, item.flavor, item.size)} aria-label="Decrease quantity">
                              <Minus size={12} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateCartItemQty(item.product.id, item.quantity + 1, item.flavor, item.size)} aria-label="Increase quantity">
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            className="cart-item-remove-btn"
                            onClick={() => removeCartItem(item.product.id, item.flavor, item.size)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <strong>₹{cartSubtotal.toFixed(2)}</strong>
                </div>
                <p className="cart-tax-shipping-note">Taxes and shipping calculated at checkout.</p>
                <button
                  className="btn btn-primary cart-checkout-btn"
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                >
                  Proceed to Checkout
                </button>
                <button className="cart-continue-shopping" onClick={() => setCartOpen(false)}>
                  Or Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sliding Wishlist Drawer */}
      {wishlistOpen && (
        <div className="cart-drawer-overlay">
          <div className="cart-drawer-backdrop" onClick={() => setWishlistOpen(false)} />
          <div className="cart-drawer-content" data-lenis-prevent>
            <div className="cart-drawer-header">
              <h3>Your Wishlist ({wishlist?.length || 0})</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {wishlist?.length > 0 && (
                  <button onClick={clearWishlist} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', opacity: 0.7, textDecoration: 'underline', color: 'inherit' }}>
                    Remove All
                  </button>
                )}
                <button className="cart-drawer-close" aria-label="Close wishlist" onClick={() => setWishlistOpen(false)}>
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="cart-drawer-body">
              {!wishlist || wishlist.length === 0 ? (
                <div className="empty-cart-message">
                  <Heart size={48} strokeWidth={1.2} />
                  <p>Your wishlist is empty.</p>
                  <Link to="/shop" className="btn btn-primary" onClick={() => setWishlistOpen(false)}>
                    Discover Products
                  </Link>
                </div>
              ) : (
                <div className="cart-drawer-items">
                  {wishlist.map((id) => {
                    const product = products.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <div className="cart-drawer-item" key={id}>
                        <div className="cart-item-img-container" style={{ borderTop: `4px solid ${product.bgColor || 'var(--accent-primary)'}` }}>
                          <img loading="lazy" src={product.image} alt={product.name} />
                        </div>
                        <div className="cart-item-info">
                          
                          <h4 style={{ cursor: 'pointer' }} onClick={() => { setWishlistOpen(false); navigate(`/product/${product.id}`); }}>{product.name}</h4>
                          <span className="cart-item-price">₹{product.price.toFixed(2)}</span>

                          <div className="cart-item-controls" style={{ marginTop: '0.5rem' }}>
                            <button
                              className="cart-item-remove-btn"
                              onClick={() => toggleWishlist(product.id)}
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} /> Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {wishlist?.length > 0 && (
              <div className="cart-drawer-footer">
                <button
                  className="btn btn-primary cart-checkout-btn"
                  onClick={() => {
                    setWishlistOpen(false);
                    navigate('/shop');
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Premium Search Overlay Modal */}
      {searchOpen && (
        <div className="search-overlay">
          <div className="search-overlay-backdrop" onClick={() => setSearchOpen(false)} />
          <div className="search-overlay-content" data-lenis-prevent>
            <div className="container search-overlay-inner">
              <div className="search-header">
                <Search size={24} className="search-input-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search our formulas, ranges, goals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearchSubmit();
                    }
                  }}
                  autoFocus
                />
                <div className="search-close-container">
                  <button className="search-close-btn desktop-close-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                    <X size={20} />
                  </button>
                  <button className="search-close-btn-mobile" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                    <ArrowLeft size={20} /> <span>Back</span>
                  </button>
                </div>
              </div>

              {/* Dashboard Layout */}
              <div className="search-dashboard-grid">
                {/* Left Column: Sidebar Suggestions & Quick Links */}
                <div className="search-dashboard-sidebar">

                  <div className="search-sidebar-section">
                    <h4 className="search-sidebar-title">Quick Navigation</h4>
                    <div className="search-quick-links">
                      <Link to="/shop" className="search-quick-link-btn" onClick={() => setSearchOpen(false)}>Shop All Products</Link>
                      <Link to="/subscribe" className="search-quick-link-btn" onClick={() => setSearchOpen(false)}>Subscribe & Save 20%</Link>
                      <Link to="/science" className="search-quick-link-btn" onClick={() => setSearchOpen(false)}>The Science / Quality</Link>
                    </div>
                  </div>
                </div>

                {/* Right Column: Trending Products or Search Results */}
                <div className="search-dashboard-results">
                  {searchQuery.trim() === '' ? (
                    <>
                      <div className="search-results-top">
                        <h4 className="search-sidebar-title">Featured Formulations</h4>
                      </div>
                      <div className="search-results-grid">
                        {products.slice(0, 3).map((product, idx) => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            className="search-card-premium"
                            style={{ '--delay': idx * 80 }}
                            onClick={() => setSearchOpen(false)}
                          >
                            <div className="search-card-img-container" style={{ borderTop: `4px solid ${product.bgColor || 'var(--accent-primary)'}` }}>
                              <img loading="lazy" src={product.image} alt={product.name} className="search-card-img" />
                            </div>
                            <div className="search-card-details">
                              <div>
                                <span className="search-card-badge" style={{ backgroundColor: product.bgColor || 'var(--accent-primary)', color: product.range === 'CORE' ? '#15351E' : '#FFFFFF', padding: '0.2rem 0.6rem', borderRadius: '4px', opacity: 1, display: 'inline-block', marginBottom: '0.5rem' }}>{product.range}</span>
                              </div>
                              <h4 className="search-card-title">{product.name}</h4>
                              <span className="search-card-price">₹{product.price.toFixed(2)}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="search-results-top">
                        <h4 className="search-sidebar-title">Search Results ({filteredSearchProducts.length})</h4>
                        {filteredSearchProducts.length > 0 && (
                          <button className="view-all-results-btn" onClick={handleSearchSubmit}>
                            View all results
                          </button>
                        )}
                      </div>

                      {filteredSearchProducts.length > 0 ? (
                        <div className="search-results-grid">
                          {filteredSearchProducts.slice(0, 6).map((product, idx) => (
                            <Link
                              key={product.id}
                              to={`/product/${product.id}`}
                              className="search-card-premium"
                              style={{ '--delay': idx * 80 }}
                              onClick={() => setSearchOpen(false)}
                            >
                              <div className="search-card-img-container" style={{ borderTop: `4px solid ${product.bgColor || 'var(--accent-primary)'}` }}>
                                <img loading="lazy" src={product.image} alt={product.name} className="search-card-img" />
                              </div>
                              <div className="search-card-details">
                                <div>
                                  <span className="search-card-badge" style={{ backgroundColor: product.bgColor || 'var(--accent-primary)', color: product.range === 'CORE' ? '#15351E' : '#FFFFFF', padding: '0.2rem 0.6rem', borderRadius: '4px', opacity: 1, display: 'inline-block', marginBottom: '0.5rem' }}>{product.range}</span>
                                </div>
                                <h4 className="search-card-title">{product.name}</h4>
                                <span className="search-card-price">₹{product.price.toFixed(2)}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div className="search-no-results">
                          No products found for "{searchQuery}". Try searching for something else.
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Muted Esc Helper */}
              <div className="search-footer-info">
                <span>RV Nutrifoods Wellness Store Search</span>
                <span>Press <kbd className="search-esc-hint">ESC</kbd> to close</span>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
