import React from 'react';
import {motion} from 'motion/react';
import {ArrowDown,ArrowRight,Leaf,Truck} from 'lucide-react';
import BasketArt from './BasketArt.jsx';
import './Hero.css';
export default function Hero(){
 return <section className="hero" id="home">
  <div className="hero-bg-line line-one"/><div className="hero-bg-line line-two"/>
  <div className="hero-copy">
   <motion.div className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}><span className="eyebrow-dot"/> A LITTLE CLOSER TO THE FARM</motion.div>
   <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.1}}>Good food.<br/><em>Good roots.</em></motion.h1>
   <motion.p className="hero-desc" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>Fresh-from-the-farm favourites, travelling a shorter road to your table. That's the Farm2Bay way.</motion.p>
   <motion.div className="hero-cta" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.35}}><a className="btn-primary" href="#shop">Shop the harvest <ArrowRight size={17}/></a><a className="text-link" href="#story">Meet our farmers <ArrowDown size={16}/></a></motion.div>
   <div className="hero-note"><span className="mini-stamp">F2B<br/>✳</span><span><b>Freshness, not fuss.</b><br/>A happier everyday basket.</span></div>
  </div>
  <div className="hero-art"><motion.div className="art-sun" animate={{rotate:360}} transition={{duration:50,repeat:Infinity,ease:'linear'}}/><motion.div className="art-basket" initial={{opacity:0,scale:.85,rotate:5}} animate={{opacity:1,scale:1,rotate:0}} transition={{type:'spring',delay:.25,duration:1}}><BasketArt/></motion.div><motion.div className="floating-label label-top" animate={{y:[0,-7,0]}} transition={{duration:4,repeat:Infinity}}><Leaf size={14}/> FARM FRESH</motion.div><motion.div className="floating-label label-bottom" animate={{y:[0,7,0]}} transition={{duration:3.5,repeat:Infinity}}><Truck size={15}/> ON ITS WAY</motion.div><div className="art-ground"/></div>
  <div className="hero-bottom"><span>01 / THE GOOD STUFF</span><span>SCROLL FOR THE MARKET <ArrowDown size={13}/></span></div>
 </section>;
}
