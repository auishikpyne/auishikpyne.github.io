// Generates public/og.png (1200×630 social preview) and public/apple-touch-icon.png.
// Run with: npm run og
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const portrait = await sharp('src/assets/portrait.jpg')
  .resize(460, 560, { fit: 'cover', position: 'attention' })
  .composite([{ input: Buffer.from('<svg width="460" height="560"><rect width="460" height="560" rx="28" fill="#fff"/></svg>'), blend: 'dest-in' }])
  .png()
  .toBuffer();

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="85%" cy="10%" r="70%"><stop offset="0" stop-color="#d4f86a" stop-opacity=".28"/><stop offset="1" stop-color="#d4f86a" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="70%"><stop offset="0" stop-color="#786eff" stop-opacity=".3"/><stop offset="1" stop-color="#786eff" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="#08090b"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <rect x="72" y="72" width="44" height="44" rx="12" fill="#d4f86a"/>
  <text x="94" y="101" text-anchor="middle" font-family="Menlo, monospace" font-weight="700" font-size="17" fill="#0b0c08">AP</text>
  <text x="132" y="102" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" fill="#b9b7b0">auishikpyne.github.io</text>
  <text x="72" y="268" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="84" letter-spacing="-3" fill="#efede8">Auishik Pyne</text>
  <text x="72" y="340" font-family="Georgia, serif" font-style="italic" font-size="52" fill="#d4f86a">ML &amp; AI Agent Engineer</text>
  <text x="72" y="420" font-family="Helvetica Neue, Arial, sans-serif" font-size="27" fill="#b9b7b0">AI agents · RAG · Speech ML · LLM evaluation</text>
  <text x="72" y="462" font-family="Helvetica Neue, Arial, sans-serif" font-size="27" fill="#b9b7b0">MS CS (ML) @ Georgia Tech</text>
  <rect x="72" y="520" width="56" height="3" fill="#d4f86a"/>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: portrait, left: 668, top: 36 }])
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile('public/og.png');

const fav = await readFile('public/favicon.svg');
await sharp(fav, { density: 600 }).resize(180, 180).flatten({ background: '#0b0c10' }).png().toFile('public/apple-touch-icon.png');
console.log('og.png + apple-touch-icon.png written');
