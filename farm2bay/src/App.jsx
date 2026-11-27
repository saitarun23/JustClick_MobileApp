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
  const [toastMsg, setToastMsg] = useState('');
  const [cart, setCart] = useState({
    'dairy-1': 1,
    'veg-1': 1,
    'pickle-1': 1,
  });

  const scrollPct = useScrollProgress();
  const catalogRef = useRef(null);
  const toastTimerRef = useRef(null);

  const triggerToast = (message) => {
    setToastMsg(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2400);
  };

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
    const product = PRODUCTS.find((p) => p.id === id);
    const prevQty = cart[id] || 0;

    setCart((prev) => {
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQty;
      }
      return updated;
    });

    if (product && nextQty > prevQty) {
      triggerToast(`Tossed ${product.name} into your crate!`);
    }
  };

  const handleSelectCategory = (catId, shouldScroll = false) => {
    setActiveCategory(catId);
    if (shouldScroll && catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleVoiceSearchComplete = (spokenTerm) => {
    setActiveCategory('all');
    setSearchQuery(spokenTerm);
    triggerToast(`Voice search: "${spokenTerm}"`);
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChangeCity = (newCity) => {
    setDeliveryCity(newCity);
    triggerToast(`Bay route set to ${newCity}`);
  };

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="app-shell">
      <Header
        deliveryCity={deliveryCity}
        onChangeCity={handleChangeCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onVoiceSearchComplete={handleVoiceSearchComplete}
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

      {toastMsg && (
        <div className="harvest-toast" role="status">
          <span className="harvest-toast-badge">Farm2Bay</span>
          <span>{toastMsg}</span>
        </div>
      )}

      <SignInModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSignIn={(name) => {
          setSignedInUser(name);
          triggerToast(`Welcome to the market, ${name}!`);
        }}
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