// Shrinks a photo on the phone to a JPEG near the target size, longest side up to 1600 px, right way up.
// The target is 80 KB, or ?kb=40 or ?kb=120. The photo stays in memory and is never stored.
const LONGEST = 1600;

export function targetKb() {
  const kb = Number(new URLSearchParams(location.search).get('kb'));
  return kb >= 10 && kb <= 400 ? kb : 80;
}

async function open(file) {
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

const toJpeg = (canvas, quality) => new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));

export async function shrink(file) {
  const image = await open(file);
  const width = image.width || image.naturalWidth;
  const height = image.height || image.naturalHeight;
  const limit = targetKb() * 1024;
  let scale = Math.min(1, LONGEST / Math.max(width, height));
  let best;
  for (let round = 0; round < 6; round++) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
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
