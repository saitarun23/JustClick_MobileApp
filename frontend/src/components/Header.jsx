import React,{useState} from 'react';
import {Sprout,ShoppingBag,Menu,X} from 'lucide-react';
import './Header.css';
export default function Header({cartCount,onCart}){
 const [menuOpen,setMenuOpen]=useState(false);
 return <header className="header">
  <a className="brand" href="#home"><span className="brand-mark"><Sprout size={22}/></span><span>farm<span className="brand-two">2</span>bay<small>FROM SOIL TO SOUL</small></span></a>
  <nav className={menuOpen?'nav nav-open':'nav'}><a href="#story" onClick={()=>setMenuOpen(false)}>Our story</a><a href="#shop" onClick={()=>setMenuOpen(false)}>Market</a><a href="#how" onClick={()=>setMenuOpen(false)}>How it works</a></nav>
  <div className="header-actions"><button className="icon-button cart-button" onClick={onCart}><ShoppingBag size={19}/><span>Basket</span>{cartCount>0&&<b>{cartCount}</b>}</button><button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button></div>
 </header>
}
