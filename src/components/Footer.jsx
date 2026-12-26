import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dna, ShieldCheck, Beaker, Truck, IndianRupee, Headset } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <footer className="footer rvf">
      <div className="container rvf-grid">
        <div className="rvf-brand">
          <p>Natural wellness powders with Himalayan Turmeric.</p>
          <ul className="rvf-india">
            <li><Truck size={15} strokeWidth={1.5} aria-hidden="true" /><span>PAN India Shipping</span></li>
            <li><IndianRupee size={15} strokeWidth={1.5} aria-hidden="true" /><span>All prices in INR (₹)</span></li>
            <li><Headset size={15} strokeWidth={1.5} aria-hidden="true" /><Link to="/about-contact#contact">Customer Support: Write to us</Link></li>
          </ul>
        </div>

        <nav className="footer-links" aria-label="Shop">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/shop">Shop All</Link></li>
            <li><Link to="/subscribe">Subscribe &amp; Save</Link></li>
          </ul>
        </nav>

        <nav className="footer-links" aria-label="About & Science">
          <h4>About &amp; Science</h4>
          <ul>
            <li><Link to="/science">The Science</Link></li>
            <li><Link to="/blog">Scientific Blog</Link></li>
            <li><Link to="/about-contact">About &amp; Contact</Link></li>
          </ul>
        </nav>

        <nav className="footer-links" aria-label="Policies">
          <h4>Policies</h4>
          <ul>
            <li><Link to="/legal?doc=shipping">Shipping Policy</Link></li>
            <li><Link to="/legal?doc=shipping">Returns &amp; Refunds</Link></li>
            <li><Link to="/legal?doc=privacy">Privacy Policy</Link></li>
            <li><Link to="/legal?doc=terms">Terms of Service</Link></li>
            <li><Link to="/legal?doc=cookies">Cookie Policy</Link></li>
          </ul>
        </nav>

        <div className="footer-newsletter rvf-news" id="newsletter">
          <h4>Stay in touch</h4>
          <p>News about our powders and offers.</p>
          <form onSubmit={handleSubmit} className="newsletter-form-premium" style={{ maxWidth: '350px' }}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
                className={status === 'error' ? 'input-error' : ''}
              />
              <button type="submit" aria-label="Submit Email">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          {status === 'success' && <p className="form-feedback success">✓ You're on the list. Welcome.</p>}
          {status === 'error' && <p className="form-feedback error">Please enter a valid email address.</p>}
        </div>
      </div>

      <div className="container rvf-bottom">
        <p className="footer-copyright">&copy; {new Date().getFullYear()} RV Nutrifoods. All rights reserved.</p>
        <div className="rvf-trust">
          <span><Dna size={16} strokeWidth={1.5} />Natural Ingredients</span>
          <span><Beaker size={16} strokeWidth={1.5} />Everyday Nutrition</span>
          <span><ShieldCheck size={16} strokeWidth={1.5} />Daily Essentials</span>
        </div>
        <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
