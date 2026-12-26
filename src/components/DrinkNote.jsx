import React from 'react';
import { motion } from 'framer-motion';

const DrinkNote = () => (
  <motion.section className="rv-drink" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
    <h2>Make it your energy drink</h2>
    <p>Our powders can also be used in energy drinks. Stir one sachet into your drink and enjoy it your way.</p>
  </motion.section>
);

export default DrinkNote;
