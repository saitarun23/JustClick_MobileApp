import React, { useMemo, useRef, useState } from 'react';
import { PRODUCTS } from './data/products';
import { useScrollProgress } from './hooks/useScrollReveal';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import PromoBanner from './components/PromoBanner';
import CategoriesSection from './components/CategoriesSection';
import OurJourney from './components/OurJourney';
import CartDrawer from './components/CartDrawer';
import SignInModal from './components/SignInModal';
import Footer from './components/Footer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('500081, Hyderabad');
  const [signInOpen, setSignInOpen] = useState(false);
  const [signedInUser, setSignedInUser] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({
    'dairy-1': 1,
    'veg-1': 1,
    'pickle-1': 1,
  });

  const scrollPct = useScrollProgress();
  const catalogRef = useRef(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return product ? { ...product, qty } : null;
      })
      .filter(Boolean);
  }, [cart]);

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const updateQty = (id, nextQty) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQty;
      }
      return updated;
    });
  };

  const handleSelectCategory = (catId, shouldScroll = false) => {
    setActiveCategory(catId);
    if (shouldScroll && catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <Header
        deliveryCity={deliveryCity}
        onChangeCity={setDeliveryCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        signedInUser={signedInUser}
        onOpenSignIn={() => setSignInOpen(true)}
        scrollPct={scrollPct}
      />

      <main id="top">
        <PromoBanner onOrderNow={(cat) => handleSelectCategory(cat, true)} />

        <CategoriesSection
          catalogRef={catalogRef}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          filteredProducts={filteredProducts}
          cart={cart}
          onUpdateQty={updateQty}
          onResetFilters={() => {
            setSearchQuery('');
            setActiveCategory('all');
          }}
        />

        <OurJourney />
      </main>

      <Footer />

      <SignInModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSignIn={(name) => setSignedInUser(name)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={updateQty}
        onClearCart={() => setCart({})}
      />
    </div>
  );
}