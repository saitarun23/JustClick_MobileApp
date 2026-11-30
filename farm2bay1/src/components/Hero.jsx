import React, { useCallback, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_IMAGES, findImage } from '../images.js';
import '../styles/Hero.css';

/* ------------------------------------------------------------------
   EDIT THIS LIST. One object = one slide.
   image : a word from the file name in src/assets/images
   bg    : wash color on the left     color : accent color
   ------------------------------------------------------------------ */
const SLIDES = [
  {
    image: 'vegetable',
    tag: 'Straight from the farm',
    title: 'Fresh',
    accent: 'Vegetables',
    text: 'Crisp greens, ripe tomatoes and roots, picked at sunrise.',
    cta: 'Shop vegetables',
    bg: '#1d4936',
    color: '#78be21',
  },
  {
    image: 'fruits',
    tag: 'Naturally ripened',
    title: 'Sweet',
    accent: 'Fruits',
    text: 'Juicy seasonal fruit from local orchards, never stored for weeks.',
    cta: 'Shop fruit',
    bg: '#7a2e1d',
    color: '#f4b860',
  },
  {
    image: 'powder',
    tag: 'Stone ground',
    title: 'Pure',
    accent: 'Flour & Spices',
    text: 'Freshly milled flour and hand-ground spices in small batches.',
    cta: 'Shop pantry',
    bg: '#4a3220',
    color: '#e5b844',
  },
  {
    image: 'dairy',
    tag: 'Farm daily',
    title: 'Fresh',
    accent: 'Dairy',
    text: 'Milk and butter from nearby farms, collected every morning.',
    cta: 'Shop dairy',
    bg: '#23424f',
    color: '#9fd8e6',
  },
];

const SLIDE_MS = 3000; // 3 seconds

export default function Hero() {
  const slides = useMemo(
    () =>
      SLIDES.map((s, idx) => ({
        ...s,
        url: findImage(s.image) || ALL_IMAGES[idx]?.url || null,
      })),
    []
  );

  const n = slides.length;
  const [st, setSt] = useState({ i: 0, prev: n - 1 });
  const { i, prev } = st;

  const go = useCallback(
    (to) => setSt((s) => ({ prev: s.i, i: (to + n) % n })),
    [n]
  );

  const cur = slides[i];

  return (
    <section
      className="hf"
      id="home"
      style={{ '--bg': cur.bg, '--accent': cur.color }}
    >
      {/* full screen images, circle reveal */}
      <div className="hf-imgs">
        {slides.map((s, k) => {
          const cls = k === i ? 'hf-img on' : k === prev ? 'hf-img prev' : 'hf-img';
          return (
            <div key={k} className={cls}>
              {s.url && <img src={s.url} alt={s.accent} draggable={false} />}
            </div>
          );
        })}
      </div>

      {/* light color wash behind the text */}
      <div className="hf-wash" />

      {/* text */}
      <div className="hf-wrap">
        <div className="hf-text" key={i}>
          <span className="hf-tag">{cur.tag}</span>
          <h1 className="script hf-title">
            {cur.title} <span>{cur.accent}</span>
          </h1>
          <p className="hf-sub">{cur.text}</p>
          <a href="#market" className="hf-cta">
            {cur.cta} <ArrowRight size={20} />
          </a>
        </div>
      </div>

      {/* progress lines: each fills in 3 seconds, never pauses */}
      <div className="hf-lines">
        {slides.map((s, k) => (
          <button key={k} onClick={() => go(k)} aria-label={s.accent} className={k === i ? 'on' : ''}>
            <span>
              {k === i && (
                <i
                  key={`${i}-bar`}
                  style={{ animationDuration: `${SLIDE_MS}ms` }}
                  onAnimationEnd={() => go(i + 1)}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}