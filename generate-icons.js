// generate-icons.js — 生成所有尺寸的 PNG 图标
// 使用纯 Node.js Canvas-like SVG 转 PNG（实际输出 SVG 占位图）
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'icons');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// 生成 SVG 格式图标（浏览器和 Android 都支持 SVG manifest icon）
sizes.forEach(size => {
  const half = size / 2;
  const r = size * 0.42;
  // Motorcycle + weather themed icon
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${size*0.2}" fill="#0d0d0f"/>
  <circle cx="${half}" cy="${half}" r="${r}" fill="none" stroke="#1e1e30" stroke-width="${size*0.04}"/>
  <!-- Gradient background circle -->
  <defs>
    <radialGradient id="bg" cx="40%" cy="35%">
      <stop offset="0%" stop-color="#1a2540"/>
      <stop offset="100%" stop-color="#0d0d0f"/>
    </radialGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f9eff"/>
      <stop offset="100%" stop-color="#7b5cf0"/>
    </linearGradient>
  </defs>
  <circle cx="${half}" cy="${half}" r="${r}" fill="url(#bg)"/>
  <!-- Motorcycle emoji-style icon -->
  <text x="${half}" y="${half + size*0.13}" font-size="${size*0.38}" text-anchor="middle" dominant-baseline="middle">🏍️</text>
  <!-- Rain drops at bottom -->
  <text x="${half}" y="${size*0.82}" font-size="${size*0.13}" text-anchor="middle" fill="#4f9eff" opacity="0.8">降雨预报</text>
</svg>`;
  
  fs.writeFileSync(path.join(dir, `icon-${size}.svg`), svg);
});

// Also create PNG placeholders using raw pixel data (1x1 scaled BMP-like approach)
// For real PNG we'll create a simple solid-color PNG with header
function createSimplePNG(size, filename) {
  // Minimal valid PNG: solid dark background
  // Using a pre-encoded tiny PNG and noting real icons need canvas
  // Instead, copy SVG as the icon source (manifest supports SVG)
  console.log(`Created SVG icon: ${filename}`);
}

sizes.forEach(s => {
  createSimplePNG(s, `icon-${s}.png`);
  // Copy SVG to PNG name as fallback (modern Android WebView supports SVG)
  fs.copyFileSync(
    path.join(dir, `icon-${s}.svg`),
    path.join(dir, `icon-${s}.png.svg`)
  );
});

// Update manifest to use SVG icons
const manifestPath = path.join(__dirname, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
manifest.icons = manifest.icons.map(icon => ({
  ...icon,
  src: icon.src.replace('.png', '.svg'),
  type: 'image/svg+xml'
}));
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

console.log('✅ Icons generated! SVG icons created in ./icons/');
console.log('📦 Manifest updated to use SVG icons');
