import React, { useMemo } from 'react';
import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  PlaneGeometry,
  SRGBColorSpace,
} from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface VapePropProps {
  /** World position of the vape base center */
  position?: [number, number, number];
  /** Rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier */
  scale?: number;
  /** Main chassis color */
  bodyColor?: string;
  /** Metallic trim / mouthpiece accent color */
  accentColor?: string;
  /** Battery level from 0 to 100 */
  batteryPercent?: number;
  /** Whether the device is currently lighting up and generating vapor */
  isPuffing?: boolean;
  /** Manual override for glow & smoke intensity (0..1). Defaults to animated value when isPuffing=true */
  puffIntensity?: number;
  /** Emit rising stylized vapor clouds from the mouthpiece */
  showSmoke?: boolean;
}

const batteryScreenTexCache = new Map<string, CanvasTexture>();
let cachedSmokeSpriteTex: CanvasTexture | null = null;

function getBatteryScreenTexture(
  batteryPercent: number,
  active: boolean
): CanvasTexture {
  const clamped = Math.max(0, Math.min(100, Math.round(batteryPercent)));
  const key = `${clamped}|${active ? '1' : '0'}`;
  const existing = batteryScreenTexCache.get(key);
  if (existing) {
    return existing;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const color =
      clamped >= 50 ? '#22c55e' : clamped >= 20 ? '#facc15' : '#ef4444';
    const glowColor =
      clamped >= 50 ? '#4ade80' : clamped >= 20 ? '#fde047' : '#f87171';

    ctx.fillStyle = '#070a0f';
    ctx.fillRect(0, 0, 256, 384);

    ctx.strokeStyle = active ? glowColor : '#1f2937';
    ctx.lineWidth = active ? 8 : 4;
    ctx.strokeRect(10, 10, 236, 364);

    ctx.fillStyle = active ? color : '#1e293b';
    ctx.fillRect(42, 34, 172, 42);
    ctx.fillStyle = active ? '#05080c' : '#94a3b8';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(active ? 'FIRING' : 'READY', 128, 56);

    ctx.fillStyle = glowColor;
    ctx.font = 'bold 88px system-ui, sans-serif';
    ctx.fillText(`${clamped}%`, 128, 152);

    const bx = 54;
    const by = 222;
    const bw = 140;
    const bh = 66;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 6;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(bx + bw + 3, by + 18, 14, 30);

    const segments = 5;
    const segW = 20;
    const gap = 6;
    const filledCount = Math.ceil((clamped / 100) * segments);
    for (let i = 0; i < segments; i++) {
      ctx.fillStyle = i < filledCount ? color : '#1e293b';
      ctx.fillRect(bx + 8 + i * (segW + gap), by + 10, segW, bh - 20);
    }

    ctx.fillStyle = active ? '#38bdf8' : '#475569';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('18W  •  BOOST', 128, 336);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  batteryScreenTexCache.set(key, texture);
  return texture;
}

function getSmokeSpriteTexture(): CanvasTexture {
  if (cachedSmokeSpriteTex) {
    return cachedSmokeSpriteTex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(241, 245, 249, 0.92)');
    grad.addColorStop(0.35, 'rgba(226, 232, 240, 0.58)');
    grad.addColorStop(0.7, 'rgba(203, 213, 225, 0.18)');
    grad.addColorStop(1, 'rgba(203, 213, 225, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  cachedSmokeSpriteTex = tex;
  return tex;
}

const SMOKE_PUFFS = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  phaseOffset: i / 24,
  driftX: ((i % 5) - 2) * 0.18 + Math.sin(i * 1.9) * 0.11,
  driftZ: (((i * 3) % 5) - 2) * 0.12 + Math.cos(i * 1.4) * 0.08,
  baseScale: 0.5 + (i % 4) * 0.16,
}));

const VAPE_GEO = {
  body: new BoxGeometry(0.92, 1.9, 0.42),
  sideEdge: new CylinderGeometry(0.21, 0.21, 1.9, 14),
  baseCap: new BoxGeometry(0.94, 0.16, 0.44),
  usbPort: new BoxGeometry(0.22, 0.02, 0.08),
  ledStrip: new BoxGeometry(0.045, 1.52, 0.08),
  ledRing: new BoxGeometry(0.62, 0.06, 0.04),
  bezel: new BoxGeometry(0.66, 0.96, 0.03),
  screen: new PlaneGeometry(0.58, 0.87),
  button: new BoxGeometry(0.08, 0.28, 0.16),
  collar: new BoxGeometry(0.98, 0.1, 0.44),
  mouthpiece: new CylinderGeometry(0.16, 0.26, 0.42, 16),
  airway: new CircleGeometry(0.095, 14),
} as const;

const VapeSmokeEmitter: React.FC<{ activeGlow: number }> = ({ activeGlow }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const smokeTex = useMemo(() => getSmokeSpriteTexture(), []);

  if (activeGlow <= 0.08) {
    return null;
  }

  return (
    <group position={[0, 2.54, 0]}>
      {SMOKE_PUFFS.map((puff) => {
        const cycleSpeed = 0.38;
        const rawProgress = (frame / fps) * cycleSpeed + puff.phaseOffset;
        const life = rawProgress % 1;

        const y = life * 3.4;
        const spread = Math.pow(life, 1.15);
        const x =
          puff.driftX * spread * 2.2 +
          Math.sin(life * Math.PI * 2 + puff.id) * 0.14 * spread;
        const z =
          puff.driftZ * spread * 2.0 +
          Math.cos(life * Math.PI * 1.5 + puff.id) * 0.1 * spread;

        const fadeIn = Math.min(1, life * 6.5);
        const fadeOut = Math.pow(1 - life, 1.45);
        const opacity = fadeIn * fadeOut * 0.42 * activeGlow;
        const puffScale = puff.baseScale * (1 + life * 3.1);

        return (
          <sprite
            key={puff.id}
            position={[x, y, z]}
            scale={[puffScale, puffScale, 1]}
          >
            <spriteMaterial
              map={smokeTex}
              color="#f1f5f9"
              transparent
              opacity={opacity}
              depthWrite={false}
            />
          </sprite>
        );
      })}
    </group>
  );
};

interface VapeBodyProps {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  bodyColor: string;
  accentColor: string;
  clampedPct: number;
  activeGlow: number;
  showSmoke: boolean;
}

const VapeBody: React.FC<VapeBodyProps> = React.memo(
  ({
    position,
    rotation,
    scale,
    bodyColor,
    accentColor,
    clampedPct,
    activeGlow,
    showSmoke,
  }) => {
    const isActive = activeGlow > 0.25;
    const texture = useMemo(
      () => getBatteryScreenTexture(clampedPct, isActive),
      [clampedPct, isActive]
    );
    const ledColor =
      clampedPct < 20 ? '#ef4444' : clampedPct < 50 ? '#facc15' : accentColor;

    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh
          position={[0, 1.05, 0]}
          geometry={VAPE_GEO.body}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={bodyColor}
            metalness={0.55}
            roughness={0.32}
          />
        </mesh>

        {([-0.46, 0.46] as const).map((sx) => (
          <mesh
            key={sx}
            position={[sx, 1.05, 0]}
            geometry={VAPE_GEO.sideEdge}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={bodyColor}
              metalness={0.6}
              roughness={0.28}
            />
          </mesh>
        ))}

        <mesh position={[0, 0.08, 0]} geometry={VAPE_GEO.baseCap}>
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.0, 0]} geometry={VAPE_GEO.usbPort}>
          <meshStandardMaterial
            color="#475569"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>

        {([-0.655, 0.655] as const).map((lx) => (
          <mesh key={lx} position={[lx, 1.05, 0.02]} geometry={VAPE_GEO.ledStrip}>
            <meshStandardMaterial
              color={ledColor}
              emissive={ledColor}
              emissiveIntensity={0.3 + activeGlow * 2.2}
              roughness={0.2}
            />
          </mesh>
        ))}

        <mesh position={[0, 0.19, 0.215]} geometry={VAPE_GEO.ledRing}>
          <meshStandardMaterial
            color={ledColor}
            emissive={ledColor}
            emissiveIntensity={0.35 + activeGlow * 2.4}
            roughness={0.2}
          />
        </mesh>

        {activeGlow > 0.2 && (
          <pointLight
            position={[0, 1.1, 0.85]}
            color={ledColor}
            intensity={activeGlow * 2.2}
            distance={4.5}
          />
        )}

        <mesh position={[0, 1.12, 0.212]} geometry={VAPE_GEO.bezel}>
          <meshStandardMaterial
            color="#05080c"
            roughness={0.12}
            metalness={0.4}
          />
        </mesh>

        <mesh position={[0, 1.12, 0.23]} geometry={VAPE_GEO.screen}>
          <meshBasicMaterial map={texture} />
        </mesh>

        <mesh position={[0.68, 1.38, 0]} geometry={VAPE_GEO.button}>
          <meshStandardMaterial
            color={isActive ? ledColor : '#94a3b8'}
            emissive={isActive ? ledColor : '#000000'}
            emissiveIntensity={activeGlow * 1.4}
            metalness={0.65}
            roughness={0.28}
          />
        </mesh>

        <mesh position={[0, 2.04, 0]} geometry={VAPE_GEO.collar}>
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        <group position={[0, 2.28, 0]}>
          <mesh geometry={VAPE_GEO.mouthpiece}>
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.35}
              roughness={0.25}
            />
          </mesh>
          <mesh
            position={[0, 0.212, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            geometry={VAPE_GEO.airway}
          >
            <meshStandardMaterial
              color={isActive ? ledColor : '#05070a'}
              emissive={isActive ? ledColor : '#000000'}
              emissiveIntensity={activeGlow * 0.9}
            />
          </mesh>
        </group>

        {showSmoke && <VapeSmokeEmitter activeGlow={activeGlow} />}
      </group>
    );
  }
);

const AnimatedPuffVape: React.FC<
  Omit<VapeBodyProps, 'activeGlow'> & { isPuffing: boolean }
> = ({ isPuffing, ...rest }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeGlow = isPuffing
    ? 0.72 + Math.sin((frame / fps) * Math.PI * 5) * 0.28
    : 0.1;
  return <VapeBody {...rest} activeGlow={activeGlow} />;
};

/**
 * Stylized 3D vape / pod device. Avoids subscribing to useCurrentFrame()
 * entirely when puffIntensity is fixed and showSmoke is false.
 */
export const VapeProp: React.FC<VapePropProps> = React.memo<VapePropProps>(
  ({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    bodyColor = '#2c3647',
    accentColor = '#38bdf8',
    batteryPercent = 82,
    isPuffing = false,
    puffIntensity,
    showSmoke = true,
  }) => {
    const clampedPct = Math.max(0, Math.min(100, Math.round(batteryPercent)));

    if (puffIntensity !== undefined) {
      const fixedGlow = Math.max(0, Math.min(1, puffIntensity));
      return (
        <VapeBody
          position={position}
          rotation={rotation}
          scale={scale}
          bodyColor={bodyColor}
          accentColor={accentColor}
          clampedPct={clampedPct}
          activeGlow={fixedGlow}
          showSmoke={showSmoke}
        />
      );
    }

    return (
      <AnimatedPuffVape
        position={position}
        rotation={rotation}
        scale={scale}
        bodyColor={bodyColor}
        accentColor={accentColor}
        clampedPct={clampedPct}
        isPuffing={isPuffing}
        showSmoke={showSmoke}
      />
    );
  }
);
