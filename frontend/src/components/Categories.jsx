import React from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import './Categories.css';
const categories=[{name:'Vegetables',emoji:'🥕',sub:'Straight from the soil'},{name:'Fruit',emoji:'🍊',sub:'Sunshine in every bite'},{name:'Dairy & eggs',emoji:'🥚',sub:'Daily farm goodness'},{name:'Pantry',emoji:'🫙',sub:'Little kitchen essentials'}];
export default function Categories(){return <section className="category-section" id="shop"><div className="section-heading"><div><div className="eyebrow">THE MARKET IS OPEN</div><h2>Pick your <em>goodness.</em></h2></div><p>Little things from the farm<br/>that make a big difference.</p></div><div className="category-grid">{categories.map((c,i)=><motion.a href="#products" className="category-card" key={c.name} whileHover={{y:-7,rotate:i%2?1:-1}}><span className="cat-emoji">{c.emoji}</span><span className="cat-number">0{i+1}</span><h3>{c.name}</h3><p>{c.sub}</p><ArrowUpRight className="cat-arrow" size={19}/></motion.a>)}</div></section>}
