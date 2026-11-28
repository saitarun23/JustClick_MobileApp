import React from 'react';
import './Ticker.css';
export default function Ticker(){return <section className="ticker" aria-label="Farm to home promise"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>GROWN WITH CARE <b>✳</b> DELIVERED WITH LOVE <b>✳</b> GOODNESS FROM THE GROUND UP <b>✳</b></span>)}</div></section>}
