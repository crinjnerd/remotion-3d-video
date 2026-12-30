import React, { useLayoutEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ChibiCharacter,
  EYE_COLORS,
  pickRandomHairStyle,
  SKIN_TONES,
  type MouthShape,
} from '../characters';

export interface AllergyPreviewSceneProps {
  /** Deterministic seed to roll a different randomly generated boy (change in Studio!) */
  seed?: number;
}

function seededPick<T>(items: readonly T[], seed: number): T {
  const hash = Math.abs(Math.sin(seed * 12.9898 + 78.233) * 43758.5453);
  return items[Math.floor(hash) % items.length];
}

const HAIR_PALETTE = [
  '#4a3122',
  '#231b18',
  '#7c4a26',
  '#c4914a',
  '#352d36',
  '#6c2c24',
] as const;

const HOODIE_PALETTE = [
  '#5a9387',
  '#5b82b8',
  '#e07a5f',
  '#e6ae4e',
  '#7d6bb8',
  '#67a57a',
] as const;

const PANTS_PALETTE = ['#33415c', '#3d405b', '#4d5044', '#495867'] as const;

const SHOE_PALETTE = ['#2d3142', '#3c2e28', '#253237'] as const;

const SKIN_LIST = Object.entries(SKIN_TONES) as Array<
  [keyof typeof SKIN_TONES, (typeof SKIN_TONES)[keyof typeof SKIN_TONES]]
>;

const EYE_LIST = Object.entries(EYE_COLORS) as Array<
  [keyof typeof EYE_COLORS, (typeof EYE_COLORS)[keyof typeof EYE_COLORS]]
>;

const CameraAim: React.FC<{ target: [number, number, number] }> = ({
  target: [x, y, z],
}) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.lookAt(x, y, z);
    camera.updateProjectionMatrix();
  }, [camera, x, y, z]);
  return null;
};

/**
 * 6-second (360-frame @ 60fps) close-up vertical showcase of a randomly generated
 * boy character with bloodshot allergic eyes demonstrating blinking, droopy lids,
 * and tight squinting.
 */
export const AllergyPreviewScene: React.FC<AllergyPreviewSceneProps> = ({
  seed = 42,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Deterministically roll a random boy from the seed
  const boy = useMemo(() => {
    const hairStyle = pickRandomHairStyle('boy', seed * 1.7 + 3);
    const [skinName, skin] = seededPick(SKIN_LIST, seed * 2.3 + 11);
    const [eyeName, eyeHex] = seededPick(EYE_LIST, seed * 3.1 + 29);
    const hairColor = seededPick(HAIR_PALETTE, seed * 4.7 + 5);
    const hoodieColor = seededPick(HOODIE_PALETTE, seed * 5.9 + 17);
    const pantsColor = seededPick(PANTS_PALETTE, seed * 6.3 + 23);
    const shoeColor = seededPick(SHOE_PALETTE, seed * 7.1 + 31);
    return {
      hairStyle,
      skinName,
      skin,
      eyeName,
      eyeHex,
      hairColor,
      hoodieColor,
      pantsColor,
      shoeColor,
    };
  }, [seed]);

  // Seeded drifting golden pollen motes around the character
  const pollenMotes = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const h1 = Math.sin(i * 19.7 + seed * 3.1) * 43758.5453;
      const h2 = Math.sin(i * 41.3 + seed * 7.7) * 23421.6312;
      const h3 = Math.sin(i * 67.1 + seed * 5.3) * 19831.2194;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);
      return {
        x: (r1 - 0.5) * 3.4,
        y: 1.0 + r2 * 2.8,
        z: 0.4 + (r3 - 0.5) * 2.2,
        size: 0.024 + r1 * 0.032,
        speed: 0.45 + r2 * 0.7,
        phase: r3 * Math.PI * 2,
      };
    });
  }, [seed]);

  // Choreograph clear eyelid expressions across 360 frames (6 seconds @ 60fps)
  let upperLid = 0;
  let lowerLid = 0;
  let mouthShape: MouthShape = 'flat';
  let headTilt: [number, number, number] = [0, 0.08, 0];
  let statusLabel = 'Bloodshot Eyes • Open';

  if (frame < 55) {
    // Wide open showing vivid crimson branching veins & rosy eye rims
    upperLid = 0.04;
    lowerLid = 0;
    mouthShape = 'flat';
    headTilt = [0.02, Math.sin((frame / 55) * Math.PI) * 0.08, 0];
    statusLabel = 'Bloodshot Eyes • Open';
  } else if (frame < 125) {
    // Smooth allergic squint pinching top and bottom lids together
    const s = interpolate(frame, [55, 75, 110, 125], [0, 0.92, 0.92, 0], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    upperLid = Math.max(0.04, s * 0.43);
    lowerLid = s * 0.36;
    mouthShape = 'flat';
    headTilt = [s * 0.06, -0.05, s * 0.1];
    statusLabel = 'Allergic Squint';
  } else if (frame < 190) {
    // Crisp double-blink cleanly sealing upper lid & dark lash line over eye
    const b1 = interpolate(frame, [132, 141, 151], [0, 1, 0], {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const b2 = interpolate(frame, [160, 169, 179], [0, 1, 0], {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    upperLid = Math.max(0.04, b1, b2);
    lowerLid = Math.max(b1, b2) * 0.08;
    mouthShape = 'flat';
    headTilt = [Math.max(b1, b2) * 0.04, 0.05, 0];
    statusLabel = 'Double Blink';
  } else if (frame < 255) {
    // Heavy tired droopy allergy eyelids
    const d = interpolate(frame, [190, 212, 240, 255], [0, 1, 1, 0], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    upperLid = 0.04 + d * 0.31;
    lowerLid = d * 0.22;
    mouthShape = 'flat';
    headTilt = [d * 0.08, -0.04, -d * 0.06];
    statusLabel = 'Heavy Droopy Lids';
  } else if (frame < 315) {
    // Tight sneeze wind-up squint with open oval mouth
    const sn = interpolate(frame, [255, 278, 300, 315], [0, 1, 1, 0], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    upperLid = Math.max(0.04, sn * 0.56);
    lowerLid = sn * 0.34;
    mouthShape = sn > 0.35 ? 'open-oval' : 'flat';
    headTilt = [-sn * 0.14, 0.04, sn * 0.08];
    statusLabel = 'Sneeze Squint!';
  } else {
    // Relax back to tired open bloodshot stare with a quick blink
    const bEnd = interpolate(frame, [330, 338, 347], [0, 1, 0], {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    upperLid = Math.max(0.08, bEnd);
    lowerLid = 0.06;
    mouthShape = 'flat';
    headTilt = [0.02, 0.04, 0];
    statusLabel = 'Itchy • Blink & Recover';
  }

  const timeSec = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: '#eef3e6' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 36, position: [0, 2.05, 6.2], near: 0.2, far: 40 }}
      >
        <color attach="background" args={['#edf2e4']} />
        <fog attach="fog" args={['#edf2e4', 10, 24]} />
        <CameraAim target={[0, 1.82, 0]} />

        {/* Soft bright spring-morning studio lighting */}
        <hemisphereLight args={['#fffaf0', '#a9b898', 1.25]} />
        <ambientLight color="#fff6ea" intensity={0.28} />
        <directionalLight
          position={[-4.5, 7, 6]}
          color="#ffe9c8"
          intensity={1.65}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[5, 4, 3.5]} color="#d8ecff" intensity={0.62} />

        {/* Subtle soft grassy spring floor beneath feet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <circleGeometry args={[12, 48]} />
          <meshStandardMaterial color="#d9e4c8" roughness={0.95} />
        </mesh>

        {/* Randomly generated boy with dynamic eyelids & bloodshot allergic eyes */}
        <ChibiCharacter
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          scale={1.08}
          hairStyle={boy.hairStyle}
          hairColor={boy.hairColor}
          skinColor={boy.skin.skin}
          blushColor={boy.skin.blush}
          eyeColor={boy.eyeHex}
          hoodieColor={boy.hoodieColor}
          pantsColor={boy.pantsColor}
          shoeColor={boy.shoeColor}
          mouthShape={mouthShape}
          headTilt={headTilt}
          upperLid={upperLid}
          lowerLid={lowerLid}
          bloodshot={1}
          bloodshotSeed={seed * 1.3 + 5}
          idleBounce
          bounceAmplitude={0.032}
        />

        {/* Floating golden pollen motes drifting past him */}
        {pollenMotes.map((m, idx) => {
          const px = m.x + Math.sin(timeSec * m.speed + m.phase) * 0.24;
          const py = m.y + Math.cos(timeSec * m.speed * 0.8 + m.phase) * 0.16;
          return (
            <mesh key={idx} position={[px, py, m.z]}>
              <sphereGeometry args={[m.size, 10, 10]} />
              <meshStandardMaterial
                color="#f4cb42"
                emissive="#f4cb42"
                emissiveIntensity={0.45}
                roughness={0.5}
              />
            </mesh>
          );
        })}
      </ThreeCanvas>

      {/* Top state pill */}
      <div
        style={{
          position: 'absolute',
          top: 68,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 40,
          color: '#3a2224',
          background: 'rgba(255, 250, 248, 0.92)',
          border: '2px solid rgba(198, 52, 66, 0.22)',
          borderRadius: 999,
          padding: '12px 34px',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(58, 34, 36, 0.1)',
        }}
      >
        {statusLabel}
      </div>

      {/* Bottom generated-character caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 600,
          fontSize: 28,
          color: '#334032',
          background: 'rgba(255, 255, 255, 0.86)',
          border: '2px solid rgba(51, 64, 50, 0.14)',
          borderRadius: 999,
          padding: '10px 26px',
          whiteSpace: 'nowrap',
        }}
      >
        Seed #{seed} • {boy.hairStyle} • {boy.eyeName} eyes • {boy.skinName}
      </div>
    </AbsoluteFill>
  );
};
