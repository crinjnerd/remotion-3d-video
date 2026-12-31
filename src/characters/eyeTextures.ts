import { CanvasTexture, SRGBColorSpace } from 'three';

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Projects a front-facing screen-space eye coordinate (x, y in unit circle,
 * camera looking along -Z) onto the Three.js front-hemisphere SphereGeometry UV
 * (phiStart = 0, phiLength = PI, thetaStart = 0, thetaLength = PI).
 */
function eyeXYToCanvas(
  x: number,
  y: number,
  width: number,
  height: number
): [number, number] {
  const r2 = x * x + y * y;
  const clampScale = r2 > 0.998 ? Math.sqrt(0.998 / r2) : 1;
  const cx = x * clampScale;
  const cy = y * clampScale;
  const cz = Math.sqrt(Math.max(0, 1 - cx * cx - cy * cy));
  const phi = Math.atan2(cz, -cx); // 0 (left) -> PI (right)
  const theta = Math.acos(Math.max(-1, Math.min(1, cy))); // 0 (top) -> PI (bottom)
  return [(phi / Math.PI) * width, (theta / Math.PI) * height];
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
  const cacheKey = `${k.toFixed(3)}|${seed.toFixed(3)}`;
  const cached = bloodshotTextureCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const width = 256;
  const height = 256;
  const widthScale = width / 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Faint warm-pink irritated sclera base (crisp enough to pop in vinyl style)
    const baseG = Math.round(252 - k * 24);
    const baseB = Math.round(252 - k * 28);
    ctx.fillStyle = `rgb(255, ${baseG}, ${baseB})`;
    ctx.fillRect(0, 0, width, height);

    // Paint an irritated rosy-red rim wash radially in screen space so the
    // visible outer sclera ring around the iris looks noticeably inflamed
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let py = 0; py < height; py++) {
      const theta = (py / (height - 1)) * Math.PI;
      const sinT = Math.sin(theta);
      const y = Math.cos(theta);
      for (let px = 0; px < width; px++) {
        const phi = (px / (width - 1)) * Math.PI;
        const x = -Math.cos(phi) * sinT;
        const r = Math.min(1, Math.sqrt(x * x + y * y));

        // Stronger irritation in the horizontal inner/outer eye corners
        const cornerBoost = 0.65 + 0.5 * Math.pow(Math.abs(x) / Math.max(0.001, r), 1.6);
        // Visible tint starts around r = 0.55 and deepens toward sclera edge r = 1.0
        const edge = Math.max(0, (r - 0.52) / 0.48);
        const wash = Math.min(1, Math.pow(edge, 1.45) * cornerBoost * 0.72 * k);

        const idx = (py * width + px) * 4;
        data[idx] = Math.round(data[idx] * (1 - wash) + 236 * wash);
        data[idx + 1] = Math.round(data[idx + 1] * (1 - wash) + 92 * wash);
        data[idx + 2] = Math.round(data[idx + 2] * (1 - wash) + 104 * wash);
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Draw organic branching bloodshot veins radiating from outer edges toward the iris
    const drawVeinBranch = (
      startAngle: number,
      startR: number,
      endR: number,
      baseWidth: number,
      branchSeed: number,
      depth: number
    ) => {
      const steps = 10;
      const pts: Array<[number, number]> = [];
      let angle = startAngle;

      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const r = startR + (endR - startR) * f;
        const wiggle = (seededUnit(branchSeed + i * 3.17) - 0.5) * 0.14;
        angle += wiggle;
        const [px, py] = eyeXYToCanvas(
          r * Math.cos(angle),
          r * Math.sin(angle),
          width,
          height
        );
        pts.push([px, py]);
      }

      for (let i = 0; i < steps; i++) {
        const f = i / steps;
        ctx.strokeStyle =
          depth === 0
            ? `rgba(198, 28, 44, ${0.88 * k})`
            : `rgba(218, 52, 66, ${(0.76 - depth * 0.14) * k})`;
        ctx.lineWidth = Math.max(1.2, baseWidth * (1 - f * 0.62));
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
        ctx.stroke();

        // Fork small capillary sub-branches
        if (
          depth < 2 &&
          i >= 2 &&
          i <= steps - 3 &&
          seededUnit(branchSeed + i * 11.4 + 1.3) > 0.52
        ) {
          const forkSign = seededUnit(branchSeed + i * 7.9) > 0.5 ? 1 : -1;
          const rFork = startR + (endR - startR) * f;
          const forkAngle = angle + forkSign * (0.18 + seededUnit(branchSeed + i * 2.1) * 0.16);
          const forkEndR = Math.max(0.56, rFork - (0.12 + seededUnit(branchSeed + i * 5.2) * 0.1));
          drawVeinBranch(
            forkAngle,
            rFork,
            forkEndR,
            baseWidth * 0.58,
            branchSeed + i * 29.7 + depth * 13.1,
            depth + 1
          );
        }
      }
    };

    // Anchor clusters densely on left & right corners plus lighter top & bottom veins
    const baseAngles: Array<{ angle: number; reach: number; width: number }> = [
      // Left outer corner cluster
      { angle: Math.PI - 0.36, reach: 0.56, width: 6.2 },
      { angle: Math.PI - 0.14, reach: 0.53, width: 7.4 },
      { angle: Math.PI + 0.08, reach: 0.52, width: 7.8 },
      { angle: Math.PI + 0.3, reach: 0.55, width: 6.6 },
      { angle: Math.PI + 0.54, reach: 0.62, width: 5.4 },
      // Right outer corner cluster
      { angle: -0.34, reach: 0.56, width: 6.4 },
      { angle: -0.1, reach: 0.52, width: 7.6 },
      { angle: 0.12, reach: 0.53, width: 7.4 },
      { angle: 0.34, reach: 0.56, width: 6.2 },
      { angle: 0.56, reach: 0.63, width: 5.2 },
      // Lower sclera veins (clearly visible during wide/droopy looks)
      { angle: -Math.PI * 0.68, reach: 0.62, width: 5.4 },
      { angle: -Math.PI * 0.5, reach: 0.6, width: 5.6 },
      { angle: -Math.PI * 0.32, reach: 0.62, width: 5.2 },
      // Upper sclera veins
      { angle: Math.PI * 0.68, reach: 0.64, width: 5.0 },
      { angle: Math.PI * 0.5, reach: 0.65, width: 4.8 },
      { angle: Math.PI * 0.32, reach: 0.64, width: 5.0 },
    ];

    baseAngles.forEach((v, idx) => {
      const jitter = (seededUnit(seed * 19.3 + idx * 4.7) - 0.5) * 0.12;
      const reachJitter = (seededUnit(seed * 7.1 + idx * 8.3) - 0.5) * 0.05;
      drawVeinBranch(
        v.angle + jitter,
        0.99,
        Math.max(0.5, Math.min(0.76, v.reach + reachJitter)),
        v.width * widthScale,
        seed * 101 + idx * 17.3,
        0
      );
    });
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
