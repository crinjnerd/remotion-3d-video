import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/**
 * Generates warm cream-and-sand checkerboard tile for the fast-food dining room.
 */
export function createDiningTileTexture(repeatX = 6, repeatY = 4): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const n = 4;
    const sz = 512 / n;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f3ece0' : '#e4d8c4';
        ctx.fillRect(x * sz, y * sz, sz, sz);
        ctx.strokeStyle = 'rgba(110, 92, 72, 0.18)';
        ctx.lineWidth = 4;
        ctx.strokeRect(x * sz + 2, y * sz + 2, sz - 4, sz - 4);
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
 * Generates classic terracotta-red slip-resistant quarry tile for the kitchen floor.
 */
export function createKitchenQuarryTileTexture(repeatX = 7, repeatY = 4): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#474340';
    ctx.fillRect(0, 0, 512, 512);
    const n = 4;
    const sz = 512 / n;
    const shades = ['#9e4e3e', '#924536', '#a85645', '#8c4132'];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        ctx.fillStyle = shades[(x * 3 + y) % shades.length];
        ctx.fillRect(x * sz + 4, y * sz + 4, sz - 8, sz - 8);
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
 * Generates a vibrant backlit fast-food digital menu board panel.
 */
export function createMenuBoardTexture(variant: 'burgers' | 'combos' | 'sides'): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#1b191c';
    ctx.fillRect(0, 0, 512, 288);

    // Top red & gold brand header bar
    ctx.fillStyle = '#c82026';
    ctx.fillRect(0, 0, 512, 58);
    ctx.fillStyle = '#f5be2c';
    ctx.fillRect(0, 54, 512, 8);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const title =
      variant === 'burgers'
        ? 'FLAME BURGERS'
        : variant === 'combos'
          ? 'VALUE COMBOS'
          : 'FRIES & DRINKS';
    ctx.fillText(title, 256, 40);

    // Stylized food cards
    const cards =
      variant === 'burgers'
        ? [
            { label: 'DOUBLE', price: '$6.99', col: '#e08b3e' },
            { label: 'BACON', price: '$7.49', col: '#b83f2e' },
            { label: 'CLASSIC', price: '$4.99', col: '#d9a441' },
          ]
        : variant === 'combos'
          ? [
              { label: '#1 MEAL', price: '$9.99', col: '#d9362b' },
              { label: '#2 MEAL', price: '$10.99', col: '#e09a2b' },
              { label: '#3 MEAL', price: '$8.99', col: '#4a9e5c' },
            ]
          : [
              { label: 'FRIES', price: '$2.99', col: '#f2bd30' },
              { label: 'SODA', price: '$1.99', col: '#3b82f6' },
              { label: 'SHAKE', price: '$3.49', col: '#ec4899' },
            ];

    cards.forEach((c, idx) => {
      const cx = 24 + idx * 160;
      ctx.fillStyle = '#2a262c';
      ctx.fillRect(cx, 84, 144, 178);
      ctx.fillStyle = c.col;
      ctx.beginPath();
      ctx.arc(cx + 72, 146, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5be2c';
      ctx.font = 'bold 20px system-ui, sans-serif';
      ctx.fillText(c.label, cx + 72, 218);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.fillText(c.price, cx + 72, 248);
    });
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a bright touchscreen UI for the self-order kiosks.
 */
export function createKioskScreenTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 420);

    // Header banner
    ctx.fillStyle = '#c82026';
    ctx.fillRect(0, 0, 256, 82);
    ctx.fillStyle = '#f5be2c';
    ctx.fillRect(0, 76, 256, 10);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ORDER', 128, 36);
    ctx.fillText('HERE', 128, 66);

    // Featured burger graphic
    ctx.fillStyle = '#f9ebd2';
    ctx.fillRect(24, 108, 208, 176);
    // Top bun
    ctx.fillStyle = '#d99341';
    ctx.beginPath();
    ctx.arc(128, 186, 56, Math.PI, 0);
    ctx.fill();
    // Lettuce & cheese & patty
    ctx.fillStyle = '#4ca64c';
    ctx.fillRect(68, 186, 120, 14);
    ctx.fillStyle = '#f5be2c';
    ctx.fillRect(70, 200, 116, 10);
    ctx.fillStyle = '#5a321d';
    ctx.fillRect(72, 210, 112, 22);
    // Bottom bun
    ctx.fillStyle = '#d99341';
    ctx.fillRect(74, 232, 108, 22);

    // Tap to Start CTA button
    ctx.fillStyle = '#c82026';
    ctx.fillRect(32, 312, 192, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('TAP TO START', 128, 353);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates crisp metallic signage labels for the walk-in cooler & freezer doors.
 */
export function createWalkInLabelTexture(text: string, accentHex: string): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, 492, 108);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 66);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
