/**
 * Generates the social share card (og:image) at 1200x630.
 *
 * Run manually after changing the portrait or the practice name:
 *   node scripts/make-og-image.mjs
 *
 * The PNG is committed, so Cloudflare never runs this at build time and the
 * deploy has no image-generation dependency.
 */
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const W = 1200;
const H = 630;

const CREAM = '#fdfaf4';
const BEIGE = '#f4ece0';
const SAGE_SOFT = '#dde5d6';
const SAGE_DEEP = '#47603e';
const INK = '#2c332a';
const INK_SOFT = '#5a5750';

const SERIF = "Times New Roman, Times, Georgia, serif";
const SANS = "Helvetica Neue, Helvetica, Arial, sans-serif";
const CJK = `PingFang SC, Hiragino Sans GB, Heiti SC, ${SANS}`;

const cards = [
  {
    out: 'public/og-image.png',
    eyebrow: 'THERAPIST \u00B7 IRVINE, CALIFORNIA',
    title: 'Alice Zhang Therapy',
    line1: 'Licensed Marriage and Family Therapist',
    line2: 'Sessions in English and Mandarin',
    font: SERIF,
    subFont: SANS,
    letter: '3.4',
    titleSize: 68,
  },
  {
    out: 'public/og-image-zh.png',
    eyebrow: '\u5FC3\u7406\u54A8\u8BE2\u5E08 \u00B7 \u52A0\u5DDE\u5C14\u6E7E',
    title: 'Alice Zhang \u5FC3\u7406\u54A8\u8BE2',
    line1: '\u6301\u7167\u5A5A\u59FB\u4E0E\u5BB6\u5EAD\u6CBB\u7597\u5E08\uFF08LMFT\uFF09',
    line2: '\u63D0\u4F9B\u4E2D\u6587\u4E0E\u82F1\u6587\u54A8\u8BE2',
    font: CJK,
    subFont: CJK,
    letter: '1.5',
    titleSize: 52,
  },
];

const dir = 'src/assets';
const portraitFile = readdirSync(dir).find((n) => /^portrait\.(jpe?g|png|webp|avif)$/i.test(n));
if (!portraitFile) throw new Error('No portrait found in src/assets');

const D = 340;
const mask = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2}" fill="#fff"/></svg>`);

const portrait = await sharp(join(dir, portraitFile))
  .resize(D, D, { fit: 'cover', position: 'attention' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const c of cards) {
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${CREAM}"/>
  <circle cx="1040" cy="100" r="230" fill="${BEIGE}"/>
  <circle cx="120" cy="600" r="170" fill="${BEIGE}"/>
  <circle cx="905" cy="315" r="188" fill="${SAGE_SOFT}"/>
  <text x="90" y="205" font-family="${c.subFont}" font-size="21" font-weight="700"
        letter-spacing="${c.letter}" fill="${SAGE_DEEP}">${esc(c.eyebrow)}</text>
  <text x="90" y="300" font-family="${c.font}" font-size="${c.titleSize}" fill="${INK}">${esc(c.title)}</text>
  <text x="90" y="372" font-family="${c.subFont}" font-size="27" fill="${INK_SOFT}">${esc(c.line1)}</text>
  <text x="90" y="418" font-family="${c.subFont}" font-size="27" fill="${INK_SOFT}">${esc(c.line2)}</text>
  <rect x="90" y="470" width="96" height="5" rx="2.5" fill="${SAGE_DEEP}"/>
  <text x="90" y="534" font-family="${c.subFont}" font-size="23" fill="${INK_SOFT}">alicezhangtherapy.com</text>
</svg>`);

  await sharp(bg)
    .composite([{ input: portrait, left: 905 - D / 2, top: 315 - D / 2 }])
    .png({ quality: 90 })
    .toFile(c.out);
  console.log('wrote', c.out);
}
