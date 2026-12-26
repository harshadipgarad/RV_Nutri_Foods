import React from 'react';
import { Link } from 'react-router-dom';

const panels = [
  ['Daily Wellness', '/goal-turmeric.jpg', 'Turmeric roots'],
  ['Gut Health', '/goal-cumin.jpg', 'Cumin seeds on a wooden spoon', '62% 50%'],
  ['Immunity & Vitality', '/goal-turmeric-powder.jpg', 'Turmeric powder and fresh turmeric roots', '68% 50%'],
  ['Active Lifestyle', '/goal-leaves.jpg', 'Fresh green leaves', '50% 45%'],
];

const ShopByBenefit = () => (
  <section className="rv-goalp">
    {panels.map(([name, image, alt, focus]) => (
      <Link key={name} to="/shop">
        <img src={image} alt={alt} loading="lazy" style={{ objectPosition: focus }} />
        <h3>{name}</h3>
      </Link>
    ))}
  </section>
);

export default ShopByBenefit;
