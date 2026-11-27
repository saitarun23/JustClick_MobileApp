import React, { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/products';
import { CurvedPosterArch, FarmTruckIllustration } from './Illustrations';
import '../styles/banner.css';

export default function PromoBanner({ onOrderNow }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section className="promo-banner-section">
      <div className="store-container">
        <div
          className="promo-banner-card"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Decorative Corner Rivets & Retro Sunburst */}
          <span className="poster-rivet rivet-tl" aria-hidden="true" />
          <span className="poster-rivet rivet-tr" aria-hidden="true" />
          <span className="poster-rivet rivet-bl" aria-hidden="true" />
          <span className="poster-rivet rivet-br" aria-hidden="true" />
          <div className="poster-sunburst" aria-hidden="true" />

          <div className="promo-banner-content">
            <div className="poster-arch-wrap">
              <CurvedPosterArch text="LOCAL FARMS PRESENT" />
            </div>

            <span className="promo-eyebrow-stamp">{currentSlide.eyebrow}</span>
            <h1>{currentSlide.title}</h1>
            <p className="promo-sub-copy">
              Hand-harvested at dawn, packed in breathable wooden crates &amp; glass jars, and driven straight to your bay.
            </p>

            <div className="promo-cta-row">
              <button
                type="button"
                className="promo-order-btn"
                onClick={() => onOrderNow(currentSlide.targetCategory)}
              >
                <span>{currentSlide.cta}</span>
                <span aria-hidden="true">→</span>
              </button>

              <a href="#our-journey" className="promo-journey-link">
                See Truck Route
              </a>
            </div>
          </div>

          <div className="promo-banner-visual">
            <FarmTruckIllustration className="banner-truck-hero" />
            <div className="banner-ground-line" aria-hidden="true" />
          </div>

          <div className="banner-dots" role="tablist" aria-label="Banner Slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                className={`banner-dot ${activeSlide === idx ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}