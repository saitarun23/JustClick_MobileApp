// Every image inside src/assets/images (Vite bundles them locally)
const files = import.meta.glob(
  './assets/images/*.{png,jpg,jpeg,webp,avif,gif,svg,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);

const pretty = (s) =>
  s
    .replace(/^\d+[\s._-]*/, '')   // "01-tomato" -> "tomato"
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const ALL_IMAGES = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, url]) => {
    const file = path.split('/').pop().replace(/\.[^.]+$/, '');
    return { key: file.toLowerCase(), label: pretty(file) || 'Fresh', url };
  });

// findImage('tomato') -> matches tomato.png, tomatoes.webp, 02-tomato.jpg ...
export const findImage = (...keys) => {
  for (const k of keys) {
    const key = k.toLowerCase();
    const hit =
      ALL_IMAGES.find((i) => i.key === key) ||
      ALL_IMAGES.find((i) => i.key.includes(key));
    if (hit) return hit.url;
  }
  return null;
};