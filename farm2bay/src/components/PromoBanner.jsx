import React, { useState } from 'react';
import { HERO_SLIDES } from '../data/products';
import { BannerCrateArtwork } from './Illustrations';
import '../styles/banner.css';

export default function PromoBanner({ onOrderNow }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section className="promo-banner-section">
      <div className="store-container">
        <div
          className="promo-banner-card"
          style={{ background: currentSlide.bgGradient }}
        >
          <div className="promo-banner-content">
            <span className="promo-eyebrow">{currentSlide.eyebrow}</span>
            <h1>{currentSlide.title}</h1>
            <button
              type="button"
              className="promo-order-btn"
              onClick={() => onOrderNow(currentSlide.targetCategory)}
            >
              <span>{currentSlide.cta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="promo-banner-visual">
            <BannerCrateArtwork />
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