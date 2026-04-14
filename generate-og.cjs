const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const WIDTH = 1200;
const HEIGHT = 630;

const canvas = createCanvas(WIDTH, HEIGHT);
const ctx = canvas.getContext('2d');

// === Background ===
ctx.fillStyle = '#0A0A0A';
ctx.fillRect(0, 0, WIDTH, HEIGHT);

// === Radial Blue Glow ===
const glow = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 0, WIDTH / 2, HEIGHT / 2, 350);
glow.addColorStop(0, 'rgba(37, 99, 235, 0.30)');
glow.addColorStop(0.6, 'rgba(37, 99, 235, 0.08)');
glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
ctx.fillStyle = glow;
ctx.fillRect(0, 0, WIDTH, HEIGHT);

// === Main Title ===
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillStyle = '#F5F5F5';
ctx.font = 'bold 72px sans-serif';
ctx.fillText('Vos clients idéaux.', WIDTH / 2, HEIGHT / 2 - 50);
ctx.fillText('En 90 jours.', WIDTH / 2, HEIGHT / 2 + 40);

// === Subtitle ===
ctx.fillStyle = 'rgba(245, 245, 245, 0.5)';
ctx.font = '500 26px sans-serif';
ctx.letterSpacing = '4px';
ctx.fillText('LINK & GROW  —  INFRASTRUCTURE B2B', WIDTH / 2, HEIGHT / 2 + 130);

// === Export as PNG ===
const out = path.join(__dirname, 'public', 'og-image.png');
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync(out, buffer);

console.log(`✅ og-image.png generated: ${buffer.length} bytes`);
console.log(`   Path: ${out}`);
console.log(`   Magic bytes: ${buffer[0]},${buffer[1]},${buffer[2]},${buffer[3]} (should be 137,80,78,71 for PNG)`);
