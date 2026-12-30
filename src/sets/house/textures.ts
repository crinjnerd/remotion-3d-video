import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/**
 * Generates a warm hardwood plank floor texture.
 */
export function createHardwoodTexture(
  basePalette = ['#c59260', '#b88553', '#cfa06e', '#be8b59'],
  repeatX = 4,
  repeatY = 3
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = basePalette[0];
    ctx.fillRect(0, 0, 512, 512);

    const rows = 8;
    const rowH = 512 / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * 128;
      for (let c = -1; c < 3; c++) {
        ctx.fillStyle = basePalette[(r * 3 + c + 4) % basePalette.length];
        ctx.fillRect(c * 256 + offset, r * rowH, 256, rowH);
        ctx.strokeStyle = 'rgba(72, 46, 24, 0.24)';
        ctx.lineWidth = 3;
        ctx.strokeRect(c * 256 + offset, r * rowH, 256, rowH);

        ctx.fillStyle = 'rgba(92, 58, 28, 0.06)';
        ctx.fillRect(c * 256 + offset + 18, r * rowH + rowH * 0.3, 210, 4);
        ctx.fillRect(c * 256 + offset + 42, r * rowH + rowH * 0.7, 165, 3);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a simple crisp white ceramic tile texture with subtle cool-gray grout lines.
 */
export function createWhiteTileTexture(
  tilesX = 6,
  tilesY = 6,
  repeatX = 3,
  repeatY = 3
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Subtle light cool-gray grout background
    ctx.fillStyle = '#cfd6de';
    ctx.fillRect(0, 0, 512, 512);

    const tileW = 512 / tilesX;
    const tileH = 512 / tilesY;
    const grout = 5;

    for (let y = 0; y < tilesY; y++) {
      for (let x = 0; x < tilesX; x++) {
        // Very subtle ceramic variation so it stays purely white while catching light cleanly
        const shade = 247 + ((x + y) % 2) * 5;
        ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${Math.min(255, shade + 3)})`;
        ctx.fillRect(
          x * tileW + grout / 2,
          y * tileH + grout / 2,
          tileW - grout,
          tileH - grout
        );
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a light warm stone-tile texture for the kitchen floor.
 */
export function createKitchenTileTexture(repeatX = 4, repeatY = 3): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#c8c0b4';
    ctx.fillRect(0, 0, 512, 512);

    const n = 4;
    const size = 512 / n;
    const shades = ['#eae4da', '#e3dcd0', '#ede8de', '#dfd8cc'];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        ctx.fillStyle = shades[(x + y * 2) % shades.length];
        ctx.fillRect(x * size + 4, y * size + 4, size - 8, size - 8);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a basic geometric patterned living room area rug texture.
 */
export function createPatternedRugTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Warm cream woven base
    ctx.fillStyle = '#ece3d3';
    ctx.fillRect(0, 0, 512, 384);

    // Simple outer border frame
    ctx.strokeStyle = '#5c6773';
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, 472, 344);

    ctx.strokeStyle = '#c98a5b';
    ctx.lineWidth = 6;
    ctx.strokeRect(38, 38, 436, 308);

    // Basic repeating geometric diamond lattice
    ctx.strokeStyle = '#47525e';
    ctx.lineWidth = 8;
    const stepX = 104;
    const stepY = 96;
    for (let y = 48; y < 350; y += stepY) {
      for (let x = 52; x < 480; x += stepX) {
        ctx.beginPath();
        ctx.moveTo(x + stepX / 2, y);
        ctx.lineTo(x + stepX - 10, y + stepY / 2);
        ctx.lineTo(x + stepX / 2, y + stepY);
        ctx.lineTo(x + 10, y + stepY / 2);
        ctx.closePath();
        ctx.stroke();

        // Warm terracotta diamond center dot
        ctx.fillStyle = '#c98a5b';
        ctx.beginPath();
        ctx.arc(x + stepX / 2, y + stepY / 2, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a stylized glowing TV or gaming monitor screen texture.
 */
export function createScreenTexture(
  variant: 'ps5-tv' | 'bedroom-tv' | 'game-main' | 'game-side'
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    if (variant === 'ps5-tv') {
      const grad = ctx.createLinearGradient(0, 0, 512, 288);
      grad.addColorStop(0, '#0d1b4c');
      grad.addColorStop(0.55, '#1d4ed8');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 288);

      // Sleek PS5-style glowing wave & game tiles
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.ellipse(390, 80, 210, 90, -0.25, 0, Math.PI * 2);
      ctx.fill();

      const tiles = ['#ff6b6b', '#f59e0b', '#10b981', '#8b5cf6'];
      tiles.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(46 + i * 94, 54, 78, 78);
        ctx.strokeStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.35)';
        ctx.lineWidth = i === 0 ? 5 : 2;
        ctx.strokeRect(46 + i * 94, 54, 78, 78);
      });

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px system-ui, sans-serif';
      ctx.fillText('PLAYSTATION 5', 46, 200);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '18px system-ui, sans-serif';
      ctx.fillText('Press X to Start', 46, 232);
    } else if (variant === 'bedroom-tv') {
      const grad = ctx.createLinearGradient(0, 0, 512, 288);
      grad.addColorStop(0, '#2b184a');
      grad.addColorStop(0.6, '#6d28d9');
      grad.addColorStop(1, '#ec4899');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 288);

      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(38 + i * 112, 165, 96, 86);
      }
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px system-ui, sans-serif';
      ctx.fillText('STREAMING', 38, 108);
    } else if (variant === 'game-main') {
      const grad = ctx.createLinearGradient(0, 0, 512, 288);
      grad.addColorStop(0, '#10182b');
      grad.addColorStop(0.6, '#1f3b73');
      grad.addColorStop(1, '#4c1d95');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 288);

      // Stylized low-poly horizon & crosshair HUD
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(0, 172, 512, 116);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(28, 22, 148, 16);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(28, 46, 110, 12);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(256, 144, 16, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Secondary chat / telemetry monitor
      ctx.fillStyle = '#181825';
      ctx.fillRect(0, 0, 512, 288);
      ctx.fillStyle = '#252538';
      ctx.fillRect(0, 0, 110, 288);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#a78bfa' : '#38bdf8';
        ctx.fillRect(136, 36 + i * 38, 260 + (i % 3) * 40, 18);
      }
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(18, 28, 72, 18);
      ctx.fillStyle = '#6c6f85';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(18, 66 + i * 28, 64, 12);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
