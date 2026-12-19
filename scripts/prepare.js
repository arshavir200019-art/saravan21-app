// آماده‌سازی نسخه آفلاین: کتابخانه‌های CDN و فونت از node_modules کپی و آدرس‌ها در HTML جایگزین می‌شوند.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'app'), vend = path.join(out, 'vendor'), fonts = path.join(vend, 'fonts');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(fonts, { recursive: true });
const nm = p => path.join(root, 'node_modules', p);
const cp = (from, to) => { if (!fs.existsSync(from)) throw new Error('فایل پیدا نشد: ' + from); fs.copyFileSync(from, path.join(vend, to)); };

cp(nm('chart.js/dist/chart.umd.js'), 'chart.umd.min.js');
cp(nm('xlsx/dist/xlsx.full.min.js'), 'xlsx.full.min.js');
cp(nm('exceljs/dist/exceljs.min.js'), 'exceljs.min.js');
cp(nm('html2canvas/dist/html2canvas.min.js'), 'html2canvas.min.js');
cp(nm('jspdf/dist/jspdf.umd.min.js'), 'jspdf.umd.min.js');

// فونت وزیرمتن (زیرمجموعه عربی/فارسی + لاتین)
let css = '';
for (const w of [400, 500, 600, 700, 800, 900]) {
  for (const sub of ['arabic', 'latin']) {
    const f = `vazirmatn-${sub}-${w}-normal.woff2`;
    const src = nm('@fontsource/vazirmatn/files/' + f);
    if (!fs.existsSync(src)) throw new Error('فونت پیدا نشد: ' + f);
    fs.copyFileSync(src, path.join(fonts, f));
    const range = sub === 'arabic'
      ? 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0898-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'
      : 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
    css += `@font-face{font-family:'Vazirmatn';font-style:normal;font-display:swap;font-weight:${w};src:url(fonts/${f}) format('woff2');unicode-range:${range}}\n`;
  }
}
fs.writeFileSync(path.join(vend, 'vazirmatn.css'), css);

let html = fs.readFileSync(path.join(root, 'src', 'index.source.html'), 'utf8');
const map = [
  [/https:\/\/fonts\.googleapis\.com\/css2\?family=Vazirmatn[^"']*/g, 'vendor/vazirmatn.css'],
  [/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/Chart\.js\/4\.4\.1\/chart\.umd\.min\.js/g, 'vendor/chart.umd.min.js'],
  [/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/xlsx\/0\.18\.5\/xlsx\.full\.min\.js/g, 'vendor/xlsx.full.min.js'],
  [/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/exceljs\/4\.4\.0\/exceljs\.min\.js/g, 'vendor/exceljs.min.js'],
  [/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/html2canvas\/1\.4\.1\/html2canvas\.min\.js/g, 'vendor/html2canvas.min.js'],
  [/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/jspdf\/2\.5\.1\/jspdf\.umd\.min\.js/g, 'vendor/jspdf.umd.min.js'],
];
for (const [re, to] of map) html = html.replace(re, to);
// فقط timeapi.io (ساعت آنلاین، دارای جایگزین) باید بماند
const left = (html.match(/https?:\/\/(?!www\.w3\.org|schemas\.openxmlformats|timeapi\.io)[^"'\s)<]+/g) || []).filter(u => /cdnjs|googleapis|gstatic|unpkg|jsdelivr/.test(u));
if (left.length) throw new Error('آدرس CDN باقی مانده: ' + left.join(', '));
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.copyFileSync(path.join(root, 'build', 'icon.png'), path.join(out, 'icon.png'));
console.log('app/ آماده شد.');
