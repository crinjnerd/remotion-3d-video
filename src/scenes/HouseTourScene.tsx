import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ChibiCharacter, EYE_COLORS, GirlCharacter, SKIN_TONES } from '../characters';
import { HouseSet } from '../sets';

type Vec3 = [number, number, number];

interface CameraKeyframe {
  frame: number;
  pos: Vec3;
  target: Vec3;
  label: string;
}

const KEYFRAMES: CameraKeyframe[] = [
  // Overview dollhouse shot showing all 5 rooms with generous margins in 9:16
  { frame: 0, pos: [0, 26.5, 29.0], target: [0, 0.1, -0.2], label: 'House Overview' },
  { frame: 90, pos: [0, 26.5, 29.0], target: [0, 0.1, -0.2], label: 'House Overview' },
  // Living Room: 75" TV, PS5, controllers on mantle, black couch, leather recliner, patterned rug
  { frame: 145, pos: [-4.25, 6.2, -0.3], target: [-4.95, 0.95, -4.7], label: 'Living Room' },
  { frame: 255, pos: [-3.2, 5.9, -0.3], target: [-5.1, 1.0, -4.5], label: 'Living Room' },
  // Kitchen: fridge/freezer, electric range, double-basin sink, island countertop, ample cabinets
  { frame: 315, pos: [2.2, 6.0, -0.25], target: [3.9, 1.0, -5.0], label: 'Kitchen' },
  { frame: 415, pos: [6.4, 5.5, -0.3], target: [3.8, 1.0, -5.0], label: 'Kitchen' },
  // Master Bedroom: white queen bed (purple bedding), nightstand, dual monitor gaming setup, 55" wall TV
  { frame: 475, pos: [-5.3, 7.6, 11.2], target: [-5.3, 0.85, 2.7], label: 'Master Bedroom' },
  { frame: 575, pos: [-6.8, 4.9, 7.8], target: [-2.4, 1.75, 3.2], label: 'Master Bedroom' },
  // Bathroom: simple white tiling, white-tiled shower, sink, toilet
  { frame: 630, pos: [0.25, 6.5, 10.4], target: [0.25, 0.9, 2.1], label: 'Bathroom' },
  { frame: 715, pos: [0.45, 6.2, 10.0], target: [0.25, 0.9, 2.0], label: 'Bathroom' },
  // Second Bedroom + return overview
  { frame: 765, pos: [5.5, 7.1, 10.8], target: [5.5, 0.8, 3.0], label: 'Second Bedroom' },
  { frame: 845, pos: [0, 26.5, 29.0], target: [0, 0.1, -0.2], label: 'House Overview' },
  { frame: 900, pos: [0, 26.5, 29.0], target: [0, 0.1, -0.2], label: 'House Overview' },
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function sampleCamera(frame: number): { pos: Vec3; target: Vec3; label: string } {
  if (frame <= KEYFRAMES[0].frame) {
    return KEYFRAMES[0];
  }
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        pos: lerpVec3(a.pos, b.pos, t),
        target: lerpVec3(a.target, b.target, t),
        label: t < 0.5 ? a.label : b.label,
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1];
}

const DynamicCamera: React.FC<{ pos: Vec3; target: Vec3 }> = ({ pos, target }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
  }, [camera, pos[0], pos[1], pos[2], target[0], target[1], target[2]]);
  return null;
};

/**
 * 15-second (900-frame @ 60fps) architectural camera tour through all 5 rooms of HouseSet.
 */
export const HouseTourScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { pos, target, label } = sampleCamera(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: '#e9dfd0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: pos, near: 0.2, far: 120 }}
      >
        <DynamicCamera pos={pos} target={target} />
        <HouseSet />

        {/* Characters placed cleanly to the side for scale inside Living Room & Master Bedroom */}
        <ChibiCharacter
          position={[-2.15, 0, -2.55]}
          rotation={[0, -2.4, 0]}
          scale={0.72}
          skinColor={SKIN_TONES.light.skin}
          blushColor={SKIN_TONES.light.blush}
          eyeColor={EYE_COLORS.blue}
          hairStyle="boy-swept"
          hairColor="#4a3122"
          hoodieColor="#ff6b6b"
          mouthShape="smile"
          idleBounce
        />
        <GirlCharacter
          position={[-4.45, 0, 4.65]}
          rotation={[0, 0.35, 0]}
          scale={0.72}
          skinColor={SKIN_TONES.brown.skin}
          blushColor={SKIN_TONES.brown.blush}
          eyeColor={EYE_COLORS.amber}
          hairStyle="girl-shoulder"
          hairColor="#241917"
          hairAccentColor="#ffd166"
          hoodieColor="#8b7ce8"
          mouthShape="smile"
          idleBounce
        />
      </ThreeCanvas>

      {/* Clean floating room title pill */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 38,
          color: '#2b221c',
          background: 'rgba(255, 251, 245, 0.9)',
          border: '2px solid rgba(74, 49, 34, 0.14)',
          borderRadius: 999,
          padding: '10px 30px',
          letterSpacing: -0.5,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};
