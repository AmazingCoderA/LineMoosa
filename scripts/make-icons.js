/* Render the source SVG into PNG sizes used by Capacitor Assets and Electron. */
'use strict';

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'resources', 'icon.svg');
const icon = path.join(root, 'resources', 'icon.png');
const splash = path.join(root, 'resources', 'splash.png');
const splashDark = path.join(root, 'resources', 'splash-dark.png');

async function main() {
  if (!fs.existsSync(source)) throw new Error('resources/icon.svg is missing');
  const svg = fs.readFileSync(source);

  await sharp(svg, { density: 384 }).resize(1024, 1024).png().toFile(icon);

  const centered = await sharp(svg, { density: 384 }).resize(760, 760).png().toBuffer();
  const canvas = function (background, out) {
    return sharp({
      create: { width: 2732, height: 2732, channels: 4, background }
    }).composite([{ input: centered, gravity: 'center' }]).png().toFile(out);
  };

  await canvas('#070b18', splash);
  await canvas('#070b18', splashDark);
  console.log('icons ready:', [icon, splash, splashDark].map(function (p) {
    return path.relative(root, p);
  }).join(', '));
}

main().catch(function (error) {
  console.error(error);
  process.exitCode = 1;
});
