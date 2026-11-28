import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Ticker from './components/Ticker.jsx';
import Categories from './components/Categories.jsx';
import Products from './components/Products.jsx';
import Story from './components/Story.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Closing from './components/Closing.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';

const PRODUCTS = [
  {name:'Farm tomatoes',type:'Picked this morning',price:42,unit:'500 g',emoji:'🍅',color:'#f4c9ad',tag:'Fresh pick'},
  {name:'Tender spinach',type:'Leafy & lovely',price:28,unit:'1 bunch',emoji:'🥬',color:'#c9d9a8',tag:'Local farm'},
  {name:'Sweet bananas',type:'Naturally ripened',price:55,unit:'6 pieces',emoji:'🍌',color:'#f0d99c',tag:'Best seller'},
  {name:'Country carrots',type:'Crunch from the soil',price:48,unit:'500 g',emoji:'🥕',color:'#f1c6a1',tag:'Seasonal'},
];

export default function App(){
  const [cart,setCart]=useState({});
  const [cartOpen,setCartOpen]=useState(false);
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  const add=(name)=>setCart(prev=>({...prev,[name]:(prev[name]||0)+1}));
  const remove=(name)=>setCart(prev=>{const next={...prev};if(next[name]<=1)delete next[name];else next[name]--;return next});
  const total=PRODUCTS.reduce((sum,p)=>sum+p.price*(cart[p.name]||0),0);
  return <div className="site-shell">
    <div className="announcement"><span>✳</span> GOOD FOOD, GROWN WITH CARE <span>•</span> DELIVERED WITH A LITTLE LOVE <span>✳</span></div>
    <Header cartCount={count} onCart={()=>setCartOpen(true)} />
    <main>
      <Hero />
      <Ticker />
      <Categories />
      <Products products={PRODUCTS} cart={cart} add={add} remove={remove}/>
      <Story />
      <HowItWorks />
      <Closing />
    </main>
    <Footer />
    <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} products={PRODUCTS} cart={cart} add={add} remove={remove} total={total}/>
  </div>;
}
