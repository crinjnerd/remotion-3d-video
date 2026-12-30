import React, { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';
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

/**
 * Generates a crisp OLED screen canvas texture displaying a percentage-based
 * battery indicator, segmented charge bar, and firing status.
 */
function drawBatteryScreen(
  ctx: CanvasRenderingContext2D,
  batteryPercent: number,
  active: boolean,
) {
  const clamped = Math.max(0, Math.min(100, Math.round(batteryPercent)));
  const color =
    clamped >= 50 ? '#22c55e' : clamped >= 20 ? '#facc15' : '#ef4444';
  const glowColor =
    clamped >= 50 ? '#4ade80' : clamped >= 20 ? '#fde047' : '#f87171';

  // Deep glossy OLED black background
  ctx.fillStyle = '#070a0f';
  ctx.fillRect(0, 0, 256, 384);

  // Subtle rounded inner border frame
  ctx.strokeStyle = active ? glowColor : '#1f2937';
  ctx.lineWidth = active ? 8 : 4;
  ctx.strokeRect(10, 10, 236, 364);

  // Top status pill
  ctx.fillStyle = active ? color : '#1e293b';
  ctx.fillRect(42, 34, 172, 42);
  ctx.fillStyle = active ? '#05080c' : '#94a3b8';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(active ? 'FIRING' : 'READY', 128, 56);

  // Large numeric percentage readout
  ctx.fillStyle = glowColor;
  ctx.font = 'bold 88px system-ui, sans-serif';
  ctx.fillText(`${clamped}%`, 128, 152);

  // Battery icon outline
  const bx = 54;
  const by = 222;
  const bw = 140;
  const bh = 66;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 6;
  ctx.strokeRect(bx, by, bw, bh);
  // Positive terminal nub
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(bx + bw + 3, by + 18, 14, 30);

  // 5 discrete charge segments inside battery
  const segments = 5;
  const segW = 20;
  const gap = 6;
  const filledCount = Math.ceil((clamped / 100) * segments);
  for (let i = 0; i < segments; i++) {
    ctx.fillStyle = i < filledCount ? color : '#1e293b';
    ctx.fillRect(bx + 8 + i * (segW + gap), by + 10, segW, bh - 20);
  }

  // Bottom decorative watt/airflow indicator
  ctx.fillStyle = active ? '#38bdf8' : '#475569';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText('18W  •  BOOST', 128, 336);
}

/**
 * Generates a soft radial-gradient cloud texture so vapor puffs look wispy
 * with zero hard polygon edges.
 */
function createSmokeSpriteTexture(): CanvasTexture {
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
  return tex;
}

/**
 * Deterministic vapor puff specs for smooth, repeatable Remotion animation.
 */
const SMOKE_PUFFS = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  phaseOffset: i / 24,
  driftX: ((i % 5) - 2) * 0.18 + Math.sin(i * 1.9) * 0.11,
  driftZ: (((i * 3) % 5) - 2) * 0.12 + Math.cos(i * 1.4) * 0.08,
  baseScale: 0.5 + (i % 4) * 0.16,
}));

/**
 * Stylized 3D vape / pod device with:
 * - Sleek rounded metallic chassis & ergonomic tapered mouthpiece
 * - Lighting LED strip & ambient glow when active
 * - OLED screen with live percentage-based battery indicator
 * - Deterministic frame-driven rising vapor/smoke cloud emitter
 */
export const VapeProp: React.FC<VapePropProps> = ({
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
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clampedPct = Math.max(0, Math.min(100, Math.round(batteryPercent)));
  const activeGlow =
    puffIntensity !== undefined
      ? Math.max(0, Math.min(1, puffIntensity))
      : isPuffing
        ? 0.72 + Math.sin((frame / fps) * Math.PI * 5) * 0.28
        : 0.1;

  // Dynamic OLED CanvasTexture updated cleanly when pct or active state changes
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return { canvas: c, texture: t };
  }, []);

  const smokeTex = useMemo(() => createSmokeSpriteTexture(), []);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawBatteryScreen(ctx, clampedPct, activeGlow > 0.25);
      texture.needsUpdate = true;
    }
  }, [canvas, texture, clampedPct, activeGlow]);

  useEffect(() => {
    return () => {
      texture.dispose();
      smokeTex.dispose();
    };
  }, [texture, smokeTex]);

  // LED color reacts to battery level when low, or accent color otherwise
  const ledColor =
    clampedPct < 20 ? '#ef4444' : clampedPct < 50 ? '#facc15' : accentColor;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main rounded body shell */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 1.9, 0.42]} />
        <meshStandardMaterial
          color={bodyColor}
          metalness={0.55}
          roughness={0.32}
        />
      </mesh>

      {/* Rounded side edge capsules for sleek ergonomic profile */}
      {[-0.46, 0.46].map((sx) => (
        <mesh key={sx} position={[sx, 1.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.21, 0.21, 1.9, 18]} />
          <meshStandardMaterial
            color={bodyColor}
            metalness={0.6}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* Bottom rounded base cap */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.94, 0.16, 0.44]} />
        <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Bottom USB-C charging port recess */}
      <mesh position={[0, 0.0, 0]}>
        <boxGeometry args={[0.22, 0.02, 0.08]} />
        <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Glowing LED edge accent strips on both sides */}
      {[-0.655, 0.655].map((lx) => (
        <mesh key={lx} position={[lx, 1.05, 0.02]}>
          <boxGeometry args={[0.045, 1.52, 0.08]} />
          <meshStandardMaterial
            color={ledColor}
            emissive={ledColor}
            emissiveIntensity={0.3 + activeGlow * 2.2}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Bottom LED glow ring */}
      <mesh position={[0, 0.19, 0.215]}>
        <boxGeometry args={[0.62, 0.06, 0.04]} />
        <meshStandardMaterial
          color={ledColor}
          emissive={ledColor}
          emissiveIntensity={0.35 + activeGlow * 2.4}
          roughness={0.2}
        />
      </mesh>

      {/* Ambient LED illumination emitted onto nearby surfaces when firing */}
      {activeGlow > 0.2 && (
        <pointLight
          position={[0, 1.1, 0.85]}
          color={ledColor}
          intensity={activeGlow * 2.2}
          distance={4.5}
        />
      )}

      {/* Front glossy OLED screen bezel */}
      <mesh position={[0, 1.12, 0.212]}>
        <boxGeometry args={[0.66, 0.96, 0.03]} />
        <meshStandardMaterial color="#05080c" roughness={0.12} metalness={0.4} />
      </mesh>

      {/* Live battery percentage screen face */}
      <mesh position={[0, 1.12, 0.23]}>
        <planeGeometry args={[0.58, 0.87]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      {/* Side tactile fire button */}
      <mesh position={[0.68, 1.38, 0]} castShadow>
        <boxGeometry args={[0.08, 0.28, 0.16]} />
        <meshStandardMaterial
          color={activeGlow > 0.25 ? ledColor : '#94a3b8'}
          emissive={activeGlow > 0.25 ? ledColor : '#000000'}
          emissiveIntensity={activeGlow * 1.4}
          metalness={0.65}
          roughness={0.28}
        />
      </mesh>

      {/* Top metallic collar deck */}
      <mesh position={[0, 2.04, 0]} castShadow>
        <boxGeometry args={[0.98, 0.1, 0.44]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Tapered ergonomic mouthpiece */}
      <group position={[0, 2.28, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.16, 0.26, 0.42, 20]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.35}
            roughness={0.25}
          />
        </mesh>
        {/* Inner airway opening */}
        <mesh position={[0, 0.212, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.095, 16]} />
          <meshStandardMaterial
            color={activeGlow > 0.25 ? ledColor : '#05070a'}
            emissive={activeGlow > 0.25 ? ledColor : '#000000'}
            emissiveIntensity={activeGlow * 0.9}
          />
        </mesh>
      </group>

      {/* --- DETERMINISTIC RISING VAPOR / SMOKE EMITTER --- */}
      {showSmoke && activeGlow > 0.08 && (
        <group position={[0, 2.54, 0]}>
          {SMOKE_PUFFS.map((puff) => {
            // Smooth continuous vertical cycle based on Remotion frame
            const cycleSpeed = 0.38;
            const rawProgress = (frame / fps) * cycleSpeed + puff.phaseOffset;
            const life = rawProgress % 1; // 0 (mouthpiece) -> 1 (dissipated high)

            const y = life * 3.4;
            const spread = Math.pow(life, 1.15);
            const x =
              puff.driftX * spread * 2.2 +
              Math.sin(life * Math.PI * 2 + puff.id) * 0.14 * spread;
            const z =
              puff.driftZ * spread * 2.0 +
              Math.cos(life * Math.PI * 1.5 + puff.id) * 0.1 * spread;

            // Fade in near mouthpiece, billow big, softly fade out near top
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
      )}
    </group>
  );
};
