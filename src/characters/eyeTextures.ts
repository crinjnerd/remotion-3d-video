import { CanvasTexture, SRGBColorSpace } from 'three';

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const bloodshotTextureCache = new Map<string, CanvasTexture>();

/**
 * Generates (and caches) a stylized, deterministic bloodshot sclera CanvasTexture
 * mapped to the front hemisphere of a chibi eye (phi: 0..PI, theta: 0..PI).
 * Uses seeded veins so Remotion frame renders stay 100% reproducible.
 */
export function createBloodshotScleraTexture(
  intensity = 1,
  seed = 7
): CanvasTexture {
  const k = Math.max(0, Math.min(1, intensity));
  const cacheKey = `solid|${k.toFixed(3)}|${seed.toFixed(3)}`;
  const cached = bloodshotTextureCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const width = 256;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Solid red sclera shade (blends smoothly from white at intensity=0 to rich red at intensity=1)
    const r = Math.round(255 - k * 25);
    const g = Math.round(255 - k * 175);
    const b = Math.round(255 - k * 175);
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.fillRect(0, 0, width, height);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  bloodshotTextureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Deterministic periodic blink factor (0 = open, 1 = fully closed)
 * driven strictly by frame time so Remotion renders remain reproducible.
 */
export function computeAutoBlink(
  frame: number,
  fps: number,
  seed = 0,
  periodSeconds = 3.2
): number {
  const offset = seededUnit(seed * 3.7 + 1.1) * periodSeconds;
  const t = ((frame / fps) + offset) % periodSeconds;
  const blinkDuration = 0.19;
  if (t > blinkDuration) return 0;
  // Fast crisp close, slightly gentler reopen
  const p = t / blinkDuration;
  return p < 0.42 ? p / 0.42 : 1 - (p - 0.42) / 0.58;
}
