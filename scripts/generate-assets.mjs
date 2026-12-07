/**
 * Builds the SWIPTV brand files (run with: npm run assets).
 * Mark: two chevrons (a swipe forward), aqua and sand,
 * on a dark rounded tile. Outputs:
 *   public/brand/swiptv-mark.svg, public/brand/swiptv-logo.svg,
 *   src/app/icon.svg, src/app/apple-icon.png, src/app/favicon.ico,
 *   public/brand/swiptv-icon-{192,512}.png, public/og/swiptv-share.png,
 *   public/images/blog/*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#15100f', panel: '#211916', panel2: '#2b211d', line: '#43342d', gold: '#2cc9b9', blue: '#e9c9a0', text: '#f7efe4', muted: '#b3a597' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.panel2}"/>
  <path d="M17 17l16 15-16 15" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M33 17l16 15-16 15" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="230" height="64" viewBox="0 0 230 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.text}">SW</text>
  <rect x="126" y="16" width="84" height="32" rx="7" fill="${C.gold}"/>
  <text x="168" y="40" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="700" fill="${C.ink}">IPTV</text>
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

/** Simple flat cover: title on dark brown with an aqua bar and a few soft shapes. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 66}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <path d="M${w - 330} ${h / 2 - 120}l130 120-130 120" fill="none" stroke="${C.panel2}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${w - 210} ${h / 2 - 120}l130 120-130 120" fill="none" stroke="${C.blue}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="70" y="${h / 2 - 150}" width="64" height="8" rx="4" fill="${C.gold}"/>
  <text x="70" y="${h / 2 - 100}" font-family="${FONT}" font-size="26" font-weight="600" fill="${C.gold}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">SWIPTV</text>
</svg>`;
}

/** Simple figure: labelled bars/steps. */
function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="12" fill="${C.panel2}"/>
    <rect x="60" y="${y}" width="12" height="72" rx="6" fill="${C.gold}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="18" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.gold}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/swiptv-mark.svg'), markSvg());
  await writeFile(out('public/brand/swiptv-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/swiptv-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/swiptv-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <path d="M880 180l140 135-140 135" fill="none" stroke="${C.panel2}" stroke-width="60" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">SWIPTV</text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="600" fill="${C.gold}">The best IPTV subscription</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · free trial</text>
    <rect x="80" y="490" width="190" height="52" rx="26" fill="${C.gold}"/>
    <text x="175" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">swiptv.online</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/swiptv-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'IPTV PLAN GUIDE', ['How to choose an', 'IPTV plan']), 'sw-cover-choose-plan.webp');
  await webp(coverSvg(1200, 800, 'FIX GUIDE', ['Stop IPTV', 'buffering']), 'sw-cover-fix-buffering.webp');
  await webp(figureSvg('Screens and who uses them', [
    ['1 screen', 'One viewer, one TV or phone playing at a time'],
    ['2 screens', 'A couple or two rooms, priced 10% below two single plans'],
    ['3 screens', 'A busy household: living room, bedroom and a tablet'],
  ]), 'sw-fig-screens.webp');
  await webp(figureSvg('Where buffering comes from', [
    ['1. The line', 'Speed that dips at peak time, or Wi-Fi that is too far away'],
    ['2. The device', 'A full stick, an old box or an app that needs a restart'],
    ['3. The stream', 'One channel with a fault, which a restart will not fix'],
  ]), 'sw-fig-buffering.webp');
  console.log('assets done');
}
main();
