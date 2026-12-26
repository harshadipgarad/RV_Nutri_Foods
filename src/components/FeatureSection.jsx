import React from 'react';
import { Link } from 'react-router-dom';

const FeatureSection = () => (
  <section className="rv-why">
    <img className="rv-why-photo" src="/rv-powder-scoop.jpg" alt="A scoop of powder being poured into an RV Nutrifoods jar beside a chocolate shake" width="1800" height="1200" loading="lazy" />
    <div>
      <h2>Why RV Nutrifoods</h2>
      <p>Good health is built on small daily habits. Our range covers the essentials, so you can pick what your routine needs.</p>
      <ul>
        <li>Four everyday powders in one place</li>
        <li>Simple, clearly named products</li>
        <li>Check each label for ingredients and directions</li>
      </ul>
      <Link to="/shop" className="btn btn-primary">View products</Link>
    </div>
  </section>
);

export default FeatureSection;
