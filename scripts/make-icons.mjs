/**
 * Generates the favicon set from the site's own brand mark.
 *
 *   node scripts/make-icons.mjs
 *
 * The mark is the organic blob in Header.astro:
 *   border-radius: 62% 38% 44% 56% / 52% 60% 40% 48%
 *
 * CSS gives each corner a horizontal and a vertical radius. Every opposing
 * pair here sums to exactly 100%, so no radius is scaled down and the shape
 * closes as a smooth blob with no straight edges — four elliptical arcs.
 *
 *   corner   rx    ry
 *   TL       62    52
 *   TR       38    60
 *   BR       44    40
 *   BL       56    48
 *
 * Outputs are committed, so Cloudflare never runs this at build time.
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const CREAM = '#fdfaf4';
/* The header paints the mark in --c-sage (#8fa383) against a cream page. At
 * 16px in a tab strip that is too pale to read, so the icon uses the deeper
 * --c-sage-deep from the same family. */
const SAGE = '#47603e';

const blob = 'M62,0 A38,60 0 0 1 100,60 A44,40 0 0 1 56,100 A56,48 0 0 1 0,52 A62,52 0 0 1 62,0 Z';

/** @param {number} inset padding around the mark, in viewBox units */
const svg = (inset, radius) => {
  const span = 100 - inset * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="${radius}" fill="${CREAM}"/>
  <g transform="translate(${inset} ${inset}) scale(${span / 100})">
    <path d="${blob}" fill="${SAGE}"/>
  </g>
</svg>`;
};

/* Browser tab: generous inset so the blob is not clipped by the tab's own
 * rounding, and soft corners of its own. */
writeFileSync('public/favicon.svg', svg(7, 20) + '\n');
console.log('wrote public/favicon.svg');

/* iOS applies its own mask, so this one is full-bleed square. */
await sharp(Buffer.from(svg(14, 0))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('wrote public/apple-touch-icon.png');

/* Browsers request /favicon.ico unprompted, so it has to be a real ICO, not a
 * renamed PNG. An ICO may wrap a PNG directly: 6-byte ICONDIR, one 16-byte
 * ICONDIRENTRY, then the payload. */
const png = await sharp(Buffer.from(svg(7, 20))).resize(32, 32).png().toBuffer();
const dir = Buffer.alloc(6);
dir.writeUInt16LE(0, 0);          // reserved
dir.writeUInt16LE(1, 2);          // type: icon
dir.writeUInt16LE(1, 4);          // one image
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);          // width
entry.writeUInt8(32, 1);          // height
entry.writeUInt8(0, 2);           // palette size: not paletted
entry.writeUInt8(0, 3);           // reserved
entry.writeUInt16LE(1, 4);        // colour planes
entry.writeUInt16LE(32, 6);       // bits per pixel
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12);      // payload offset: 6 + 16
writeFileSync('public/favicon.ico', Buffer.concat([dir, entry, png]));
console.log('wrote public/favicon.ico');
