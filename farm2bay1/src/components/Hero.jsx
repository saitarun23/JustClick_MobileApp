import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sprout, Package, Truck, Home, Leaf } from 'lucide-react';
import { Stall, TruckArt } from './Art.jsx';
import '../styles/Hero.css';

const ROUTE = [Sprout, Package, Truck, Home];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span>Farm</span>
            <span className="h-ico"><Sprout /></span>
            <span>to</span>
            <span className="h-ico alt"><Truck /></span>
            <em className="script">Bay.</em>
          </motion.h1>

          <div className="route" aria-hidden="true">
            {ROUTE.map((Icon, i) => (
              <React.Fragment key={i}>
                <span className="route-node" style={{ animationDelay: `${i * 2 - 0.3}s` }}>
                  <Icon size={20} />
                </span>
                {i < ROUTE.length - 1 && <i className="route-link" />}
              </React.Fragment>
            ))}
            <span className="route-dot" />
          </div>

          <a className="btn-primary" href="#picks">
            Shop <ArrowRight size={18} />
          </a>
        </div>

        <div className="hero-art">
          <Stall />
          <motion.span className="chip chip-a" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            <Leaf size={22} />
          </motion.span>
          <motion.span className="chip chip-b" animate={{ y: [0, 8, 0] }} transition={{ duration: 3.6, repeat: Infinity }}>
            <Truck size={22} />
          </motion.span>
        </div>
      </div>

      <div className="hero-road" aria-hidden="true">
        <motion.div
          className="hero-truck"
          animate={{ x: ['-20vw', '110vw'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        >
          <TruckArt />
        </motion.div>
      </div>
    </section>
  );
}