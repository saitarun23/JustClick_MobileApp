# Farm2Bay modular Vite + React website

## Run locally
1. Extract the ZIP.
2. Open the `Farm2Bay-Modular` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost link printed by Vite.

## Build
Run `npm run build`.

## Modular structure
Every major section has its own JSX component and CSS:
- Header.jsx / Header.css
- Hero.jsx / Hero.css
- BasketArt.jsx / BasketArt.css
- Ticker.jsx / Ticker.css
- Categories.jsx / Categories.css
- Products.jsx / Products.css
- Story.jsx / Story.css
- HowItWorks.jsx / HowItWorks.css
- Closing.jsx / Closing.css
- Footer.jsx / Footer.css
- CartDrawer.jsx / CartDrawer.css

App.jsx assembles the sections and owns the shared product/cart state. global.css contains shared theme tokens, reusable styles, and global responsive/motion preferences.
