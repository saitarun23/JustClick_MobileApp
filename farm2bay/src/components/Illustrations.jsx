import React from 'react';

/* =========================================================
   1. BRAND EMBLEM & FARMER'S MARKET POSTER TITLE (FARM2BAY)
   ========================================================= */
export function Farm2BayLogoMark({ size = 42 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="badgeLeafGrad" x1="10" y1="8" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8bd42a" />
          <stop offset="100%" stopColor="#5a9614" />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="50"
        height="50"
        rx="15"
        fill="#ffffff"
        stroke="#1c261a"
        strokeWidth="2.8"
      />
      <circle cx="28" cy="28" r="20" fill="url(#badgeLeafGrad)" fillOpacity="0.16" />
      <path
        d="M28 31C28 21 34 15 41 15C41 23 35 31 28 31Z"
        fill="#78be21"
        stroke="#1c261a"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 31C28 23 22 18 15 18C15 25 21 31 28 31Z"
        fill="#9ee03b"
        stroke="#1c261a"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect
        x="15"
        y="33"
        width="26"
        height="10"
        rx="2.5"
        fill="#d99b52"
        stroke="#1c261a"
        strokeWidth="2.2"
      />
      <line x1="28" y1="29" x2="28" y2="33" stroke="#1c261a" strokeWidth="2.2" />
    </svg>
  );
}

export function SplashVintageTitle() {
  return (
    <div className="splash-brand-lockup">
      <Farm2BayLogoMark size={54} />
      <svg
        viewBox="0 0 460 124"
        className="vintage-title-svg"
        role="img"
        aria-label="FARM2BAY"
      >
        <defs>
          <filter id="farmers-stamp" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g transform="rotate(-2.5 230 62)">
          <text
            x="233"
            y="95"
            textAnchor="middle"
            fontFamily="'Oswald', Impact, sans-serif"
            fontWeight="700"
            fontSize="86"
            letterSpacing="3"
            fill="#e6ece1"
          >
            FARM2BAY
          </text>

          <g filter="url(#farmers-stamp)">
            <text
              x="230"
              y="92"
              textAnchor="middle"
              fontFamily="'Oswald', Impact, sans-serif"
              fontWeight="700"
              fontSize="86"
              letterSpacing="3"
            >
              <tspan fill="#b83a2d">FARM</tspan>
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
  return (
    <svg
      viewBox="0 0 2400 280"
      className="panorama-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="morningSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="farmHillBack" x1="0" y1="150" x2="0" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8f5d6" />
          <stop offset="100%" stopColor="#d4ebb6" />
        </linearGradient>
        <linearGradient id="farmHillFront" x1="0" y1="170" x2="0" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ed134" />
          <stop offset="100%" stopColor="#69ab19" />
        </linearGradient>
        <linearGradient id="barnWallGrad" x1="0" y1="130" x2="0" y2="228" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c84637" />
          <stop offset="100%" stopColor="#9c2e22" />
        </linearGradient>
        <linearGradient id="siloMetalGrad" x1="210" y1="110" x2="256" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ced4da" />
          <stop offset="45%" stopColor="#f8f9fa" />
          <stop offset="100%" stopColor="#adb5bd" />
        </linearGradient>
        <linearGradient id="bayWaterGrad" x1="0" y1="204" x2="0" y2="248" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ea8de" />
          <stop offset="50%" stopColor="#2a9d8f" />
          <stop offset="100%" stopColor="#1d6f8a" />
        </linearGradient>
        <linearGradient id="glassTowerGrad" x1="0" y1="45" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f4f8" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dceef2" />
        </linearGradient>
      </defs>

      <circle cx="195" cy="58" r="54" fill="url(#morningSunGlow)" />
      <circle cx="195" cy="58" r="22" fill="#ffd166" />

      <path d="M40 242C190 158 390 162 570 242H40Z" fill="url(#farmHillBack)" />
      <path d="M360 242C540 168 750 172 940 242H360Z" fill="url(#farmHillFront)" fillOpacity="0.26" />
      <path d="M470 228C545 204 630 204 705 228" stroke="#78be21" strokeWidth="2.4" strokeDasharray="10 7" />
      <path d="M510 237C585 216 670 216 745 237" stroke="#5a9614" strokeWidth="2.2" strokeDasharray="8 6" />

      <rect x="214" y="114" width="40" height="114" fill="url(#siloMetalGrad)" stroke="#1c261a" strokeWidth="2" />
      <path d="M214 114C214 93 254 93 254 114H214Z" fill="#adb5bd" stroke="#1c261a" strokeWidth="2" />
      <line x1="214" y1="142" x2="254" y2="142" stroke="#6c757d" strokeWidth="1.5" />
      <line x1="214" y1="170" x2="254" y2="170" stroke="#6c757d" strokeWidth="1.5" />
      <line x1="214" y1="198" x2="254" y2="198" stroke="#6c757d" strokeWidth="1.5" />

      <rect x="254" y="138" width="116" height="90" fill="url(#barnWallGrad)" stroke="#1c261a" strokeWidth="2.4" />
      <line x1="278" y1="138" x2="278" y2="228" stroke="#7d2218" strokeWidth="1.4" />
      <line x1="346" y1="138" x2="346" y2="228" stroke="#7d2218" strokeWidth="1.4" />
      <path d="M244 140L272 104L312 86L352 104L380 140H244Z" fill="#7f1d1d" stroke="#1c261a" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="300" y="108" width="24" height="20" rx="2" fill="#fff8eb" stroke="#1c261a" strokeWidth="2" />
      <rect x="288" y="172" width="48" height="56" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
      <line x1="312" y1="172" x2="312" y2="228" stroke="#1c261a" strokeWidth="2" />
      <line x1="288" y1="172" x2="312" y2="228" stroke="#b83a2d" strokeWidth="2" />
      <line x1="336" y1="172" x2="312" y2="228" stroke="#b83a2d" strokeWidth="2" />

      <path d="M412 228L426 128H436L450 228" stroke="#1c261a" strokeWidth="2.2" fill="#f8f9fa" />
      <line x1="417" y1="192" x2="445" y2="192" stroke="#1c261a" strokeWidth="2" />
      <line x1="421" y1="160" x2="441" y2="160" stroke="#1c261a" strokeWidth="2" />
      <g className="windmill-blades" style={{ transformOrigin: '431px 128px' }}>
        <line x1="431" y1="90" x2="431" y2="166" stroke="#1c261a" strokeWidth="2.4" />
        <line x1="393" y1="128" x2="469" y2="128" stroke="#1c261a" strokeWidth="2.4" />
        <polygon points="431,92 440,114 426,114" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="431,164 422,142 436,142" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="395,128 417,119 417,133" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
        <polygon points="467,128 445,137 445,123" fill="#78be21" stroke="#1c261a" strokeWidth="1.5" />
      </g>
      <circle cx="431" cy="128" r="5.5" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />

      <g>
        <rect x="156" y="194" width="9" height="36" fill="#6f4518" />
        <circle cx="160" cy="176" r="25" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
        <circle cx="151" cy="168" r="3.5" fill="#b83a2d" />
        <circle cx="170" cy="178" r="3.5" fill="#b83a2d" />

        <rect x="748" y="196" width="9" height="36" fill="#6f4518" />
        <circle cx="752" cy="176" r="26" fill="#5e9c16" stroke="#1c261a" strokeWidth="2.2" />
        <circle cx="786" cy="186" r="20" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      </g>

      <g stroke="#8d5b2c" strokeWidth="2.6">
        <line x1="485" y1="212" x2="725" y2="212" />
        <line x1="485" y1="224" x2="725" y2="224" />
        <line x1="498" y1="202" x2="498" y2="238" strokeWidth="4" />
        <line x1="554" y1="202" x2="554" y2="238" strokeWidth="4" />
        <line x1="610" y1="202" x2="610" y2="238" strokeWidth="4" />
        <line x1="666" y1="202" x2="666" y2="238" strokeWidth="4" />
        <line x1="720" y1="202" x2="720" y2="238" strokeWidth="4" />
      </g>

      <path d="M880 242C1020 184 1180 188 1340 242H880Z" fill="#eef6e4" />
      <rect x="980" y="196" width="8" height="36" fill="#6f4518" />
      <circle cx="984" cy="178" r="22" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />

      <rect x="1156" y="186" width="6" height="48" fill="#495057" />
      <rect x="1132" y="158" width="54" height="30" rx="6" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <path d="M1146 173H1172M1164 165L1172 173L1164 181" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="1310" y="196" width="8" height="36" fill="#6f4518" />
      <circle cx="1314" cy="178" r="22" fill="#5e9c16" stroke="#1c261a" strokeWidth="2.2" />

      <path d="M1440 212H2360V244H1440V212Z" fill="url(#bayWaterGrad)" />
      <path d="M1465 224C1480 220 1495 228 1510 224" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
      <path d="M2140 222C2158 218 2176 226 2194 222" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />

      <g transform="translate(2165, 162)">
        <path d="M4 44H56L48 54H12L4 44Z" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />
        <line x1="30" y1="8" x2="30" y2="44" stroke="#1c261a" strokeWidth="2.2" />
        <polygon points="30,10 52,38 30,38" fill="#ffffff" stroke="#1c261a" strokeWidth="2" />
        <polygon points="27,16 10,38 27,38" fill="#f3fae8" stroke="#1c261a" strokeWidth="1.8" />
      </g>

      <g transform="translate(1474, 114)">
        <polygon points="14,98 20,24 36,24 42,98" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
        <polygon points="17,64 39,64 38,48 18,48" fill="#b83a2d" />
        <rect x="20" y="12" width="16" height="12" fill="#ffd166" stroke="#1c261a" strokeWidth="2" />
        <polygon points="16,12 28,2 40,12" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />
      </g>

      <rect x="1556" y="96" width="92" height="136" rx="4" fill="url(#glassTowerGrad)" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="1556" y="96" width="92" height="14" fill="#1b4332" />
      <g fill="#ffffff" stroke="#78be21" strokeWidth="1.8">
        <rect x="1572" y="122" width="18" height="20" rx="2" />
        <rect x="1614" y="122" width="18" height="20" rx="2" />
        <rect x="1572" y="152" width="18" height="20" rx="2" />
        <rect x="1614" y="152" width="18" height="20" rx="2" />
      </g>
      <rect x="1590" y="192" width="24" height="40" fill="#d99b52" stroke="#1c261a" strokeWidth="2" />

      <rect x="1664" y="48" width="104" height="184" rx="4" fill="#ffffff" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="1682" y="34" width="68" height="14" rx="2" fill="#2b2d42" stroke="#1c261a" strokeWidth="2" />
      <line x1="1716" y1="14" x2="1716" y2="34" stroke="#1c261a" strokeWidth="2.4" />
      <g fill="#eef7f2" stroke="#4ea8de" strokeWidth="1.8">
        <rect x="1682" y="66" width="20" height="22" rx="2" />
        <rect x="1730" y="66" width="20" height="22" rx="2" />
        <rect x="1682" y="100" width="20" height="22" rx="2" />
        <rect x="1730" y="100" width="20" height="22" rx="2" />
        <rect x="1682" y="134" width="20" height="22" rx="2" />
        <rect x="1730" y="134" width="20" height="22" rx="2" />
      </g>
      <path d="M1676 180H1756L1764 196H1668L1676 180Z" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />
      <rect x="1700" y="196" width="32" height="36" fill="#f8f9fa" stroke="#1c261a" strokeWidth="2" />

      <rect x="1792" y="116" width="136" height="116" rx="5" fill="#ffffff" stroke="#1c261a" strokeWidth="2.5" />
      <path d="M1784 152H1936L1944 172H1776L1784 152Z" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <line x1="1814" y1="152" x2="1810" y2="172" stroke="#ffffff" strokeWidth="5" />
      <line x1="1860" y1="152" x2="1860" y2="172" stroke="#ffffff" strokeWidth="5" />
      <line x1="1906" y1="152" x2="1910" y2="172" stroke="#ffffff" strokeWidth="5" />

      <rect x="1806" y="204" width="34" height="26" rx="3" fill="#dfa357" stroke="#1c261a" strokeWidth="2" />
      <circle cx="1816" cy="200" r="7" fill="#78be21" stroke="#1c261a" strokeWidth="1.8" />
      <circle cx="1830" cy="200" r="7" fill="#e63946" stroke="#1c261a" strokeWidth="1.8" />
      <rect x="1880" y="204" width="34" height="26" rx="3" fill="#dfa357" stroke="#1c261a" strokeWidth="2" />
      <circle cx="1890" cy="200" r="7" fill="#f77f00" stroke="#1c261a" strokeWidth="1.8" />
      <circle cx="1904" cy="200" r="7" fill="#78be21" stroke="#1c261a" strokeWidth="1.8" />

      <path
        d="M1860 54C1847 54 1837 64 1837 77C1837 93 1860 111 1860 111C1860 111 1883 93 1883 77C1883 64 1873 54 1860 54Z"
        fill="#b83a2d"
        stroke="#1c261a"
        strokeWidth="2.4"
      />
      <circle cx="1860" cy="76" r="7.5" fill="#ffffff" />

      <rect x="1952" y="84" width="96" height="148" rx="4" fill="url(#glassTowerGrad)" stroke="#1c261a" strokeWidth="2.4" />
      <g fill="#ffffff" stroke="#78be21" strokeWidth="1.8">
        <rect x="1970" y="106" width="20" height="24" rx="2" />
        <rect x="2010" y="106" width="20" height="24" rx="2" />
        <rect x="1970" y="144" width="20" height="24" rx="2" />
        <rect x="2010" y="144" width="20" height="24" rx="2" />
      </g>
    </svg>
  );
}

/* =========================================================
   3. REALISTIC HERITAGE RED & CREAM PICKUP TRUCK
   ========================================================= */
export function FarmTruckIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 202"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Farm2Bay Heritage Pickup Truck"
    >
      <defs>
        <linearGradient id="redTruckBody" x1="0" y1="52" x2="0" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d94e3f" />
          <stop offset="48%" stopColor="#b83a2d" />
          <stop offset="100%" stopColor="#7f2017" />
        </linearGradient>
        <linearGradient id="chromeMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#ced4da" />
          <stop offset="100%" stopColor="#868e96" />
        </linearGradient>
        <linearGradient id="cabGlassGrad" x1="190" y1="64" x2="264" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8f6f8" />
          <stop offset="55%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cde6ec" />
        </linearGradient>
        <linearGradient id="headlightCone" x1="348" y1="116" x2="400" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </linearGradient>
      </defs>

      <polygon points="346,108 400,94 400,140 346,126" fill="url(#headlightCone)" />
      <circle className="exhaust-puff puff-1" cx="28" cy="152" r="6" fill="#dee2e6" />
      <circle className="exhaust-puff puff-2" cx="14" cy="144" r="9" fill="#e9ecef" />
      <circle className="exhaust-puff puff-3" cx="4" cy="135" r="11" fill="#f1f3f5" />

      <ellipse cx="196" cy="183" rx="160" ry="8.5" fill="#1c261a" fillOpacity="0.22" />

      <g className="truck-cargo">
        <rect x="64" y="54" width="22" height="40" rx="4" fill="#ffffff" stroke="#1c261a" strokeWidth="2.4" />
        <rect x="68" y="47" width="14" height="8" rx="2" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
        <rect x="68" y="68" width="14" height="14" rx="2" fill="#eef7e1" />

        <rect x="92" y="60" width="26" height="34" rx="6" fill="#e07a5f" stroke="#1c261a" strokeWidth="2.4" />
        <rect x="95" y="54" width="20" height="7" rx="2" fill="#f4a261" stroke="#1c261a" strokeWidth="2" />

        <circle cx="136" cy="69" r="18" fill="#78be21" stroke="#1c261a" strokeWidth="2.4" />
        <circle cx="154" cy="74" r="14" fill="#558b15" stroke="#1c261a" strokeWidth="2.4" />
        <path d="M124 53C121 40 130 36 135 48" stroke="#2d6a4f" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M146 59L155 43" stroke="#f77f00" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      <rect x="48" y="77" width="132" height="11" rx="2" fill="#e5aa5c" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="48" y="93" width="132" height="11" rx="2" fill="#c88336" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="58" y="74" width="9" height="36" fill="#b36d25" stroke="#1c261a" strokeWidth="2" />
      <rect x="114" y="74" width="9" height="36" fill="#b36d25" stroke="#1c261a" strokeWidth="2" />
      <rect x="164" y="74" width="9" height="36" fill="#b36d25" stroke="#1c261a" strokeWidth="2" />
      <circle cx="62.5" cy="82.5" r="1.5" fill="#1c261a" />
      <circle cx="118.5" cy="82.5" r="1.5" fill="#1c261a" />
      <circle cx="168.5" cy="82.5" r="1.5" fill="#1c261a" />

      <path d="M36 148H48V154H36C34 154 34 148 36 148Z" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="2" />

      <path
        d="M44 108H182V64C182 55 189 48 198 48H245C256 48 265 55 270 66L282 96H332C343 96 352 105 352 116V150H44V108Z"
        fill="url(#redTruckBody)"
        stroke="#1c261a"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <path
        d="M184 64C184 55 190 49 198 49H245C255 49 264 55 269 65H184V64Z"
        fill="#faf6ee"
        stroke="#1c261a"
        strokeWidth="2.4"
      />

      <path
        d="M194 66H247C253 66 258 70 261 76L268 94H194V66Z"
        fill="url(#cabGlassGrad)"
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon points="202,68 212,68 204,92 196,92" fill="#ffffff" fillOpacity="0.65" />

      <circle cx="240" cy="80" r="6.5" fill="#f2c6a0" stroke="#1c261a" strokeWidth="1.8" />
      <path d="M233 77C233 72 237 70 241 70C245 70 248 72 248 77H233Z" fill="#1b4332" />
      <line x1="247" y1="77" x2="252" y2="77" stroke="#1b4332" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="227" y1="66" x2="227" y2="94" stroke="#1c261a" strokeWidth="2.2" />

      <rect x="262" y="77" width="6" height="12" rx="2" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="1.8" />
      <path d="M52 125H344" stroke="#faf6ee" strokeWidth="4.5" />
      <path d="M52 125H344" stroke="#1c261a" strokeWidth="1.2" />
      <rect x="202" y="109" width="13" height="4.5" rx="2" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="1.5" />

      <path d="M70 150C70 131 85 118 102 118C119 118 134 131 134 150" fill="#1c261a" stroke="#faf6ee" strokeWidth="2.8" />
      <path d="M258 150C258 131 273 118 290 118C307 118 322 131 322 150" fill="#1c261a" stroke="#faf6ee" strokeWidth="2.8" />

      <rect x="36" y="140" width="16" height="12" rx="5" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="342" y="140" width="18" height="12" rx="5" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="344" y="108" width="9" height="16" rx="4" fill="#ffd166" stroke="#1c261a" strokeWidth="2.2" />

      <g className="wheel-spin" style={{ transformOrigin: '102px 152px' }}>
        <circle cx="102" cy="152" r="26" fill="#212529" stroke="#1c261a" strokeWidth="3" />
        <circle cx="102" cy="152" r="23" stroke="#495057" strokeWidth="2.5" strokeDasharray="5 5" />
        <circle cx="102" cy="152" r="16" fill="#faf6ee" stroke="#1c261a" strokeWidth="2" />
        <circle cx="102" cy="152" r="10" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />
        <circle cx="102" cy="152" r="4.8" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="102" y1="136" x2="102" y2="168" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="86" y1="152" x2="118" y2="152" stroke="#1c261a" strokeWidth="1.6" />
      </g>

      <g className="wheel-spin" style={{ transformOrigin: '290px 152px' }}>
        <circle cx="290" cy="152" r="26" fill="#212529" stroke="#1c261a" strokeWidth="3" />
        <circle cx="290" cy="152" r="23" stroke="#495057" strokeWidth="2.5" strokeDasharray="5 5" />
        <circle cx="290" cy="152" r="16" fill="#faf6ee" stroke="#1c261a" strokeWidth="2" />
        <circle cx="290" cy="152" r="10" fill="#b83a2d" stroke="#1c261a" strokeWidth="2" />
        <circle cx="290" cy="152" r="4.8" fill="url(#chromeMetal)" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="290" y1="136" x2="290" y2="168" stroke="#1c261a" strokeWidth="1.6" />
        <line x1="274" y1="152" x2="306" y2="152" stroke="#1c261a" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/* =========================================================
   4. HERO BANNER ARTWORK & SQUARE CATEGORY THUMBNAILS
   ========================================================= */
export function BannerCrateArtwork() {
  return (
    <svg
      viewBox="0 0 360 240"
      className="banner-artwork-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="195" cy="126" r="98" fill="#ffffff" fillOpacity="0.12" />
      <circle cx="195" cy="126" r="74" fill="#ffffff" fillOpacity="0.16" />

      <circle cx="145" cy="96" r="28" fill="#9ee03b" stroke="#1c261a" strokeWidth="2.4" />
      <circle cx="195" cy="84" r="32" fill="#78be21" stroke="#1c261a" strokeWidth="2.4" />
      <circle cx="242" cy="98" r="26" fill="#a7eb4b" stroke="#1c261a" strokeWidth="2.4" />

      <rect x="108" y="68" width="32" height="66" rx="7" fill="#ffffff" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="114" y="56" width="20" height="12" rx="3" fill="#ffd166" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="113" y="90" width="22" height="20" rx="3" fill="#eef7e1" />

      <path d="M162 56L180 126L146 122L162 56Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M162 56C157 42 149 40 154 53M162 56C164 40 172 40 167 53" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

      <rect x="232" y="72" width="40" height="58" rx="10" fill="#e07a5f" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="237" y="62" width="30" height="11" rx="3" fill="#ffd166" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="239" y="88" width="26" height="18" rx="3" fill="#ffffff" stroke="#1c261a" strokeWidth="1.6" />

      <circle cx="202" cy="116" r="20" fill="#e63946" stroke="#1c261a" strokeWidth="2.4" />

      <rect x="92" y="124" width="204" height="20" rx="4" fill="#e5aa5c" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="92" y="150" width="204" height="20" rx="4" fill="#c88336" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="92" y="176" width="204" height="20" rx="4" fill="#e5aa5c" stroke="#1c261a" strokeWidth="2.4" />
      <rect x="104" y="120" width="14" height="80" rx="2.5" fill="#b07d4f" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="270" y="120" width="14" height="80" rx="2.5" fill="#b07d4f" stroke="#1c261a" strokeWidth="2.2" />
    </svg>
  );
}

export function CategorySquareArt({ category }) {
  return (
    <svg viewBox="0 0 88 88" className="cat-square-svg" fill="none">
      {/* Subtle Farm Landscape Base Inside Every Category Square */}
      <circle cx="66" cy="20" r="7" fill="#ffd166" fillOpacity="0.55" />
      <path d="M0 68C24 54 58 56 88 70V88H0V68Z" fill="#78be21" fillOpacity="0.22" />
      <path d="M12 76C34 68 56 68 78 76" stroke="#78be21" strokeWidth="1.5" strokeDasharray="4 3" strokeOpacity="0.6" />

      {category === 'dairy' && (
        <>
          <rect x="24" y="22" width="19" height="40" rx="5" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="27" y="15" width="13" height="7" rx="2" fill="#78be21" stroke="#1c261a" strokeWidth="1.8" />
          <rect x="46" y="36" width="19" height="26" rx="5" fill="#f4a261" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="48" y="30" width="15" height="6" rx="2" fill="#ffffff" stroke="#1c261a" strokeWidth="1.8" />
        </>
      )}

      {category === 'vegetables' && (
        <>
          <circle cx="33" cy="40" r="15" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
          <circle cx="53" cy="45" r="14" fill="#e63946" stroke="#1c261a" strokeWidth="2.2" />
          <path d="M41 21L48 61L33 59L41 21Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.2" strokeLinejoin="round" />
        </>
      )}

      {category === 'pickles' && (
        <>
          <rect x="26" y="26" width="36" height="40" rx="9" fill="#c84b31" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="30" y="18" width="28" height="8" rx="3" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
          <rect x="33" y="38" width="22" height="16" rx="3" fill="#ffffff" stroke="#1c261a" strokeWidth="1.6" />
        </>
      )}

      {category === 'powders' && (
        <>
          <path d="M27 21H61L64 62C64 64 62 66 60 66H28C26 66 24 64 24 62L27 21Z" fill="#e6ccb2" stroke="#1c261a" strokeWidth="2.2" />
          <circle cx="44" cy="46" r="11" fill="#f4a261" stroke="#1c261a" strokeWidth="1.8" />
        </>
      )}

      {category === 'other' && (
        <>
          <rect x="25" y="29" width="22" height="35" rx="6" fill="#e09f3e" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="28" y="22" width="16" height="7" rx="2" fill="#ffffff" stroke="#1c261a" strokeWidth="1.8" />
          <path d="M45 49C45 38 63 38 63 49V64H45V49Z" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
        </>
      )}

      {category === 'all' && (
        <>
          <circle cx="33" cy="36" r="12" fill="#78be21" stroke="#1c261a" strokeWidth="2" />
          <circle cx="51" cy="37" r="11" fill="#e63946" stroke="#1c261a" strokeWidth="2" />
          <rect x="22" y="42" width="44" height="20" rx="4" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
          <line x1="22" y1="52" x2="66" y2="52" stroke="#1c261a" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

/* =========================================================
   5. PRODUCT CARD WITH FARM SCENERY BACKGROUND
   ========================================================= */
export function ProductIllustration({ category, accent = '#78be21' }) {
  return (
    <svg viewBox="0 0 180 124" className="product-svg" fill="none">
      {/* Farm Landscape Backdrop inside Every Product Frame */}
      <rect x="4" y="4" width="172" height="116" rx="14" fill="#f7fbf2" />
      {/* Morning Sun */}
      <circle cx="144" cy="26" r="11" fill="#ffd166" fillOpacity="0.65" />
      {/* Rolling Green Farm Hills & Crop Rows */}
      <path d="M4 92C44 68 98 70 144 96L176 92V120H4V92Z" fill="#e2f3cb" />
      <path d="M4 102C56 84 122 86 176 104V120H4V102Z" fill="#78be21" fillOpacity="0.28" />
      <path d="M22 112C64 102 116 102 158 112" stroke="#78be21" strokeWidth="1.6" strokeDasharray="5 4" strokeOpacity="0.65" />

      {/* Product Foreground Artwork */}
      {category === 'dairy' && (
        <g transform="translate(20, 4)">
          <rect x="44" y="30" width="30" height="60" rx="7" fill="#ffffff" stroke="#1c261a" strokeWidth="2.5" />
          <rect x="49" y="20" width="20" height="11" rx="3" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
          <rect x="49" y="50" width="20" height="18" rx="3" fill={accent} fillOpacity="0.28" />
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
          <path d="M58 82C64 76 76 76 82 82" stroke="#78be21" strokeWidth="2.5" strokeLinecap="round" />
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
   6. OUR JOURNEY ILLUSTRATIONS (INSPIRED BY INITIAL IMAGES)
   ========================================================= */
export function JourneyCrateHandsArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      {/* Floating Line-Art Veggies (Image 1 Style) */}
      <g stroke="#78be21" strokeWidth="1.8" strokeOpacity="0.6" strokeLinecap="round">
        <circle cx="48" cy="28" r="10" />
        <path d="M170 24C178 18 186 28 176 36C166 44 162 30 170 24Z" />
      </g>
      {/* Produce inside Crate */}
      <circle cx="88" cy="56" r="18" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="114" cy="52" r="20" fill="#558b15" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="138" cy="58" r="16" fill="#e63946" stroke="#1c261a" strokeWidth="2.2" />
      <path d="M98 34L108 76L88 74L98 34Z" fill="#f77f00" stroke="#1c261a" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Wooden Crate */}
      <rect x="64" y="72" width="92" height="12" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="64" y="88" width="92" height="12" rx="3" fill="#bc6c25" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="64" y="104" width="92" height="12" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />

      {/* Farmer & Customer Hands Passing Crate (Image 1) */}
      <path
        d="M12 108L56 112C68 113 78 106 88 106C95 106 98 112 91 116L70 121L14 132"
        fill="#f2c6a0"
        stroke="#1c261a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M208 108L164 112C152 113 142 106 132 106C125 106 122 112 129 116L150 121L206 132"
        fill="#f2c6a0"
        stroke="#1c261a"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JourneyPaperBagArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      {/* Kraft Paper Grocery Bag & Basket (Images 2 & 3 Style) */}
      <rect x="74" y="34" width="22" height="44" rx="5" fill="#ffffff" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="78" y="26" width="14" height="8" rx="2.5" fill="#78be21" stroke="#1c261a" strokeWidth="2" />

      <circle cx="114" cy="48" r="20" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="128" y="42" width="24" height="36" rx="7" fill="#c84b31" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="131" y="35" width="18" height="7" rx="2.5" fill="#f4a261" stroke="#1c261a" strokeWidth="2" />

      {/* Kraft Paper Bag */}
      <path
        d="M64 68H156L162 134H58L64 68Z"
        fill="#e6ccb2"
        stroke="#1c261a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M88 94H132M96 106H124" stroke="#78be21" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function JourneyDeliveryPartnerArt() {
  return (
    <svg viewBox="0 0 220 150" className="journey-card-svg" fill="none">
      {/* Delivery Partner with Red Cap & Wooden Crate (Image 5 Style) */}
      <circle cx="110" cy="42" r="20" fill="#f7cbb0" stroke="#1c261a" strokeWidth="2.4" />
      <path d="M90 38C90 25 99 18 110 18C121 18 130 25 130 38H90Z" fill="#b83a2d" stroke="#1c261a" strokeWidth="2.4" />
      <path d="M92 38H138C138 42 128 45 114 45" fill="#852117" stroke="#1c261a" strokeWidth="2" />
      <circle cx="103" cy="43" r="2.2" fill="#1c261a" />
      <circle cx="117" cy="43" r="2.2" fill="#1c261a" />
      <path d="M104 51C108 55 112 55 116 51" stroke="#1c261a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Produce & Wooden Crate */}
      <circle cx="92" cy="76" r="12" fill="#78be21" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="111" cy="74" r="13" fill="#e63946" stroke="#1c261a" strokeWidth="2.2" />
      <circle cx="129" cy="77" r="11" fill="#f77f00" stroke="#1c261a" strokeWidth="2.2" />

      <rect x="70" y="84" width="80" height="13" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="70" y="101" width="80" height="13" rx="3" fill="#bc6c25" stroke="#1c261a" strokeWidth="2.2" />
      <rect x="70" y="118" width="80" height="13" rx="3" fill="#dda15e" stroke="#1c261a" strokeWidth="2.2" />
    </svg>
  );
}

/* =========================================================
   7. CLEAN HEADER & UI VECTOR ICONS (ZERO EMOJIS)
   ========================================================= */
export function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#78be21" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#6c757d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1c261a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function BasketIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function CheckBadgeIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#1c261a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}