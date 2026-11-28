import React from "react";
import "./BasketArt.css";
export default function BasketArt() {
  return (
    <svg
      className="basket-art"
      viewBox="0 0 620 430"
      role="img"
      aria-label="Illustrated farm basket filled with fresh vegetables"
    >
      <ellipse
        cx="320"
        cy="382"
        rx="245"
        ry="22"
        fill="#d9d0b9"
        opacity=".65"
      />
      <path
        d="M140 180 L500 180 L460 345 Q455 365 430 365 L205 365 Q185 365 180 345 Z"
        fill="#1d4936"
        stroke="#173d2e"
        strokeWidth="8"
      />
      <path
        d="M155 205 L485 205 L450 340 Q445 350 425 350 L215 350 Q200 350 195 338 Z"
        fill="#78be21"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M${195 + i * 34} 210 l-8 120`}
          stroke="#1d4936"
          strokeWidth="13"
          opacity=".8"
        />
      ))}
      <path
        d="M160 184 Q140 130 190 120 Q220 100 245 140 L270 195"
        fill="#e9a35f"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M250 190 Q215 70 270 55 Q310 50 300 190"
        fill="#f08b43"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M300 190 Q285 85 345 80 Q370 100 355 190"
        fill="#9bbd4c"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M360 190 Q350 65 400 50 Q430 80 405 195"
        fill="#488e45"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M405 195 Q400 100 455 115 Q480 140 460 205"
        fill="#e9b64e"
        stroke="#28533b"
        strokeWidth="5"
      />
      <g stroke="#28533b" strokeWidth="4">
        <path d="M215 190 Q145 120 115 160 Q130 200 215 190" />
        <path d="M245 195 Q210 115 190 95 Q245 105 245 195" />
        <path d="M335 195 Q350 110 390 95 Q380 155 335 195" />
        <path d="M430 195 Q485 130 520 145 Q490 195 430 195" />
      </g>
      <circle
        cx="245"
        cy="165"
        r="47"
        fill="#e65b35"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path d="M240 122 q10 -20 25 -15 q-2 25 -25 25" fill="#28533b" />
      <circle
        cx="375"
        cy="160"
        r="44"
        fill="#e5b844"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path d="M365 118 q12 -25 28 -14 q-4 23 -28 25" fill="#28533b" />
      <path
        d="M275 100 Q250 40 280 28 Q315 45 300 110"
        fill="#6f9e35"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M310 100 Q320 5 360 20 Q355 65 310 100"
        fill="#78be21"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M170 165 Q135 95 165 65 Q195 115 170 165"
        fill="#86ad42"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M450 170 Q480 90 510 100 Q500 150 450 170"
        fill="#86ad42"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M205 185 Q175 125 195 95 Q220 140 205 185"
        fill="#d6a83d"
        stroke="#28533b"
        strokeWidth="5"
      />
      <path
        d="M235 210 Q305 240 390 210"
        stroke="#e7e2cf"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <text
        x="320"
        y="290"
        textAnchor="middle"
        fill="#fff8e9"
        fontFamily="Oswald"
        fontSize="28"
        letterSpacing="5"
      >
        FARM2BAY
      </text>
    </svg>
  );
}
