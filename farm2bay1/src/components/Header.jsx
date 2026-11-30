import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBasket } from 'lucide-react';
import { Mark } from './Doodle.jsx';
import '../styles/Header.css';

export default function Header({ cartCount, onCart }) {
  return (
    <header className="site-header">
      <div className="header-bar">
        <a className="brand" href="#home">
          <Mark size={40} />
          <span className="script">farm<i>2</i>bay</span>
        </a>

        <nav className="nav">
          <a href="#market">Market</a>
          <a href="#menu">Menu</a>
          <a href="#journey">Journey</a>
        </nav>

        <button className="basket" onClick={onCart} aria-label="Open basket">
          <ShoppingBasket size={20} />
          <span>Basket</span>
          {cartCount > 0 && (
            <motion.b key={cartCount} initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
              {cartCount}
            </motion.b>
          )}
        </button>
      </div>
    </header>
  );
}