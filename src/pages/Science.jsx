import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sprout, Leaf, BadgeCheck, Sun } from 'lucide-react';
import { LeafArt } from '../components/Botanicals';
import './Science.css';

const pillars = [
  { title: 'Himalayan Turmeric', desc: 'The golden ingredient at the heart of our brand.', icon: Sprout },
  { title: 'Natural Ingredients', desc: 'Carefully selected 100% natural ingredients.', icon: Leaf },
  { title: 'Quality & Purity', desc: 'A focus on quality and purity in what we make.', icon: BadgeCheck },
  { title: 'Everyday Wellness', desc: 'Made to fit simply into your daily routine.', icon: Sun },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Science = () => (
  <main className="sci">
    <section className="sci-hero">
      <motion.div className="sci-copy" {...rise()}>
        <span className="sci-eyebrow">100% Natural Nutrition &amp; Wellness</span>
        <h1>Rooted in Nature. <em>Driven by Natural Wellness.</em></h1>
        <p>At RV NutriFoods, we believe wellness begins with nature. Our products are crafted with carefully selected 100% natural ingredients, focusing on quality, purity and everyday wellness.</p>
        <Link to="/shop" className="btn btn-primary">Shop the powders</Link>
      </motion.div>

      <motion.div className="sci-visual" {...rise(0.15)}>
        <span className="sci-blob sci-blob-a" aria-hidden="true" />
        <span className="sci-blob sci-blob-b" aria-hidden="true" />
        <LeafArt className="sci-leaf" />
        <figure className="sci-photo">
          <div className="sci-cutout">
            <span className="sci-shadow" aria-hidden="true" />
            <img
              src="/turmeric-cutout-2103.webp"
              srcSet="/turmeric-cutout-1100.webp 1100w, /turmeric-cutout-2103.webp 2103w"
              sizes="(max-width: 900px) min(92vw, 640px), 640px"
              width="2103" height="1086" fetchPriority="high" decoding="async"
              alt="Turmeric powder heaped in a clay pot with fresh turmeric roots, sliced turmeric and green leaves"
            />
          </div>
          <figcaption>Himalayan Turmeric</figcaption>
        </figure>
      </motion.div>
    </section>

    <section className="sci-himalaya">
      <div className="sci-valley">
        <img src="/himalaya-valley.jpg" alt="A river winding through a forested Himalayan valley under clouds" loading="lazy" />
        <h2>Inspired by the Himalayas</h2>
      </div>
      <div className="sci-story" id="turmeric">
        <motion.div {...rise()}>
          <h2>Himalayan Turmeric at the heart</h2>
          <p>Our powders are made with Himalayan Turmeric and carefully selected 100% natural ingredients, for simple everyday wellness.</p>
        </motion.div>
        <motion.img {...rise(0.1)} src="/himalaya-terraces.jpg" alt="Terraced fields above a misty mountain valley" loading="lazy" />
      </div>
    </section>

    <section className="sci-pillars" id="section-3">
      {pillars.map(({ title, desc, icon: Icon }, i) => (
        <motion.article key={title} id={{ 'Natural Ingredients': 'ingredients', 'Quality & Purity': 'quality' }[title]} {...rise(i * 0.1)}>
          <span><Icon size={26} strokeWidth={1.5} /></span>
          <h3>{title}</h3>
          <p>{desc}</p>
        </motion.article>
      ))}
    </section>
  </main>
);

export default Science;
