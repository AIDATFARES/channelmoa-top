/**
 * Builds the ChannelMoa brand files (run with: npm run assets).
 * Mark: a mint tile with a plum "C" ring that holds a small play triangle.
 * Outputs: public/brand/*, src/app/icon.svg, apple-icon.png, favicon.ico,
 * public/og/channelmoa-share.png and the blog images in public/images/blog.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#1b1222', panel: '#231730', panel2: '#2b1d3a', line: '#3d2c52', mint: '#6fe3b0', cream: '#f1e6cf', text: '#f6f0f8', muted: '#b9a9c9' };
const FONT = 'Arial, Helvetica, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.mint}"/>
  <path d="M44.5 21.5A17 17 0 1 0 44.5 42.5" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
  <path d="M29 25.5l11 6.5-11 6.5z" fill="${C.ink}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.text}">Channel<tspan fill="${C.mint}">Moa</tspan></text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

/** Flat cover: plum page, mint rule, title in cream, concentric rings on the right. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 70}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <circle cx="${w - 170}" cy="${h / 2}" r="230" fill="none" stroke="${C.line}" stroke-width="2"/>
  <circle cx="${w - 170}" cy="${h / 2}" r="160" fill="none" stroke="${C.line}" stroke-width="2"/>
  <circle cx="${w - 170}" cy="${h / 2}" r="90" fill="${C.panel2}"/>
  <path d="M${w - 190} ${h / 2 - 34}l62 34-62 34z" fill="${C.mint}"/>
  <rect x="70" y="${h / 2 - 160}" width="90" height="6" rx="3" fill="${C.mint}"/>
  <text x="70" y="${h / 2 - 110}" font-family="${FONT}" font-size="26" font-weight="700" fill="${C.mint}" letter-spacing="3">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.cream}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="700" fill="${C.muted}">ChannelMoa</text>
</svg>`;
}

/** Simple figure: numbered rows. */
function figureSvg(title, rows) {
  const w = 1200, h = 150 + rows.length * 96;
  const items = rows.map((r, i) => {
    const y = 120 + i * 96;
    return `<rect x="60" y="${y}" width="1080" height="76" rx="10" fill="${C.panel2}"/>
    <circle cx="106" cy="${y + 38}" r="22" fill="${C.mint}"/>
    <text x="106" y="${y + 47}" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="${C.ink}">${i + 1}</text>
    <text x="150" y="${y + 35}" font-family="${FONT}" font-size="25" font-weight="700" fill="${C.cream}">${esc(r[0])}</text>
    <text x="150" y="${y + 61}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="16" fill="${C.ink}"/>
  <text x="60" y="72" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.mint}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/channelmoa-mark.svg'), markSvg());
  await writeFile(out('public/brand/channelmoa-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/channelmoa-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/channelmoa-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <circle cx="1010" cy="315" r="260" fill="none" stroke="${C.line}" stroke-width="2"/>
    <circle cx="1010" cy="315" r="180" fill="none" stroke="${C.line}" stroke-width="2"/>
    <circle cx="1010" cy="315" r="100" fill="${C.panel2}"/>
    <path d="M988 275l72 40-72 40z" fill="${C.mint}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">Channel<tspan fill="${C.mint}">Moa</tspan></text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="700" fill="${C.cream}">IPTV subscription in 4K</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · free trial</text>
    <rect x="80" y="490" width="250" height="52" rx="10" fill="${C.mint}"/>
    <text x="205" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">channelmoa.top</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/channelmoa-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'FREE TRIAL GUIDE', ['How to test an', 'IPTV free trial']), 'cm-cover-free-trial.webp');
  await webp(coverSvg(1200, 800, '4K SETUP GUIDE', ['What 4K IPTV', 'really needs']), 'cm-cover-4k-needs.webp');
  await webp(figureSvg('A 24-hour trial test plan', [
    ['Evening: peak-time check', 'Watch one live match or channel when the whole street is online'],
    ['Daytime: guide and VOD check', 'Open the TV guide, search a film, start a series episode'],
    ['Second device: login check', 'Install the app on a phone or stick and note how long it takes'],
  ]), 'cm-fig-trial.webp');
  await webp(figureSvg('Where a 4K picture can break', [
    ['The line', 'Speed that dips at peak time, or Wi-Fi that is too far from the TV'],
    ['The device', 'An old stick, a full storage card or an app that needs a restart'],
    ['The stream', 'One channel with a fault, which a restart will not fix'],
  ]), 'cm-fig-4k.webp');
  console.log('assets done');
}
main();
