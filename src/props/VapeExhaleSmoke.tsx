import React, { useMemo } from 'react';
import { CanvasTexture, SphereGeometry, SRGBColorSpace } from 'three';
import type { MouthShape } from '../characters';

export type VapeHitPhase = 'idle' | 'raise' | 'inhale' | 'hold' | 'exhale' | 'recover';

export interface VapeHitState {
  phase: VapeHitPhase;
  /** Whether the hand/vape hit sequence is active */
  active: boolean;
  /** Local offset added to resting right hand position */
  rightHandOffset: [number, number, number];
  /** Local Euler rotation applied to right hand group */
  rightHandRotation: [number, number, number];
  /** Head tilt delta [pitchX, yawY, rollZ] added to character base tilt */
  headTiltDelta: [number, number, number];
  /** Extra squint added to base squint during inhale/hold */
  squintBoost: number;
  /** Mouth override during hit choreography (undefined = natural/speaking mouth) */
  mouthOverride?: MouthShape;
  /** LED glow & firing intensity 0..1 */
  puffIntensity: number;
  /** Cheek puff 0..1 during breath hold */
  cheekPuff: number;
  /** Torso inhale swell multiplier (1.0..1.055) */
  chestScale: number;
  /** Normalized exhale smoke progress 0..1 */
  exhaleProgress: number;
  /** Battery percentage drained during the hit */
  batteryDrain: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

const IDLE_VAPE_STATE: VapeHitState = {
  phase: 'idle',
  active: false,
  rightHandOffset: [0, 0, 0],
  rightHandRotation: [0, 0, 0],
  headTiltDelta: [0, 0, 0],
  squintBoost: 0,
  mouthOverride: undefined,
  puffIntensity: 0.08,
  cheekPuff: 0,
  chestScale: 1,
  exhaleProgress: 0,
  batteryDrain: 0,
};

/**
 * 5-phase characterful vape-hit choreography:
 * 0.00..0.18 raise   -> arc right hand & vape mouthpiece smoothly to lips
 * 0.18..0.44 inhale  -> glowing blinker, pursed 'pucker' mouth, squint, chest swell
 * 0.44..0.55 hold    -> lower vape to chest, puffed cheeks, head tilt back
 * 0.55..0.96 exhale  -> tilt head back, blow dense directional cloud from lips
 * 0.96..1.00 recover -> smoothly settle back to idle
 */
export function computeVapeHitState(
  frame: number,
  hitStart: number,
  hitDuration = 145
): VapeHitState {
  const raw = (frame - hitStart) / hitDuration;
  if (raw < 0 || raw >= 1) {
    return IDLE_VAPE_STATE;
  }

  // Target mouth-aligned right hand offset inside unscaled ChibiCharacter space
  // (resting right hand is [+0.68, 0.94, 0.12], lips are [0, 1.91, 0.80];
  // VapeProp sits at [-0.14, -0.22, 0.16] in rightHandChildren so the hand grips
  // the back-right edge cleanly while keeping the OLED screen unobstructed).
  const mouthOffsetX = -0.54;
  const mouthOffsetY = 0.64;
  const mouthOffsetZ = 0.58;

  // Resting lowered vape-hold pose (visible near chest/hip between hits)
  const restOffsetX = -0.06;
  const restOffsetY = 0.1;
  const restOffsetZ = 0.22;

  if (raw < 0.18) {
    const t = easeInOutCubic(raw / 0.18);
    const arcX = Math.sin(t * Math.PI) * 0.12;
    return {
      phase: 'raise',
      active: true,
      rightHandOffset: [
        mouthOffsetX * t + arcX,
        mouthOffsetY * t,
        mouthOffsetZ * t,
      ],
      rightHandRotation: [-0.14 * t, -0.14 * t, 0.1 * t],
      headTiltDelta: [0.06 * t, -0.03 * t, 0],
      squintBoost: 0.12 * t,
      mouthOverride: t > 0.55 ? 'pucker' : 'flat',
      puffIntensity: 0.08 + t * 0.14,
      cheekPuff: 0,
      chestScale: 1,
      exhaleProgress: 0,
      batteryDrain: 0,
    };
  }

  if (raw < 0.44) {
    const t = clamp01((raw - 0.18) / 0.26);
    const shiver = Math.sin(t * Math.PI * 10) * 0.012;
    const pulse = Math.sin(t * Math.PI * 7) * 0.08;
    const e = easeInOutCubic(t);
    return {
      phase: 'inhale',
      active: true,
      rightHandOffset: [mouthOffsetX, mouthOffsetY + shiver * 0.4, mouthOffsetZ],
      rightHandRotation: [-0.14, -0.14, 0.1],
      headTiltDelta: [0.06 - 0.16 * e + shiver, -0.03 * (1 - e), 0.03 * Math.sin(t * Math.PI)],
      squintBoost: 0.12 + 0.36 * easeOutCubic(t),
      mouthOverride: 'pucker',
      puffIntensity: clamp01(0.22 + 0.78 * easeOutCubic(t * 1.35) + pulse),
      cheekPuff: t > 0.65 ? (t - 0.65) * 0.8 : 0,
      chestScale: 1 + 0.055 * easeOutCubic(t),
      exhaleProgress: 0,
      batteryDrain: Math.round(t * 3),
    };
  }

  if (raw < 0.55) {
    const t = easeInOutCubic((raw - 0.44) / 0.11);
    return {
      phase: 'hold',
      active: true,
      rightHandOffset: [
        mouthOffsetX + (restOffsetX - mouthOffsetX) * t,
        mouthOffsetY + (restOffsetY - mouthOffsetY) * t,
        mouthOffsetZ + (restOffsetZ - mouthOffsetZ) * t,
      ],
      rightHandRotation: [
        -0.14 * (1 - t),
        -0.14 * (1 - t),
        0.1 * (1 - t),
      ],
      headTiltDelta: [-0.1 - 0.06 * t, 0, 0.03 * (1 - t)],
      squintBoost: 0.42 - 0.08 * t,
      mouthOverride: 'flat',
      puffIntensity: 1.0 - 0.88 * t,
      cheekPuff: 0.28 + 0.58 * easeOutCubic(t),
      chestScale: 1.055,
      exhaleProgress: 0,
      batteryDrain: 3,
    };
  }

  if (raw < 0.96) {
    const t = clamp01((raw - 0.55) / 0.41);
    const settle = easeInOutCubic(t);
    const mouthShape: MouthShape =
      t < 0.68 ? 'pucker' : t < 0.86 ? 'open-oval' : 'flat';
    return {
      phase: 'exhale',
      active: true,
      rightHandOffset: [
        restOffsetX * (1 - settle * 0.5),
        restOffsetY * (1 - settle * 0.5),
        restOffsetZ * (1 - settle * 0.5),
      ],
      rightHandRotation: [0, 0, 0],
      headTiltDelta: [-0.18 + 0.12 * settle, 0.12 * Math.sin(t * Math.PI), 0],
      squintBoost: 0.34 * (1 - settle * 0.6),
      mouthOverride: mouthShape,
      puffIntensity: 0.12 - 0.04 * settle,
      cheekPuff: 0.86 * (1 - easeOutCubic(t * 1.4)),
      chestScale: 1.055 - 0.055 * settle,
      exhaleProgress: t,
      batteryDrain: 3,
    };
  }

  // 0.96..1.00 recover
  const t = easeInOutCubic((raw - 0.96) / 0.04);
  return {
    phase: 'recover',
    active: true,
    rightHandOffset: [
      restOffsetX * 0.5 * (1 - t),
      restOffsetY * 0.5 * (1 - t),
      restOffsetZ * 0.5 * (1 - t),
    ],
    rightHandRotation: [0, 0, 0],
    headTiltDelta: [-0.06 * (1 - t), 0, 0],
    squintBoost: 0.14 * (1 - t),
    mouthOverride: undefined,
    puffIntensity: 0.08,
    cheekPuff: 0,
    chestScale: 1,
    exhaleProgress: 0,
    batteryDrain: 3,
  };
}

let cachedExhaleTex: CanvasTexture | null = null;
const PUFF_SPHERE_GEO = new SphereGeometry(1, 14, 12);

function getExhaleSmokeTexture(): CanvasTexture {
  if (cachedExhaleTex) {
    return cachedExhaleTex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Dense creamy radial mist sprite for soft wispy outer cloud edges
    const grad = ctx.createRadialGradient(96, 96, 4, 96, 96, 94);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.98)');
    grad.addColorStop(0.38, 'rgba(241, 245, 249, 0.85)');
    grad.addColorStop(0.72, 'rgba(203, 213, 225, 0.42)');
    grad.addColorStop(1.0, 'rgba(203, 213, 225, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 192, 192);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  cachedExhaleTex = tex;
  return tex;
}

function seeded(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export interface VapeExhaleSmokeProps {
  /** Normalized exhale progression 0..1 */
  exhaleProgress: number;
  /** Mouth emission origin in parent/mouth-anchor coordinates */
  origin?: [number, number, number];
  /** Plume travel direction vector (normalized internally) */
  direction?: [number, number, number];
  /** Overall scale multiplier (default: 1) */
  scale?: number;
  /** Deterministic turbulence seed */
  seed?: number;
  /** Smoke tint color (default: '#ffffff') */
  tint?: string;
}

const PUFF_COUNT = 36;
const MIST_COUNT = 12;

const PUFF_CONFIGS = Array.from({ length: PUFF_COUNT }, (_, i) => ({
  id: i,
  spawnDelay: (i / PUFF_COUNT) * 0.68,
  spreadAngle: (i / PUFF_COUNT) * Math.PI * 2 * 2.39996, // golden angle spiral
  radialSpread: 0.34 + (i % 5) * 0.14,
  baseGrow: 0.94 + (i % 4) * 0.14,
  speedMul: 0.86 + (i % 7) * 0.05,
  color: i % 3 === 0 ? '#e2e8f0' : '#ffffff',
}));

const MIST_CONFIGS = Array.from({ length: MIST_COUNT }, (_, i) => ({
  id: i,
  spawnDelay: (i / MIST_COUNT) * 0.64,
  spreadAngle: (i / MIST_COUNT) * Math.PI * 2 * 2.39996 + 0.9,
  radialSpread: 0.56 + (i % 4) * 0.18,
  baseGrow: 1.05 + (i % 3) * 0.18,
  speedMul: 0.9 + (i % 5) * 0.055,
}));

/**
 * Hybrid volumetric 3D cumulus vape exhale cloud (36 lit shaded spheres + 12 outer
 * soft mist sprites) anchored directly inside the character's mouth surface frame.
 */
export const VapeExhaleSmoke: React.FC<VapeExhaleSmokeProps> = React.memo(
  ({
    exhaleProgress,
    origin = [0, 0, 0.03] as [number, number, number],
    direction = [0, 0.15, 1.0] as [number, number, number],
    scale = 1,
    seed = 1,
    tint = '#f1f5f9',
  }) => {
    const tex = useMemo(() => getExhaleSmokeTexture(), []);

    if (exhaleProgress <= 0.005 || exhaleProgress >= 0.995) {
      return null;
    }

    const dLen = Math.hypot(direction[0], direction[1], direction[2]) || 1;
    const dx = direction[0] / dLen;
    const dy = direction[1] / dLen;
    const dz = direction[2] / dLen;

    // Build orthonormal basis around direction for conical curl dispersion
    const refX = Math.abs(dy) < 0.9 ? 0 : 1;
    const refY = Math.abs(dy) < 0.9 ? 1 : 0;
    const refZ = 0;
    let ux = dy * refZ - dz * refY;
    let uy = dz * refX - dx * refZ;
    let uz = dx * refY - dy * refX;
    const uLen = Math.hypot(ux, uy, uz) || 1;
    ux /= uLen;
    uy /= uLen;
    uz /= uLen;
    const vx = dy * uz - dz * uy;
    const vy = dz * ux - dx * uz;
    const vz = dx * uy - dy * ux;

    const lifeSpan = 0.56;

    return (
      <group position={origin} scale={[scale, scale, scale]}>
        {/* 36 lit volumetric 3D vapor cumulus spheres pouring straight out of lips */}
        {PUFF_CONFIGS.map((p) => {
          const age = (exhaleProgress - p.spawnDelay) / lifeSpan;
          if (age <= 0 || age >= 1) return null;

          const jetDist = Math.pow(age, 0.92) * 1.95 * p.speedMul;
          const buoyancy =
            Math.pow(Math.max(0, age - 0.18) / 0.82, 1.55) * 1.25;
          const cone =
            age < 0.22
              ? age * 0.22 * p.radialSpread
              : (0.048 + Math.pow((age - 0.22) / 0.78, 1.1) * 0.72) *
                p.radialSpread;
          const jitter = (seeded(p.id * 3.7 + seed * 11.3) - 0.5) * 0.35;
          const ang =
            p.spreadAngle + jitter + Math.sin(age * 4.2 + p.id) * 0.34;
          const cA = Math.cos(ang);
          const sA = Math.sin(ang);

          const px = dx * jetDist + (ux * cA + vx * sA) * cone;
          const py = dy * jetDist + buoyancy + (uy * cA + vy * sA) * cone;
          const pz = dz * jetDist + (uz * cA + vz * sA) * cone;

          const puffRadius =
            (age < 0.22
              ? 0.055 + (age / 0.22) * 0.085
              : 0.14 + Math.pow((age - 0.22) / 0.78, 0.82) * 0.3) *
            p.baseGrow;
          const fadeIn = Math.min(1, age * 45);
          const fadeOut = Math.pow(1 - age, 1.25);
          const opacity = fadeIn * fadeOut * 0.92;

          return (
            <mesh
              key={`puff-${p.id}`}
              geometry={PUFF_SPHERE_GEO}
              position={[px, py, pz]}
              scale={[puffRadius, puffRadius * 0.92, puffRadius]}
            >
              <meshStandardMaterial
                color={p.color}
                emissive="#f1f5f9"
                emissiveIntensity={0.14}
                roughness={0.92}
                metalness={0}
                transparent
                opacity={opacity}
                depthWrite={false}
              />
            </mesh>
          );
        })}

        {/* 12 soft outer mist sprites along the tail for wispy cloud edges */}
        {MIST_CONFIGS.map((m) => {
          const age = (exhaleProgress - m.spawnDelay) / lifeSpan;
          if (age <= 0.28 || age >= 1) return null;

          const jetDist = Math.pow(age, 0.92) * 1.95 * m.speedMul;
          const buoyancy =
            Math.pow(Math.max(0, age - 0.18) / 0.82, 1.55) * 1.25;
          const cone =
            (0.08 + Math.pow((age - 0.22) / 0.78, 1.1) * 0.86) *
            m.radialSpread;
          const jitter = (seeded(m.id * 5.3 + seed * 17.1) - 0.5) * 0.4;
          const ang =
            m.spreadAngle + jitter + Math.cos(age * 3.6 + m.id) * 0.32;
          const cA = Math.cos(ang);
          const sA = Math.sin(ang);

          const px = dx * jetDist + (ux * cA + vx * sA) * cone;
          const py = dy * jetDist + buoyancy + (uy * cA + vy * sA) * cone;
          const pz = dz * jetDist + (uz * cA + vz * sA) * cone;

          const spriteScale =
            (0.45 + Math.pow((age - 0.28) / 0.72, 0.85) * 0.95) * m.baseGrow;
          const tailIn = Math.min(1, (age - 0.28) * 5.5);
          const fadeOut = Math.pow(1 - age, 1.35);
          const opacity = tailIn * fadeOut * 0.52;

          return (
            <sprite
              key={`mist-${m.id}`}
              position={[px, py, pz]}
              scale={[spriteScale, spriteScale, 1]}
            >
              <spriteMaterial
                map={tex}
                color={tint}
                transparent
                opacity={opacity}
                depthWrite={false}
              />
            </sprite>
          );
        })}
      </group>
    );
  }
);
