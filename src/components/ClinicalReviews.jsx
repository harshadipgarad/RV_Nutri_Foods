import React, { useRef, useContext, useState } from 'react';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const ClinicalReviews = () => {
  const { products } = useContext(AppContext);
  const sectionRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const isAnimating = useRef(false);
  const timerRef = useRef(null);

  const reviews = [

    {
      id: 1,
      quote: "Recorded a 40% improvement in deep sleep latency and significant reduction in waking cortisol levels after 14 days of sustained L-Leucine supplementation protocol.",
      author: "Dr. E. Carter",
      title: "Sleep Architecture Specialist",
      productId: 5
    },
    {
      id: 2,
      quote: "Demonstrated measurable increases in sustained cardiovascular output and enhanced neuroplasticity markers during high-stress cognitive testing phases.",
      author: "M. Reynolds",
      title: "Lead Neurophysiologist",
      productId: 2
    },
    {
      id: 3,
      quote: "Structural biomarkers indicated fortified bone mineral density alongside a robust, normalized immune response under exhaustive physical load.",
      author: "Dr. J. Vance",
      title: "Clinical Biomarker Analysis",
      productId: 7
    },
    {
      id: 4,
      quote: "Comprehensive micronutrient profiling showed 100% elimination of common nutritional deficits and sustained energy markers throughout prolonged high-intensity training cycles.",
      author: "Dr. S. Thorne",
      title: "Sports Dietitian",
      productId: 4
    }
  ];

  const handleNext = () => {
    if (isAnimating.current) return;
    setPrevIndex(currentIndex);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
    resetTimer();
  };

  const handlePrev = () => {
    if (isAnimating.current) return;
    setPrevIndex(currentIndex);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    resetTimer();
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isAnimating.current) {
        setPrevIndex(currentIndex);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
      }
    }, 4500);
  };

  React.useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!isAnimating.current) {
        setPrevIndex(currentIndex);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
      }
    }, 4500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  useGSAP(() => {
    const items = reviews.map((_, i) => ({
      textWrap: document.querySelectorAll('.review-text-anim')[i],
      imgWrap: document.querySelectorAll('.review-img-anim')[i],
      img: document.querySelectorAll('.cr-main-img')[i],
      info: document.querySelectorAll('.review-info-anim')[i],
    }));

    if (currentIndex === prevIndex) {
      for (let i = 0; i < items.length; i++) {
        if (i === currentIndex) {
          gsap.set(items[i].textWrap, { y: 0, autoAlpha: 1 });
          gsap.set(items[i].info, { y: 0, autoAlpha: 1 });
          gsap.set(items[i].imgWrap, { autoAlpha: 1 });
          gsap.set(items[i].img, { scale: 1 });
        } else {
          gsap.set(items[i].textWrap, { y: 50, autoAlpha: 0 });
          gsap.set(items[i].info, { y: 0, autoAlpha: 0 });
          gsap.set(items[i].imgWrap, { autoAlpha: 0 });
          gsap.set(items[i].img, { scale: 1.05 });
        }
      }
      return;
    }

    isAnimating.current = true;
    
    const transitionDur = 0.8;
    const tl = gsap.timeline({
      onComplete: () => { isAnimating.current = false; }
    });

    tl.to(items[prevIndex].imgWrap, { autoAlpha: 0, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .to(items[prevIndex].info, { autoAlpha: 0, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .to(items[currentIndex].imgWrap, { autoAlpha: 1, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .fromTo(items[currentIndex].info, { autoAlpha: 0 }, { autoAlpha: 1, duration: transitionDur, ease: 'power2.inOut' }, 0)
      .fromTo(items[currentIndex].img, { scale: 1.05 }, { scale: 1, duration: transitionDur, ease: 'power2.out' }, 0)
      .to(items[prevIndex].textWrap, { y: -20, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, 0)
      .fromTo(items[currentIndex].textWrap, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.out' }, 0.4);

  }, { dependencies: [currentIndex], scope: sectionRef });

  return (
    <section ref={sectionRef} className="clinical-reviews-section">
      <div className="container h-full flex flex-col justify-center">

        {/* Header */}
        <motion.div 
          className="reviews-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="reviews-title">Clinical Validation & Efficacy</h2>
          <div className="reviews-stars-summary">
            <div className="stars-flex">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#FFFFFF" color="#FFFFFF" />)}
            </div>
            <p>10,000+ VERIFIED CLINICAL OUTCOMES</p>
          </div>
        </motion.div>

        {/* Scrollytelling Content */}
        <div className="reviews-carousel relative-wrapper">

          <div className="review-content-col gsap-text-wrap cr-text-col">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className="review-text-anim gsap-item gap-8"
                style={{
                  opacity: index === 0 ? 1 : 0,
                  visibility: index === 0 ? 'visible' : 'hidden'
                }}
              >
                <div className="review-author-stars">
                  <div className="stars-flex">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--text-primary)" color="var(--text-primary)" />)}
                  </div>
                  <span className="author-name">{review.author}, {review.title}</span>
                </div>
                <h3 className="review-quote-large m-0">
                  "{review.quote}"
                </h3>
              </div>
            ))}
          </div>

          <div className="review-product-col gsap-img-wrap">
            {reviews.map((review, index) => {
              const relatedProduct = products.find(p => p.id === review.productId) || products[0];
              return (
                <div key={review.id} className="gsap-item gap-4" style={{ zIndex: index, pointerEvents: 'none' }}>
                  <div
                    className="review-product-image-wrap review-img-anim mx-auto"
                    style={{
                      opacity: index === 0 ? 1 : 0,
                      visibility: index === 0 ? 'visible' : 'hidden',
                      position: 'relative',
                      overflow: 'hidden',
                      pointerEvents: 'auto',
                      aspectRatio: '1 / 1',
                      width: '100%',
                      maxWidth: '320px',
                      transform: 'none'
                    }}
                  >
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="cr-main-img"
                      style={{
                        transform: index === 0 
                          ? (relatedProduct.range === 'PRIME' ? 'scale(1.05)' : 'scale(1.25)') 
                          : (relatedProduct.range === 'PRIME' ? 'scale(1.1)' : 'scale(1.3)'),
                        objectPosition: relatedProduct.range === 'PRIME' ? '55% 60%' : '70% 60%',
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'opacity 0.4s ease',
                        zIndex: 2
                      }}
                    />
                    <img
                      src={
                        relatedProduct.category === 'Sleep' ? (relatedProduct.range === 'PRIME' ? '/panel_core_sleep&recovery.png' : '/panel_core_sleep&recovery.png') :
                        relatedProduct.category === 'Heart' ? (relatedProduct.range === 'PRIME' ? '/panel_prime_heart&brain.png' : '/panel_core_heart&brain.png') :
                        relatedProduct.category === 'Bone' ? (relatedProduct.range === 'PRIME' ? '/panel_prime_bone&immunity.png' : '/panel_core_bone&immunity.png') :
                        (relatedProduct.range === 'PRIME' ? '/panel_prime_dailyfoundation.png' : '/panel_core_dailyfoundation.png')
                      }
                      alt={`${relatedProduct.name} lifestyle`}
                      className="cr-hover-img"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'opacity 0.4s ease',
                        opacity: 0,
                        zIndex: 1
                      }}
                    />
                  </div>
                  <div
                    className="review-product-details review-info-anim h-[80px] mx-auto w-full"
                    style={{
                      opacity: index === 0 ? 1 : 0,
                      visibility: index === 0 ? 'visible' : 'hidden',
                      maxWidth: '320px',
                      transform: 'none'
                    }}
                  >
                    <h4>{relatedProduct.name}</h4>
                    <p className="rp-subtitle">{relatedProduct.subtitle}</p>
                    <p className="rp-price">₹{relatedProduct.price.toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="cr-nav-buttons">
            <button 
              className="cr-nav-btn"
              onClick={handlePrev}
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              className="cr-nav-btn"
              onClick={handleNext}
            >
              <ArrowRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ClinicalReviews;
