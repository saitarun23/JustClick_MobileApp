import React, { useId } from 'react';

/* =========================================================
1. BRAND EMBLEM & FARMER'S MARKET POSTER TITLE (FARM2BAY)
   ========================================================= */
export function Farm2BayLogoMark({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="50"
        height="50"
        rx="14"
        fill="#fffdf8"
        stroke="#1c261a"
        strokeWidth="3"
      />
      <circle cx="28" cy="28" r="20" fill="#78be21" fillOpacity="0.24" />
      <path
        d="M28 31C28 21 34 14 42 14C42 23 36 31 28 31Z"
        fill="#78be21"
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M28 31C28 22 21 17 14 17C14 25 20 31 28 31Z"
        fill="#a3e635"
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect
        x="14"
        y="33"
        width="28"
        height="11"
        rx="3"
        fill="#dda15e"
        stroke="#1c261a"
        strokeWidth="2.4"
      />
      <line x1="28" y1="28" x2="28" y2="33" stroke="#1c261a" strokeWidth="2.4" />
    </svg>
  );
}

export function CurvedPosterArch({ text = 'LOCAL FARMS PRESENT' }) {
  const uid = useId();
  const curveId = `posterCurve-${uid}`;

  return (
    <svg
      viewBox="0 0 280 52"
      className="poster-arch-svg"
      aria-hidden="true"
    >
      <defs>
        <path id={curveId} d="M 18,46 Q 140,8 262,46" />
      </defs>
      <text
        fill="#1c261a"
        fontFamily="'Oswald', Impact, sans-serif"
        fontWeight="700"
        fontSize="14.5"
        letterSpacing="2.2"
      >
        <textPath href={`#${curveId}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export function SplashVintageTitle() {
  const uid = useId();
  const archId = `splashArch-${uid}`;
  const stampId = `farmersStamp-${uid}`;

  return (
    <div className="splash-brand-lockup">
      <svg
        viewBox="0 0 460 156"
        className="vintage-title-svg"
        role="img"
        aria-label="FARM2BAY FARMER'S MARKET"
      >
        <defs>
          <path id={archId} d="M 85,48 Q 230,12 375,48" />
          <filter id={stampId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <text
          fill="#1c261a"
          fontFamily="'Oswald', Impact, sans-serif"
          fontWeight="700"
          fontSize="17"
          letterSpacing="2.5"
        >
          <textPath href={`#${archId}`} startOffset="50%" textAnchor="middle">
            RURAL FARMS PRESENT
          </textPath>
        </text>

        <g transform="rotate(-2.5 230 96)">
          <text
            x="234"
            y="128"
            textAnchor="middle"
            fontFamily="'Anton', 'Oswald', Impact, sans-serif"
            fontSize="88"
            letterSpacing="3"
            fill="#1c261a"
          >
            FARM2BAY
          </text>

          <g filter={`url(#${stampId})`}>
            <text
              x="230"
              y="124"
              textAnchor="middle"
              fontFamily="'Anton', 'Oswald', Impact, sans-serif"
              fontSize="88"
              letterSpacing="3"
            >
              <tspan fill="#c44536">FARM</tspan>
              <tspan fill="#78be21">2</tspan>
              <tspan fill="#1c261a">BAY</tspan>
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* =========================================================
2. REALISTIC FARM -> HIGHWAY -> CITY WATERFRONT BAY (SPLASH)
   ========================================================= */
export function PanoramicWorldIllustration() {
  const uid = useId();
  const sunId = `sun-${uid}`;
  const hillBackId = `hillBack-${uid}`;
  const hillFrontId = `hillFront-${uid}`;
  const barnId = `barn-${uid}`;
  const siloId = `silo-${uid}`;
  const bayId = `bay-${uid}`;

  return (
    <svg
      viewBox="0 0 2400 280"
      className="panorama-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={hillBackId} x1="0" y1="150" x2="0" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8f5d6" />
          <stop offset="100%" stopColor="#d4ebb6" />
        </linearGradient>
        <linearGradient id={hillFrontId} x1="0" y1="170" x2="0" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#78be21" />
          <stop offset="100%" stopColor="#5a9614" />
        </linearGradient>
        <linearGradient id={barnId} x1="0" y1="130" x2="0" y2="228" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c44536" />
          <stop offset="100%" stopColor="#9c2e22" />
        </linearGradient>
        <linearGradient id={siloId} x1="210" y1="110" x2="256" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ced4da" />
          <stop offset="45%" stopColor="#f8f9fa" />
          <stop offset="100%" stopColor="#adb5bd" />
        </linearGradient>
        <linearGradient id={bayId} x1="0" y1="204" x2="0" y2="248" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ea8de" />
          <stop offset="50%" stopColor="#2a9d8f" />
          <stop offset="100%" stopColor="#1d6f8a" />
        </linearGradient>
      </defs>

      <circle cx="195" cy="58" r="54" fill={`url(#${sunId})`} />
      <circle cx="195" cy="58" r="22" fill="#facc15" stroke="#1c261a" strokeWidth="2" />

      <path d="M40 242C190 158 390 162 570 242H40Z" fill={`url(#${hillBackId})`} />
      <path d="M360 242C540 168 750 172 940 242H360Z" fill={`url(#${hillFrontId})`} fillOpacity="0.28" />
      <path d="M470 228C545 204 630 204 705 228" stroke="#78be21" strokeWidth="2.4" strokeDasharray="10 7" />
      <path d="M510 237C585 216 670 216 745 237" stroke="#4f8611" strokeWidth="2.2" strokeDasharray="8 6" />

      <rect x="214" y="114" width="40" height="114" fill={`url(#${siloId})`} stroke="#1c261a" strokeWidth="2.2" />
      <path d="M214 114C214 93 254 93 254 114H214Z" fill="#adb5bd" stroke="#1c261a" strokeWidth="2.2" />

      <rect x="254" y="138" width="116" height="90" fill={`url(#${barnId})`} stroke="#1c261a" strokeWidth="2.4" />
      <path d="M244 140L272 104L312 86L352 104L380 140H244Z" fill="#7f1d1d" stroke="#1c261a" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="300" y="108" width="24" height="20" rx="2" fill="#fffdf8" stroke="#1c261a" strokeWidth="2" />
      <rect x="288" y="172" width="48" height="56" fill="#fffdf8" stroke="#1c261a" strokeWidth="2.2" />
      <line x1="312" y1="172" x2="312" y2="228" stroke="#1c261a" strokeWidth="2" />
      <line x1="288" y1="172" x2="312" y2="228" stroke="#c44536" strokeWidth="2" />
      <line x1="336" y1="172" x2="312" y2="228" stroke="#c44536" strokeWidth="2" />

      <path d="M412 228L426 128H436L450 228" stroke="#1c261a" strokeWidth="2.2" fill="#fffdf8" />
      <g className="windmill-blades" style={{ transformOrigin: '431px 128px' }}>
        <line x1="431" y1="90" x2="431" y2="166" stroke="#1c261a" strokeWidth="2.4" />
        <line x1="393" y1="128" x2="469" y2="128" stroke="#1c261a" strokeWidth="2.4" />
        <polygon points="431,92 440,114 426,114" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="431,164 422,142 436,142" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="395,128 417,119 417,133" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="467,128 445,137 445,123" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
      </g>
      <circle cx="431" cy="128" r="5.5" fill="#c44536" stroke="#1c261a" strokeWidth="2" />

      <g>
        <rect x="156" y="194" width="9" height="36" fill="#6f4518" />
        <circle cx="160" cy="176" r="25" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
        <circle cx="151" cy="168" r="3.5" fill="#c44536" />
        <circle cx="170" cy="178" r="3.5" fill="#c44536" />

        <rect x="748" y="196" width="9" height="36" fill="#6f4518" />
        <circle cx="752" cy="176" r="26" fill="#4f8611" stroke="#1c261a" strokeWidth="2.2" />
        <circle cx="786" cy="186" r="20" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      </g>

      <rect x="1156" y="186" width="6" height="48" fill="#1c261a" />
      <rect x="1132" y="158" width="54" height="30" rx="6" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <path d="M1146 173H1172M1164 165L1172 173L1164 181" stroke="#1c261a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M1440 212H2360V244H1440V212Z" fill={`url(#${bayId})`} />
      <rect x="1792" y="116" width="136" height="116" rx="6" fill="#fffdf8" stroke="#1c261a" strokeWidth="2.5" />
      <path d="M1784 152H1936L1944 172H1776L1784 152Z" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <path
        d="M1860 54C1847 54 1837 64 1837 77C1837 93 1860 111 1860 111C1860 111 1883 93 1883 77C1883 64 1873 54 1860 54Z"
        fill="#c44536"
        stroke="#1c261a"
        strokeWidth="2.4"
      />
      <circle cx="1860" cy="76" r="7.5" fill="#fffdf8" />
    </svg>
  );
}

/* =========================================================
3. HERITAGE #78BE21 FARMER'S MARKET PICKUP TRUCK (UNIQUE DEFS)
   ========================================================= */
export function FarmTruckIllustration({ className = '' }) {
  const uid = useId();
  const bodyGradId = `truckBody-${uid}`;
  const chromeGradId = `truckChrome-${uid}`;
  const glassGradId = `truckGlass-${uid}`;

  return (
    <svg
      viewBox="0 0 410 205"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Farm2Bay Heritage Green Pickup Truck"
    >
      <defs>
        <linearGradient id={bodyGradId} x1="0" y1="52" x2="0" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ed134" />
          <stop offset="52%" stopColor="#78be21" />
          <stop offset="100%" stopColor="#558b15" />
        </linearGradient>
        <linearGradient id={chromeGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#dee2e6" />
          <stop offset="100%" stopColor="#adb5bd" />
        </linearGradient>
        <linearGradient id={glassGradId} x1="190" y1="64" x2="264" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f7f1e3" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2ece9" />
        </linearGradient>
      </defs>

      <circle className="exhaust-puff puff-1" cx="28" cy="152" r="6" fill="#d6dec9" />
      <circle className="exhaust-puff puff-2" cx="14" cy="144" r="9" fill="#e5ebd9" />
      <circle className="exhaust-puff puff-3" cx="4" cy="135" r="11" fill="#eff3e6" />

      <ellipse cx="198" cy="183" rx="164" ry="8.5" fill="#1c261a" fillOpacity="0.22" />

      <g className="truck-cargo">
        <rect x="64" y="54" width="22" height="40" rx="4" fill="#fffdf8" stroke="#1c261a" strokeWidth="2.4" />
        <rect x="68" y="47" width="14" height="8" rx="2" fill="#facc15" stroke="#1c261a" strokeWidth="2" />

        <rect x="92" y="60" width="26" height="34" rx="6" fill="#c44536" stroke="#1c261a" strokeWidth="2.4" />
        <rect x="95" y="54" width="20" height="7" rx="2" fill="#f4a261" stroke="#1c261a" strokeWidth="2" />

        <circle cx="136" cy="69" r="18" fill="#a3e635" stroke="#1c261a" strokeWidth="2.4" />
        <circle cx="154" cy="74" r="14" fill="#4f8611" stroke="#1c261a" strokeWidth="2.4" />
        <path d="M146 59L155 43" stroke="#f77f00" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      <rect x="48" y="75" width="132" height="12" rx="2" fill="#e9b468" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="48" y="92" width="132" height="12" rx="2" fill="#dda15e" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="58" y="72" width="9" height="38" fill="#bc6c25" stroke="#1c261a" strokeWidth="2" />
      <rect x="114" y="72" width="9" height="38" fill="#bc6c25" stroke="#1c261a" strokeWidth="2" />
      <rect x="164" y="72" width="9" height="38" fill="#bc6c25" stroke="#1c261a" strokeWidth="2" />
      <circle cx="62.5" cy="81" r="1.5" fill="#1c261a" />
      <circle cx="118.5" cy="81" r="1.5" fill="#1c261a" />
      <circle cx="168.5" cy="81" r="1.5" fill="#1c261a" />

      <path d="M36 148H48V154H36C34 154 34 148 36 148Z" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="2" />

      <path
        d="M44 108H182V64C182 55 189 48 198 48H245C256 48 265 55 270 66L282 96H332C343 96 352 105 352 116V150H44V108Z"
        fill={`url(#${bodyGradId})`}
        stroke="#1c261a"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <path
        d="M184 64C184 55 190 49 198 49H245C255 49 264 55 269 65H184V64Z"
        fill="#fffdf8"
        stroke="#1c261a"
        strokeWidth="2.4"
      />

      <path
        d="M194 66H247C253 66 258 70 261 76L268 94H194V66Z"
        fill={`url(#${glassGradId})`}
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="202,68 212,68 204,92 196,92" fill="#ffffff" fillOpacity="0.7" />

      <circle cx="240" cy="80" r="6.5" fill="#f2c6a0" stroke="#1c261a" strokeWidth="1.8" />
      <path d="M233 77C233 72 237 70 241 70C245 70 248 72 248 77H233Z" fill="#c44536" />
      <line x1="247" y1="77" x2="252" y2="77" stroke="#c44536" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="227" y1="66" x2="227" y2="94" stroke="#1c261a" strokeWidth="2.2" />

      <path d="M52 125H344" stroke="#fffdf8" strokeWidth="4.5" />
      <path d="M52 125H344" stroke="#1c261a" strokeWidth="1.3" />
      <rect x="202" y="109" width="13" height="4.5" rx="2" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="1.5" />

      <path d="M70 150C70 131 85 118 102 118C119 118 134 131 134 150" fill="#1c261a" stroke="#fffdf8" strokeWidth="2.8" />
      <path d="M258 150C258 131 273 118 290 118C307 118 322 131 322 150" fill="#1c261a" stroke="#fffdf8" strokeWidth="2.8" />

      <rect x="36" y="140" width="16" height="12" rx="5" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="2.4" />
      <rect x="342" y="140" width="18" height="12" rx="5" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="2.4" />
      <rect x="344" y="108" width="9" height="16" rx="4" fill="#facc15" stroke="#1c261a" strokeWidth="2.2" />

      <g className="wheel-spin" style={{ transformOrigin: '102px 152px' }}>
        <circle cx="102" cy="152" r="26" fill="#212529" stroke="#1c261a" strokeWidth="3" />
        <circle cx="102" cy="152" r="17" fill="#fffdf8" stroke="#1c261a" strokeWidth="2" />
        <circle cx="102" cy="152" r="10.5" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
        <circle cx="102" cy="152" r="4.8" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="1.6" />
        <line x1="102" y1="135" x2="102" y2="169" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="85" y1="152" x2="119" y2="152" stroke="#1c261a" strokeWidth="1.6" />
      </g>

      <g className="wheel-spin" style={{ transformOrigin: '290px 152px' }}>
        <circle cx="290" cy="152" r="26" fill="#212529" stroke="#1c261a" strokeWidth="3" />
        <circle cx="290" cy="152" r="17" fill="#fffdf8" stroke="#1c261a" strokeWidth="2" />
        <circle cx="290" cy="152" r="10.5" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
        <circle cx="290" cy="152" r="4.8" fill={`url(#${chromeGradId})`} stroke="#1c261a" strokeWidth="1.6" />
        <line x1="290" y1="135" x2="290" y2="169" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="273" y1="152" x2="307" y2="152" stroke="#1c261a" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/* =========================================================
4. CATEGORY SQUARE ART & PRODUCT ILLUSTRATIONS
   ========================================================= */
export function CategorySquareArt({ category }) {
  return (
    <svg viewBox="0 0 88 88" className="cat-square-svg" fill="none">
      <circle cx="66" cy="20" r="7" fill="#facc15" stroke="#1c261a" strokeWidth="1.4" />
      <path d="M0 68C24 54 58 56 88 70V88H0V68Z" fill="#78be21" fillOpacity="0.28" />

      {category === 'dairy' && (
        <>
          <rect x="24" y="22" width="19" height="40" rx="5" fill="#ffffff" stroke="#1c261a" strokeWidth="2.3" />
          <rect x="27" y="15" width="13" height="7" rx="2" fill="#78be21" stroke="#1c261a" strokeWidth="1.8" />
          <rect x="46" y="36" width="19" height="26" rx="5" fill="#f4a261" stroke="#1c261a" strokeWidth="2.3" />
          <rect x="48" y="30" width="15" height="6" rx="2" fill="#ffffff" stroke="#1c261a" strokeWidth="1.8" />
        </>
      )}

      {category === 'vegetables' && (
        <>
          <circle cx="33" cy="40" r="15" fill="#78be21" stroke="#1c261a" strokeWidth="2.3" />
          <circle cx="53" cy="45" r="14" fill="#c44536" stroke="#1c261a" strokeWidth="2.3" />
          <path d="M41 21L48 61L33 59L41 21Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.3" strokeLinejoin="round" />
        </>
      )}

      {category === 'pickles' && (
        <>
          <rect x="26" y="26" width="36" height="40" rx="9" fill="#c44536" stroke="#1c261a" strokeWidth="2.3" />
          <rect x="30" y="18" width="28" height="8" rx="3" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
          <rect x="33" y="38" width="22" height="16" rx="3" fill="#ffffff" stroke="#1c261a" strokeWidth="1.6" />
        </>
      )}

      {category === 'powders' && (
        <>
          <path d="M27 21H61L64 62C64 64 62 66 60 66H28C26 66 24 64 24 62L27 21Z" fill="#e6ccb2" stroke="#1c261a" strokeWidth="2.3" />
          <circle cx="44" cy="46" r="11" fill="#f4a261" stroke="#1c261a" strokeWidth="1.8" />
        </>
      )}

      {category === 'other' && (
        <>
          <rect x="25" y="29" width="22" height="35" rx="6" fill="#e09f3e" stroke="#1c261a" strokeWidth="2.3" />
          <rect x="28" y="22" width="16" height="7" rx="2" fill="#ffffff" stroke="#1c261a" strokeWidth="1.8" />
          <path d="M45 49C45 38 63 38 63 49V64H45V49Z" fill="#dda15e" stroke="#1c261a" strokeWidth="2.3" />
        </>
      )}

      {category === 'all' && (
        <>
          <circle cx="33" cy="36" r="12" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
          <circle cx="51" cy="37" r="11" fill="#c44536" stroke="#1c261a" strokeWidth="2" />
          <rect x="22" y="42" width="44" height="20" rx="4" fill="#dda15e" stroke="#1c261a" strokeWidth="2.3" />
          <line x1="22" y1="52" x2="66" y2="52" stroke="#1c261a" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

export function ProductIllustration({ category, accent = '#78be21' }) {
  return (
    <svg viewBox="0 0 180 124" className="product-svg" fill="none">
      <rect x="0" y="0" width="180" height="124" fill="#f7f1e3" />
      <circle cx="144" cy="26" r="11" fill="#facc15" stroke="#1c261a" strokeWidth="1.6" />
      <path d="M0 92C44 68 98 70 144 96L180 92V124H0V92Z" fill="#e2f3cb" />
      <path d="M0 102C56 84 122 86 180 104V124H0V102Z" fill="#78be21" fillOpacity="0.32" />

      {category === 'dairy' && (
        <g transform="translate(20, 4)">
          <rect x="44" y="30" width="30" height="60" rx="7" fill="#ffffff" stroke="#1c261a" strokeWidth="2.5" />
          <rect x="49" y="20" width="20" height="11" rx="3" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="49" y="50" width="20" height="18" rx="3" fill={accent} fillOpacity="0.32" />
          <rect x="78" y="54" width="28" height="36" rx="8" fill={accent} stroke="#1c261a" strokeWidth="2.5" />
          <rect x="81" y="47" width="22" height="8" rx="3" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
        </g>
      )}

      {category === 'vegetables' && (
        <g transform="translate(20, 4)">
          <circle cx="56" cy="54" r="22" fill="#78be21" stroke="#1c261a" strokeWidth="2.5" />
          <circle cx="84" cy="60" r="20" fill={accent} stroke="#1c261a" strokeWidth="2.5" />
          <path d="M66 30L76 88L54 86L66 30Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M66 30C62 20 56 20 60 28M66 30C68 18 74 20 70 28" stroke="#386641" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {category === 'pickles' && (
        <g transform="translate(20, 4)">
          <rect x="46" y="34" width="48" height="58" rx="12" fill={accent} stroke="#1c261a" strokeWidth="2.5" />
          <rect x="51" y="23" width="38" height="12" rx="4" fill="#78be21" stroke="#1c261a" strokeWidth="2.5" />
          <rect x="54" y="50" width="32" height="24" rx="4" fill="#ffffff" stroke="#1c261a" strokeWidth="2" />
          <line x1="60" y1="59" x2="80" y2="59" stroke="#1c261a" strokeWidth="2" strokeLinecap="round" />
          <line x1="63" y1="66" x2="77" y2="66" stroke="#78be21" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {category === 'powders' && (
        <g transform="translate(20, 4)">
          <path
            d="M46 26H94L98 88C98 91 95 94 92 94H48C45 94 42 91 42 88L46 26Z"
            fill="#e6ccb2"
            stroke="#1c261a"
            strokeWidth="2.5"
          />
          <line x1="45" y1="36" x2="95" y2="36" stroke="#1c261a" strokeWidth="2" />
          <circle cx="70" cy="64" r="16" fill={accent} stroke="#1c261a" strokeWidth="2.2" />
        </g>
      )}

      {category === 'other' && (
        <g transform="translate(20, 4)">
          <rect x="44" y="40" width="32" height="50" rx="9" fill={accent} stroke="#1c261a" strokeWidth="2.5" />
          <rect x="49" y="31" width="22" height="10" rx="3" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
          <path d="M74 70C74 54 102 54 102 70V90H74V70Z" fill="#dda15e" stroke="#1c261a" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}

/* =========================================================
5. OUR JOURNEY ILLUSTRATIONS
   ========================================================= */
export function JourneyCrateHandsArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      <circle cx="88" cy="56" r="18" fill="#78be21" stroke="#1c261a" strokeWidth="2.3" />
      <circle cx="114" cy="52" r="20" fill="#4f8611" stroke="#1c261a" strokeWidth="2.3" />
      <circle cx="138" cy="58" r="16" fill="#c44536" stroke="#1c261a" strokeWidth="2.3" />
      <path d="M98 34L108 76L88 74L98 34Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.3" strokeLinejoin="round" />

      <rect x="64" y="72" width="92" height="12" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.3" />
      <rect x="64" y="88" width="92" height="12" rx="3" fill="#bc6c25" stroke="#1c261a" strokeWidth="2.3" />
      <rect x="64" y="104" width="92" height="12" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.3" />

      <path
        d="M12 108L56 112C68 113 78 106 88 106C95 106 98 112 91 116L70 121L14 132"
        fill="#f2c6a0"
        stroke="#1c261a"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M208 108L164 112C152 113 142 106 132 106C125 106 122 112 129 116L150 121L206 132"
        fill="#f2c6a0"
        stroke="#1c261a"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JourneyPaperBagArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      <rect x="74" y="34" width="22" height="44" rx="5" fill="#ffffff" stroke="#1c261a" strokeWidth="2.3" />
      <rect x="78" y="26" width="14" height="8" rx="2.5" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
      <circle cx="114" cy="48" r="20" fill="#78be21" stroke="#1c261a" strokeWidth="2.3" />
      <rect x="128" y="42" width="24" height="36" rx="7" fill="#c44536" stroke="#1c261a" strokeWidth="2.3" />
      <rect x="131" y="35" width="18" height="7" rx="2.5" fill="#facc15" stroke="#1c261a" strokeWidth="2" />

      <path
        d="M64 68H156L162 134H58L64 68Z"
        fill="#e6ccb2"
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M88 94H132M96 106H124" stroke="#78be21" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function JourneyDeliveryPartnerArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      <circle cx="110" cy="42" r="20" fill="#f7cbb0" stroke="#1c261a" strokeWidth="2.4" />
      <path d="M90 38C90 25 99 18 110 18C121 18 130 25 130 38H90Z" fill="#78be21" stroke="#1c261a" strokeWidth="2.4" />
      <path d="M92 38H138C138 42 128 45 114 45" fill="#4f8611" stroke="#1c261a" strokeWidth="2" />
      <circle cx="103" cy="43" r="2.2" fill="#1c261a" />
      <circle cx="117" cy="43" r="2.2" fill="#1c261a" />
      <path d="M104 51C108 55 112 55 116 51" stroke="#1c261a" strokeWidth="2.2" strokeLinecap="round" />

      <circle cx="92" cy="76" r="12" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="111" cy="74" r="13" fill="#c44536" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="129" cy="77" r="11" fill="#facc15" stroke="#1c261a" strokeWidth="2.2" />

      <rect x="70" y="84" width="80" height="13" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="70" y="101" width="80" height="13" rx="3" fill="#bc6c25" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="70" y="118" width="80" height="13" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
    </svg>
  );
}

/* =========================================================
6. CLEAN HEADER & UI VECTOR ICONS
   ========================================================= */
export function PinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#c44536" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1c261a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function BasketIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function CheckBadgeIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#1c261a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}