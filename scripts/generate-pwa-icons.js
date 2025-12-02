import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const INPUT_SVG = 'public/icon.svg';
const OUTPUT_DIR = 'public';

async function generateIcons() {
  try {
    const svgBuffer = fs.readFileSync(INPUT_SVG);

    const sizes = [
      { name: 'pwa-192x192.png', size: 192 },
      { name: 'pwa-512x512.png', size: 512 },
      { name: 'apple-touch-icon.png', size: 180 },
    ];

    for (const icon of sizes) {
      await sharp(svgBuffer)
        .resize(icon.size, icon.size)
        .png()
        .toFile(path.join(OUTPUT_DIR, icon.name));
      console.log(`Generated ${icon.name}`);
    }
    
    console.log('Icon generation complete!');
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();
