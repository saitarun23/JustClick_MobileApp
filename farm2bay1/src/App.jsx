import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Market from './components/Market.jsx';
import Products from './components/Products.jsx';
import Journey from './components/Journey.jsx';
import Closing from './components/Closing.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { PRODUCTS } from './products/data.js';

export default function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (name) => setCart((prev) => ({ ...prev, [name]: (prev[name] || 0) + 1 }));
  const remove = (name) =>
    setCart((prev) => {
      const next = { ...prev };
      if (next[name] <= 1) delete next[name];
      else next[name]--;
      return next;
    });
  const total = PRODUCTS.reduce((sum, p) => sum + p.price * (cart[p.name] || 0), 0);

  return (
    <>
      <Header cartCount={count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Market />
        <Products products={PRODUCTS} cart={cart} add={add} remove={remove} />
        <Journey />
        <Closing />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        products={PRODUCTS}
        cart={cart}
        add={add}
        remove={remove}
        total={total}
      />
    </>
  );
}