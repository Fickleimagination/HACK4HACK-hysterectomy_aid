// Shrinks a photo on the phone to a JPEG near the target size, longest side up to 1600 px, right way up.
// The target is 80 KB, or ?kb=40 or ?kb=120. The photo stays in memory and is never stored.
const LONGEST = 1600;

export function targetKb() {
  const kb = Number(new URLSearchParams(location.search).get('kb'));
  return kb >= 10 && kb <= 400 ? kb : 80;
}

export async function open(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch (error) {
    // Older phones: the <img> tag turns the photo the right way up by itself.
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      return image;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

// Draws the photo on the canvas, turned clockwise by turns x 90 degrees, with its sides scaled.
export function draw(image, canvas, turns, scale) {
  const w = Math.max(1, Math.round((image.width || image.naturalWidth) * scale));
  const h = Math.max(1, Math.round((image.height || image.naturalHeight) * scale));
  canvas.width = turns % 2 ? h : w;
  canvas.height = turns % 2 ? w : h;
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(turns * Math.PI / 2);
  ctx.drawImage(image, -w / 2, -h / 2, w, h);
}

const toJpeg = (canvas, quality) => new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));

// turns: how many quarter turns clockwise she chose, applied to the real pixels.
export async function shrink(file, turns = 0) {
  const image = await open(file);
  const width = image.width || image.naturalWidth;
  const height = image.height || image.naturalHeight;
  const limit = targetKb() * 1024;
  let scale = Math.min(1, LONGEST / Math.max(width, height)); // turning does not change the longest side
  let best;
  for (let round = 0; round < 6; round++) {
    const canvas = document.createElement('canvas');
    draw(image, canvas, turns % 4, scale);
    // Best quality that still fits, by halving the gap six times.
    let low = 0.3, high = 0.9;
    best = await toJpeg(canvas, low);
    if (best.size > limit) { scale *= 0.8; continue; }
    for (let step = 0; step < 6; step++) {
      const mid = (low + high) / 2;
      const blob = await toJpeg(canvas, mid);
      if (blob.size <= limit) { best = blob; low = mid; } else high = mid;
    }
    break;
  }
  if (image.close) image.close();
  return best;
}
