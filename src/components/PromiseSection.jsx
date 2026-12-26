import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, BadgeCheck, Search, ShieldCheck } from 'lucide-react';
import { LeafArt, MoleculeArt } from './Botanicals';
import './PromiseSection.css';

const features = [
  { title: '100% Natural Ingredients', desc: 'Carefully selected natural ingredients for everyday wellness.', icon: Leaf },
  { title: 'Quality Focused', desc: 'A strong focus on ingredient quality and product standards.', icon: BadgeCheck },
  { title: 'Ingredient Transparency', desc: 'Clear ingredient information so customers know what they choose.', icon: Search },
  { title: 'Quality Assurance', desc: 'Committed to maintaining product quality and consistency.', icon: ShieldCheck },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const PromiseSection = () => (
  <section className="pms">
    <div className="pms-inner">
      <motion.div className="pms-visual" {...rise()}>
        <MoleculeArt className="pms-molecule pms-molecule-a" />
        <MoleculeArt className="pms-molecule pms-molecule-b" />
        <LeafArt className="pms-leaf" />
        <img className="pms-scope" src="/promise-microscope.png" alt="Laboratory microscope" />
        <img className="pms-disc pms-disc-a" src="/goal-turmeric-powder.jpg" alt="Turmeric powder and fresh turmeric roots" />
        <img className="pms-disc pms-disc-b" src="/goal-leaves.jpg" alt="Fresh green leaves" />
      </motion.div>

      <div className="pms-copy">
        <motion.div {...rise(0.1)}>
          <span className="pms-eyebrow">The RV NutriFoods Promise</span>
          <h2>
            <strong>100%</strong> Natural.
            <span>Wellness You Can Trust.</span>
          </h2>
          <p>At RV NutriFoods, we focus on natural ingredients, quality-conscious formulations and transparency to make everyday wellness a better experience.</p>
        </motion.div>

        <div className="pms-cards">
          {features.map(({ title, desc, icon: Icon }, i) => (
            <motion.article key={title} {...rise(0.15 + i * 0.1)}>
              <Icon size={28} strokeWidth={1.5} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default PromiseSection;
