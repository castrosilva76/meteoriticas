// Gera public/og-image.jpg (1200x630, para redes sociais) e os ícones PNG.
// Rode com: npm run og
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const p = (f) => fileURLToPath(new URL(f, root));

// Estrelas determinísticas para o fundo.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const stars = Array.from({ length: 260 }, () => {
  const r = rnd() < 0.05 ? 1.6 + rnd() : 0.5 + rnd() * 0.9;
  return `<circle cx="${(rnd() * 1200).toFixed(1)}" cy="${(rnd() * 630).toFixed(1)}" r="${r.toFixed(2)}" fill="#f4f6ff" opacity="${(0.25 + rnd() * 0.6).toFixed(2)}"/>`;
}).join('');

const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="sky" cx=".8" cy="0" r="1"><stop offset="0" stop-color="#18224f"/><stop offset=".65" stop-color="#060a1a"/></radialGradient>
    <linearGradient id="trail" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#fff4dc"/><stop offset=".2" stop-color="#ff8a1f" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient>
    <filter id="b"><feGaussianBlur stdDeviation="9"/></filter>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  ${stars}
  <polygon points="820,380 1240,-60 1260,-30 860,420" fill="url(#trail)" filter="url(#b)"/>
  <polygon points="830,385 1240,-50 1245,-45 845,400" fill="url(#trail)"/>
  <circle cx="830" cy="400" r="240" fill="url(#glow)"/>
  <text x="80" y="330" font-family="Bodoni Moda, Georgia, serif" font-size="104" font-weight="600" fill="#eef1fa">Meteoríticas</text>
  <text x="84" y="400" font-family="Bodoni Moda, Georgia, serif" font-style="italic" font-size="44" fill="#ffc861">Astronomia &amp; Meteoritos</text>
  <text x="84" y="520" font-family="Figtree, Arial, sans-serif" font-size="26" fill="#a9b2cd">Museu Nacional · UFRJ</text>
</svg>`;

const rock = await sharp(await readFile(p('src/assets/img/meteorito.webp')))
  .resize({ width: 400 })
  .rotate(-12, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

await sharp(Buffer.from(bg))
  .composite([{ input: rock, left: 650, top: 230 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(p('public/og-image.jpg'));

const fav = await readFile(p('public/favicon.svg'));
for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  await sharp(fav, { density: 600 }).resize(size, size).png().toFile(p(`public/${name}`));
}
console.log('og-image.jpg e ícones gerados em public/');
