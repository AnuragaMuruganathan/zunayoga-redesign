// Resizes the original Zuna Yoga assets to the sizes the layout uses and converts them to WebP.
// Usage: node scripts/optimize-images.mjs <folder-with-originals>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
const out = path.resolve('public/img');
fs.mkdirSync(out, { recursive: true });

// [source file, output name, widths, quality]
const jobs = [
  ['ZY1_0307-6.jpg', 'hero', [1600, 1200], 66],
  ['312978469_l-scaled.jpg', 'bali', [1920, 1200], 62],
  ['WhatsApp-Image-2025-12-26-at-16.07.02.jpg', 'leaves', [1920, 1200], 58],
  ['Zuna-Yoga-Home-3.jpg', 'presence', [1400, 800], 66],
  ['ZY1_5870-2.jpg', 'quote', [800], 70],
  ['Bali-Yoga-Teacher-Training-238-2.jpg', 'why-lead', [1200, 900], 66],
  ['Bali-Yoga-Teacher-Training-68-3.jpg', 'why-strong', [1200, 900], 66],
  ['DSC_1963-4.jpg', 'why-soul', [1200, 900], 66],
  ['DSC_6765-2.jpg', 'why-know', [1200, 900], 66],
  ['ZY14753-scaled.jpg', 'prog-meditation', [1600, 700], 64],
  ['ZY14598.jpg', 'prog-200', [600], 72],
  ['Jan-26-Feb-2_@racquelvesper.jpg', 'prog-online', [600], 60],
  ['DSC_0756-2.jpg', 'prog-retreat', [600], 72],
  ['Conscious-Calibration-4.jpg', 'method-meditation', [450], 72],
  ['DSC_2404-2.jpg', 'method-philosophy', [600], 74],
  ['DSC_2714.jpg', 'method-biomechanics', [600], 74],
  ['Yoga-Teacher-Training-Bali-9282.jpg', 'method-krama', [600], 74],
  ['Yoga-Teacher-Training-Bali-1361.jpg', 'method-breath', [600], 74],
  ['DSC_0089.jpg', 'teach-heart', [600], 74],
  ['Yoga-Teacher-Training-28.jpg', 'teach-curriculum', [600], 74],
  ['ZY1_2472.jpg', 'teach-groups', [600], 74],
  ['R29Zuna1111-7785.jpg', 'team-everett', [600], 74],
  ['R29Zuna1111-7520.jpg', 'team-marion', [640], 74],
  ['what-inspired-you-to-create-zuna.jpg', 'video-inspired', [640], 74],
  ['thumb-5.jpg', 'video-unique', [960], 70],
  ['Yoga-teacher-Training-Video.webp', 'video-bali', [960], 70],
];

let total = 0;
for (const [file, name, widths, quality] of jobs) {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  for (const [i, w] of widths.entries()) {
    const width = Math.min(w, meta.width);
    const suffix = i === 0 ? '' : `-${width}`;
    const dest = path.join(out, `${name}${suffix}.webp`);
    const info = await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 }).toFile(dest);
    total += info.size;
    console.log(`${name}${suffix}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
  }
}
// Yoga Alliance badges keep their transparency.
for (const [file, name] of [['RYS200Thumb2.webp', 'rys200'], ['RYS300Thumb2.png', 'rys300']]) {
  const info = await sharp(path.join(src, file)).webp({ quality: 85 }).toFile(path.join(out, `${name}.webp`));
  total += info.size;
}
console.log(`total ${(total / 1024).toFixed(0)} KB`);
