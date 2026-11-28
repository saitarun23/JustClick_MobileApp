import React from 'react';
import './HowItWorks.css';
const steps=[{emoji:'🧺',title:'Fill your basket',text:'Pick the fresh things your kitchen needs.'},{emoji:'🌿',title:'We gather goodness',text:'Our farm partners pack your picks with care.'},{emoji:'🚲',title:'At your doorstep',text:'A short trip from our hands to yours.'}];
export default function HowItWorks(){return <section className="how-section" id="how"><div className="eyebrow">THREE LITTLE STEPS</div><h2>Farm to bay. <em>Easy as pie.</em></h2><div className="steps">{steps.map((s,i)=><div className="step" key={s.title}><div className="step-icon">{s.emoji}</div><span>0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></section>}
