import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Sprout, BadgeCheck, Sun } from 'lucide-react';
import { supabase } from '../supabaseClient';
import './AboutStory.css';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const values = [
  { title: 'Himalayan Turmeric', desc: 'The golden ingredient at the heart of every blend.', icon: Sprout },
  { title: 'Natural ingredients', desc: 'Carefully selected 100% natural ingredients.', icon: Leaf },
  { title: 'Quality and purity', desc: 'Close attention to what goes into each sachet.', icon: BadgeCheck },
  { title: 'Everyday wellness', desc: 'One sachet, one simple habit.', icon: Sun },
];

const AboutContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{
          name: formData.name,
          email: formData.email,
          message: formData.message
        }]);

      if (error) {
        console.error('Error sending message:', error);
        alert('Could not send message. Please try again.');
        return;
      }

      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 4000);
    }
  };

  return (
    <main className="story">
      <section className="about-rv">
        <motion.div className="about-rv-copy" {...rise()}>
          <span className="about-rv-label">ABOUT RV NUTRIFOODS</span>
          <h1>Nature’s Purity. Your Everyday Wellness.</h1>
          <p>At RV Nutrifoods, we believe that better wellness begins with nature. We bring you thoughtfully formulated nutrition products made with 100% natural ingredients, including Himalayan Turmeric. Our mission is to make everyday wellness simple through nature-inspired nutrition and quality you can trust.</p>
          <div className="story-actions">
            <Link to="/shop" className="story-btn">EXPLORE PRODUCTS</Link>
            <Link to="/about-contact#our-story" className="story-btn ghost">OUR STORY</Link>
          </div>
        </motion.div>
        <motion.figure {...rise(0.2)}>
          <img src="/himalaya-valley.jpg" alt="Green Himalayan valley with a river, mountains and clouds" />
        </motion.figure>
      </section>

      <section className="story-values" id="our-story">
        <h2>What we care about</h2>
        <div>
          {values.map(({ title, desc, icon: Icon }) => (
            <article key={title}>
              <Icon size={30} strokeWidth={1.25} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story-turmeric">
        <img src="/science-turmeric.jpg" alt="Turmeric powder in a wooden bowl with fresh turmeric and ginger" loading="lazy" />
        <div>
          <h2>Himalayan Turmeric at the heart</h2>
          <p>It is the golden ingredient behind our brand. Stir one sachet into warm water or milk and make it part of your day.</p>
          <Link to="/shop" className="story-btn">Find your powder</Link>
        </div>
      </section>

      <section className="story-contact" id="contact">
        <div>
          <h2>Talk to us</h2>
          <p>Questions about our powders or your order? Send us a message.</p>
        </div>
        <form onSubmit={handleSubmit}>
          {[['name', 'Name', 'text'], ['email', 'Email address', 'email']].map(([key, label, type]) => (
            <label key={key}>{label}
              <input type={type} required value={formData[key]} onChange={e => setFormData({ ...formData, [key]: e.target.value })} />
            </label>
          ))}
          <label>Message
            <textarea rows={4} required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
          </label>
          <button type="submit" className="story-btn">Send message</button>
          {formSubmitted && <p role="status">Thank you. Your message has been sent.</p>}
        </form>
      </section>
    </main>
  );
};

export default AboutContact;
