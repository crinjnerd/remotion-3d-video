import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/**
 * Generates Walmart-style light-gray speckled polished concrete flooring
 * with subtle expansion joints.
 */
export function createPolishedConcreteTexture(
  repeatX = 10,
  repeatY = 8,
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#d8dce0';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle tonal patches for polished concrete look
    const patches = [
      { x: 40, y: 60, r: 120, a: 0.05 },
      { x: 310, y: 180, r: 140, a: 0.04 },
      { x: 180, y: 390, r: 130, a: 0.05 },
      { x: 440, y: 420, r: 110, a: 0.04 },
    ];
    for (const p of patches) {
      const grad = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(110, 120, 132, ${p.a})`);
      grad.addColorStop(1, 'rgba(110, 120, 132, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
    }

    // Fine aggregate speckles (deterministic)
    for (let i = 0; i < 900; i++) {
      const x = (i * 197 + 31) % 512;
      const y = (i * 353 + 73) % 512;
      const sz = (i % 3) + 1;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(95, 102, 112, 0.14)' : 'rgba(255, 255, 255, 0.25)';
      ctx.fillRect(x, y, sz, sz);
    }

    // Grid expansion joints
    ctx.strokeStyle = 'rgba(120, 128, 138, 0.28)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, 509, 509);
    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(256, 512);
    ctx.moveTo(0, 256);
    ctx.lineTo(512, 256);
    ctx.stroke();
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
 * Generates a bold overhead department banner sign.
 */
export function createDepartmentSignTexture(
  title: string,
  bgHex = '#0071ce',
  accentHex = '#ffc220',
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 160);

    // Bottom yellow accent stripe
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 140, 512, 20);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 68px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 256, 76);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a hanging blue-and-yellow aisle blade sign (e.g., A1 CEREAL & BREAKFAST).
 */
export function createAisleMarkerTexture(
  code: string,
  line1: string,
  line2: string,
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0071ce';
    ctx.fillRect(0, 0, 384, 256);

    // Yellow top header bar
    ctx.fillStyle = '#ffc220';
    ctx.fillRect(0, 0, 384, 96);

    ctx.fillStyle = '#004c91';
    ctx.font = 'bold 66px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 192, 50);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText(line1, 192, 148);
    ctx.fillStyle = '#dbeafe';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText(line2, 192, 198);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a clean storefront or wayfinding fascia sign texture.
 */
export function createStoreFacadeSignTexture(
  text: string,
  bgHex = '#0071ce',
  textHex = '#ffffff',
  subtext?: string,
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    if (bgHex === 'transparent') {
      ctx.clearRect(0, 0, 1024, 256);
    } else {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 1024, 256);
    }

    ctx.fillStyle = textHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (subtext) {
      ctx.font = 'bold 148px system-ui, sans-serif';
      ctx.fillText(text, 512, 102, 970);
      ctx.fillStyle = '#ffc220';
      ctx.font = 'bold 48px system-ui, sans-serif';
      ctx.fillText(subtext, 512, 198, 960);
    } else {
      ctx.font = 'bold 196px system-ui, sans-serif';
      ctx.fillText(text, 512, 134, 976);
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a glowing self-checkout touchscreen graphic.
 */
export function createCheckoutScreenTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 192);
    ctx.fillStyle = '#0071ce';
    ctx.fillRect(0, 0, 256, 40);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SELF CHECKOUT', 128, 27);

    // Item list rows
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(16, 56, 140, 16);
    ctx.fillRect(16, 82, 120, 16);
    ctx.fillRect(16, 108, 132, 16);

    // Pay button
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(168, 56, 72, 112);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('PAY', 204, 118);

    // Yellow accent footer
    ctx.fillStyle = '#ffc220';
    ctx.fillRect(16, 144, 140, 24);
    ctx.fillStyle = '#004c91';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.fillText('SCAN ITEM', 86, 161);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates striped asphalt parking lot texture with subtle grain.
 */
export function createAsphaltTexture(repeatX = 12, repeatY = 12): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#3c4047';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1400; i++) {
      const x = (i * 173 + 17) % 512;
      const y = (i * 283 + 41) % 512;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(15,18,22,0.18)';
      ctx.fillRect(x, y, 2, 2);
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
