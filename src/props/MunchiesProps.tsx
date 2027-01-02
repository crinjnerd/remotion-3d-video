import React, { useMemo } from 'react';
import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  PlaneGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
} from 'three';
import { ShoppingCart } from '../sets/supermarket/SupermarketFixtures';

const snackTexCache = new Map<string, CanvasTexture>();

const SNACK_GEO = {
  chipBody: new SphereGeometry(0.18, 16, 14),
  chipCrimp: new BoxGeometry(0.25, 0.036, 0.032),
  chipFrontLabel: new PlaneGeometry(0.21, 0.25),
  chipInterior: new CylinderGeometry(0.11, 0.12, 0.045, 12),
  singleChip: new SphereGeometry(0.046, 8, 6),
  cerealBox: new BoxGeometry(0.28, 0.4, 0.1),
  cerealFace: new PlaneGeometry(0.265, 0.385),
  donutBoxBase: new BoxGeometry(0.42, 0.1, 0.36),
  donutBoxLid: new BoxGeometry(0.425, 0.025, 0.365),
  donutBoxLabel: new PlaneGeometry(0.36, 0.16),
  donutTorus: new TorusGeometry(0.062, 0.026, 8, 16),
  sprinkle: new BoxGeometry(0.018, 0.008, 0.008),
  iceCreamTub: new CylinderGeometry(0.145, 0.12, 0.22, 18),
  iceCreamRim: new CylinderGeometry(0.154, 0.154, 0.036, 18),
  iceCreamLabel: new CylinderGeometry(0.138, 0.126, 0.13, 18, 1, true),
  sodaBody: new CylinderGeometry(0.078, 0.082, 0.28, 16),
  sodaShoulder: new SphereGeometry(0.078, 14, 10),
  sodaNeck: new CylinderGeometry(0.026, 0.032, 0.06, 10),
  sodaCap: new CylinderGeometry(0.03, 0.03, 0.03, 10),
  sodaLabel: new CylinderGeometry(0.081, 0.083, 0.11, 16, 1, true),
} as const;

function getChipBagTexture(variant: 'crunchos' | 'cheesy' | 'flamin'): CanvasTexture {
  const key = `chip|${variant}`;
  const existing = snackTexCache.get(key);
  if (existing) return existing;

  const palette =
    variant === 'crunchos'
      ? { bg: '#dc2626', accent: '#facc15', title: 'CRUNCHOS', sub: 'NACHO CHEESE' }
      : variant === 'cheesy'
        ? { bg: '#f97316', accent: '#fde047', title: 'CHEESY', sub: 'MEGA PUFFS' }
        : { bg: '#7f1d1d', accent: '#fb923c', title: "FLAMIN'", sub: 'HOTZ' };

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, 256, 320);

    // Sunburst circle behind snack logo
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.arc(128, 145, 92, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 10;
    ctx.font = '900 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(palette.title, 128, 132);
    ctx.fillText(palette.title, 128, 132);

    ctx.fillStyle = '#111827';
    ctx.fillRect(28, 212, 200, 44);
    ctx.fillStyle = palette.accent;
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(palette.sub, 128, 234);

    // Little stylized chip triangles at bottom
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(76, 294);
    ctx.lineTo(106, 266);
    ctx.lineTo(124, 298);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(140, 296);
    ctx.lineTo(162, 264);
    ctx.lineTo(186, 294);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  snackTexCache.set(key, tex);
  return tex;
}

function getCerealTexture(variant: 'loops' | 'frosted'): CanvasTexture {
  const key = `cereal|${variant}`;
  const existing = snackTexCache.get(key);
  if (existing) return existing;

  const isLoops = variant === 'loops';
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = isLoops ? '#ef4444' : '#0284c7';
    ctx.fillRect(0, 0, 256, 384);

    ctx.fillStyle = '#fde047';
    ctx.fillRect(14, 16, 228, 120);

    ctx.fillStyle = isLoops ? '#b91c1c' : '#0c4a6e';
    ctx.font = '900 40px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isLoops ? 'SUGAR' : 'FROSTED', 128, 56);
    ctx.fillText(isLoops ? 'LOOPS' : 'FLAKES', 128, 102);

    // Cereal bowl graphic
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(128, 265, 84, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(128, 262, 82, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    const ringColors = isLoops
      ? ['#f43f5e', '#facc15', '#22c55e', '#a855f7', '#fb923c']
      : ['#fde68a', '#f8fafc', '#fbbf24'];
    for (let i = 0; i < 12; i++) {
      const rx = 74 + (i % 4) * 34;
      const ry = 250 + Math.floor(i / 4) * 14;
      ctx.fillStyle = ringColors[i % ringColors.length];
      ctx.beginPath();
      ctx.arc(rx, ry, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  snackTexCache.set(key, tex);
  return tex;
}

function getDonutLabelTexture(): CanvasTexture {
  const key = 'donut-box';
  const existing = snackTexCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f9a8d4';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#be185d';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 240, 112);
    ctx.fillStyle = '#831843';
    ctx.font = '900 44px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DONUTS', 128, 64);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  snackTexCache.set(key, tex);
  return tex;
}

function getIceCreamTexture(): CanvasTexture {
  const key = 'ice-cream';
  const existing = snackTexCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, 512, 192);
    ctx.fillStyle = '#5c3317';
    ctx.fillRect(0, 0, 512, 54);
    ctx.fillRect(0, 148, 512, 44);
    ctx.fillStyle = '#451a03';
    ctx.font = '900 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CHOCO SWIRL • XL', 256, 102);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  snackTexCache.set(key, tex);
  return tex;
}

export interface ChipBagPropProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  variant?: 'crunchos' | 'cheesy' | 'flamin';
  open?: boolean;
}

export const ChipBagProp: React.FC<ChipBagPropProps> = React.memo(
  ({
    position = [0, 0, 0] as [number, number, number],
    rotation = [0, 0, 0] as [number, number, number],
    scale = 1,
    variant = 'crunchos',
    open = false,
  }) => {
    const tex = useMemo(() => getChipBagTexture(variant), [variant]);
    const foilColor =
      variant === 'crunchos'
        ? '#dc2626'
        : variant === 'cheesy'
          ? '#f97316'
          : '#7f1d1d';

    return (
      <group position={position} rotation={rotation} scale={scale}>
        {/* Puffed metallic vinyl pillow body */}
        <mesh
          scale={[0.92, 1.12, 0.42]}
          geometry={SNACK_GEO.chipBody}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={foilColor} roughness={0.32} metalness={0.35} />
        </mesh>
        {/* Front bold crisp snack label */}
        <mesh position={[0, 0.0, 0.084]} geometry={SNACK_GEO.chipFrontLabel}>
          <meshStandardMaterial map={tex} roughness={0.34} metalness={0.18} />
        </mesh>
        {/* Bottom crimped seal */}
        <mesh position={[0, -0.192, 0]} geometry={SNACK_GEO.chipCrimp}>
          <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.7} />
        </mesh>
        {/* Top seal or open chip interior */}
        {open ? (
          <group position={[0, 0.165, 0]}>
            <mesh geometry={SNACK_GEO.chipInterior}>
              <meshStandardMaterial color="#1f140d" roughness={0.9} />
            </mesh>
            {([-0.04, 0.03, 0.0] as const).map((cx, i) => (
              <mesh
                key={i}
                position={[cx, 0.035 + i * 0.012, i === 2 ? 0.04 : -0.02]}
                scale={[1.1, 0.4, 0.9]}
                rotation={[0.4 * i, i * 0.7, 0.3]}
                geometry={SNACK_GEO.singleChip}
              >
                <meshStandardMaterial color="#fbbf24" roughness={0.65} />
              </mesh>
            ))}
          </group>
        ) : (
          <mesh position={[0, 0.192, 0]} geometry={SNACK_GEO.chipCrimp}>
            <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.7} />
          </mesh>
        )}
      </group>
    );
  }
);

export interface CerealBoxPropProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  variant?: 'loops' | 'frosted';
}

export const CerealBoxProp: React.FC<CerealBoxPropProps> = React.memo(
  ({
    position = [0, 0, 0] as [number, number, number],
    rotation = [0, 0, 0] as [number, number, number],
    scale = 1,
    variant = 'loops',
  }) => {
    const tex = useMemo(() => getCerealTexture(variant), [variant]);
    const boxColor = variant === 'loops' ? '#dc2626' : '#0284c7';
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={SNACK_GEO.cerealBox} castShadow receiveShadow>
          <meshStandardMaterial color={boxColor} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0, 0.052]} geometry={SNACK_GEO.cerealFace}>
          <meshStandardMaterial map={tex} roughness={0.48} />
        </mesh>
        <mesh
          position={[0, 0, -0.052]}
          rotation={[0, Math.PI, 0]}
          geometry={SNACK_GEO.cerealFace}
        >
          <meshStandardMaterial map={tex} roughness={0.48} />
        </mesh>
      </group>
    );
  }
);

export const DonutBoxProp: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = React.memo(({ position = [0, 0, 0] as [number, number, number], rotation = [0, 0, 0] as [number, number, number], scale = 1 }) => {
  const tex = useMemo(() => getDonutLabelTexture(), []);
  const frostingColors = ['#ec4899', '#78350f', '#fde047', '#f8fafc'];
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.05, 0]} geometry={SNACK_GEO.donutBoxBase} castShadow>
        <meshStandardMaterial color="#f9a8d4" roughness={0.62} />
      </mesh>
      {/* 4 frosted donuts peeking inside */}
      {[
        [-0.095, -0.075],
        [0.095, -0.075],
        [-0.095, 0.075],
        [0.095, 0.075],
      ].map(([dx, dz], idx) => (
        <group key={idx} position={[dx, 0.11, dz]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={SNACK_GEO.donutTorus}>
            <meshStandardMaterial color={frostingColors[idx]} roughness={0.38} />
          </mesh>
          <mesh position={[0.04, 0.03, 0.024]} geometry={SNACK_GEO.sprinkle}>
            <meshStandardMaterial color="#38bdf8" />
          </mesh>
        </group>
      ))}
      {/* Cracked-open pink lid */}
      <group position={[0, 0.11, -0.18]} rotation={[-0.38, 0, 0]}>
        <mesh position={[0, 0, 0.18]} geometry={SNACK_GEO.donutBoxLid} castShadow>
          <meshStandardMaterial color="#f472b6" roughness={0.58} />
        </mesh>
        <mesh
          position={[0, 0.015, 0.18]}
          rotation={[-Math.PI / 2, 0, 0]}
          geometry={SNACK_GEO.donutBoxLabel}
        >
          <meshStandardMaterial map={tex} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
});

export const IceCreamTubProp: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = React.memo(({ position = [0, 0, 0] as [number, number, number], rotation = [0, 0, 0] as [number, number, number], scale = 1 }) => {
  const tex = useMemo(() => getIceCreamTexture(), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.11, 0]} geometry={SNACK_GEO.iceCreamTub} castShadow>
        <meshStandardMaterial color="#fef3c7" roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.11, 0]} geometry={SNACK_GEO.iceCreamLabel}>
        <meshStandardMaterial map={tex} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.22, 0]} geometry={SNACK_GEO.iceCreamRim} castShadow>
        <meshStandardMaterial color="#5c3317" roughness={0.35} />
      </mesh>
    </group>
  );
});

export const SodaBottleProp: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
}> = React.memo(
  ({
    position = [0, 0, 0] as [number, number, number],
    rotation = [0, 0, 0] as [number, number, number],
    scale = 1,
    color = '#22c55e',
  }) => (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.14, 0]} geometry={SNACK_GEO.sodaBody} castShadow>
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.08} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.28, 0]} geometry={SNACK_GEO.sodaShoulder}>
        <meshStandardMaterial color={color} roughness={0.2} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.14, 0]} geometry={SNACK_GEO.sodaLabel}>
        <meshStandardMaterial color="#facc15" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.36, 0]} geometry={SNACK_GEO.sodaNeck}>
        <meshStandardMaterial color={color} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.4, 0]} geometry={SNACK_GEO.sodaCap}>
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>
    </group>
  )
);

export interface MunchiesCartProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  fillLevel: 0 | 1 | 2 | 3;
}

/**
 * Shopping cart progressively overflowing with munchies from empty (0) to
 * a comically towering snack mountain (3).
 */
export const MunchiesCart: React.FC<MunchiesCartProps> = React.memo(
  ({ position, rotation = [0, 0, 0] as [number, number, number], fillLevel }) => (
    <group position={position} rotation={rotation}>
      <ShoppingCart position={[0, 0, 0]} rotation={[0, 0, 0]} />

      {/* Level 1: Basket base filled (~7 snacks resting cleanly above blue slab at y=0.8025) */}
      {fillLevel >= 1 && (
        <group>
          <CerealBoxProp position={[-0.12, 1.0, -0.18]} rotation={[0.1, 0.25, 0.08]} variant="loops" scale={0.95} />
          <CerealBoxProp position={[0.14, 1.02, -0.14]} rotation={[-0.08, -0.35, -0.12]} variant="frosted" scale={0.95} />
          <ChipBagProp position={[-0.14, 0.98, 0.12]} rotation={[0.22, 0.4, 0.15]} variant="crunchos" scale={0.95} />
          <ChipBagProp position={[0.12, 0.96, 0.16]} rotation={[-0.18, -0.2, -0.2]} variant="cheesy" scale={0.95} />
          <IceCreamTubProp position={[0.02, 0.81, 0.0]} scale={0.95} />
          <ChipBagProp position={[0.0, 1.12, -0.02]} rotation={[0.3, 0.15, -0.1]} variant="flamin" scale={0.9} />
          <SodaBottleProp position={[-0.18, 0.81, 0.02]} color="#22c55e" scale={0.95} />
        </group>
      )}

      {/* Level 2: Mounded above the blue rim (~14 snacks) */}
      {fillLevel >= 2 && (
        <group>
          <DonutBoxProp position={[0.0, 1.02, -0.04]} rotation={[0.08, 0.18, -0.06]} scale={0.95} />
          <ChipBagProp position={[-0.18, 1.16, 0.1]} rotation={[0.25, 0.65, 0.22]} variant="crunchos" scale={0.95} />
          <ChipBagProp position={[0.18, 1.18, 0.06]} rotation={[-0.15, -0.5, -0.24]} variant="cheesy" scale={0.95} />
          <CerealBoxProp position={[-0.04, 1.2, -0.22]} rotation={[0.18, 0.1, 0.05]} variant="frosted" scale={0.92} />
          <SodaBottleProp position={[0.18, 0.94, -0.16]} rotation={[0.15, 0, -0.2]} color="#0ea5e9" scale={0.95} />
          <IceCreamTubProp position={[-0.08, 1.02, 0.18]} rotation={[0.12, 0, 0.14]} scale={0.88} />
          <ChipBagProp position={[0.05, 1.28, -0.04]} rotation={[0.15, 0.25, 0.2]} variant="flamin" scale={0.9} />
        </group>
      )}

      {/* Level 3: Comically towering leaning snack mountain (~22 snacks up to y ~ 2.05) */}
      {fillLevel >= 3 && (
        <group>
          <CerealBoxProp position={[0.08, 1.42, -0.08]} rotation={[0.2, -0.3, -0.18]} variant="loops" scale={0.96} />
          <ChipBagProp position={[-0.14, 1.44, 0.08]} rotation={[0.1, 0.35, 0.28]} variant="crunchos" scale={1.0} />
          <ChipBagProp position={[0.16, 1.56, 0.12]} rotation={[-0.2, -0.45, -0.26]} variant="cheesy" scale={0.98} />
          <DonutBoxProp position={[-0.02, 1.56, -0.12]} rotation={[0.14, -0.22, 0.16]} scale={0.92} />
          <IceCreamTubProp position={[0.04, 1.66, 0.04]} rotation={[-0.1, 0.4, 0.18]} scale={0.88} />
          <ChipBagProp position={[-0.08, 1.8, -0.02]} rotation={[0.25, 0.2, -0.22]} variant="flamin" scale={0.94} />
          <ChipBagProp position={[0.12, 1.88, -0.06]} rotation={[-0.12, -0.18, 0.26]} variant="crunchos" scale={0.9} />
          <SodaBottleProp position={[-0.18, 1.38, -0.14]} rotation={[-0.12, 0, 0.3]} color="#22c55e" scale={0.92} />
        </group>
      )}
    </group>
  )
);
