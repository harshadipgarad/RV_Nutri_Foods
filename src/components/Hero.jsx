import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const query = '(max-width: 800px)';

const Hero = () => {
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches);
  const [ended, setEnded] = useState(false);
  const video = useRef(null);
  // loop: hold the product for 5 seconds, then play the film again
  useEffect(() => {
    if (!ended) return;
    const timer = setTimeout(() => {
      const v = video.current;
      if (!v || v.error) return;
      v.currentTime = 0;
      v.play().catch(() => {});
    }, 5000);
    return () => clearTimeout(timer);
  }, [ended]);
  useEffect(() => {
    const m = window.matchMedia(query);
    const update = () => setMobile(m.matches);
    m.addEventListener('change', update);
    return () => m.removeEventListener('change', update);
  }, []);
  const name = mobile ? 'hero-mobile' : 'hero-desktop';

  return (
    <section className="rv-film">
      <video ref={video} key={name} src={`/${name}.mp4`} poster={`/${name}.jpg`} autoPlay muted playsInline preload="auto" onPlay={() => setEnded(false)} onEnded={() => setEnded(true)} onError={() => setEnded(true)} />
      <img className={`rv-film-end ${ended ? 'show' : ''}`} src={`/hero-end-${mobile ? 'mobile' : 'desktop'}.jpg`} alt="" />
      <img className={`rv-film-product ${ended ? 'show' : ''}`} src="/hero-product.png" alt="Golden Elixir sachet and box by RV NutriFoods" />
      <motion.div className="rv-film-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}>
        <h1>RV NutriFoods powders with Himalayan Turmeric</h1>
        <p>100% Natural</p>
        <Link to="/shop" className="rv-film-btn">Shop the powders</Link>
      </motion.div>
    </section>
  );
};

export default Hero;
