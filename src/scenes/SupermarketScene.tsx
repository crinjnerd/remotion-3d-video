import React, { useLayoutEffect } from 'react';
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
  GirlCharacter,
  SKIN_TONES,
  TeacherCharacter,
} from '../characters';
import { SupermarketSet } from '../sets';

interface CameraKeyframe {
  frame: number;
  pos: [number, number, number];
  target: [number, number, number];
}

const KEYFRAMES: CameraKeyframe[] = [
  // Wide establishing overview underneath ceiling trusses over Action Alley & stocked aisles
  { frame: 0, pos: [0, 5.1, 16.5], target: [0, 1.5, -2.5] },
  // Sweep toward left checkout lanes & Produce wing
  { frame: 200, pos: [-9.2, 4.1, 13.5], target: [-5.8, 1.5, 0.5] },
  // Glide cleanly down center aisle A2/A3 toward Dairy & Frozen glass cases
  { frame: 400, pos: [0.0, 2.5, 4.8], target: [0.0, 1.6, -9.0] },
  // Pan across Electronics & Self-Checkout back toward center
  { frame: 600, pos: [11.2, 4.2, 12.2], target: [7.2, 1.5, -1.0] },
  // Final wide view
  { frame: 720, pos: [1.5, 5.0, 16.5], target: [0, 1.5, -2.5] },
];

function sampleCamera(frame: number): {
  pos: [number, number, number];
  target: [number, number, number];
} {
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        pos: [
          a.pos[0] + (b.pos[0] - a.pos[0]) * t,
          a.pos[1] + (b.pos[1] - a.pos[1]) * t,
          a.pos[2] + (b.pos[2] - a.pos[2]) * t,
        ],
        target: [
          a.target[0] + (b.target[0] - a.target[0]) * t,
          a.target[1] + (b.target[1] - a.target[1]) * t,
          a.target[2] + (b.target[2] - a.target[2]) * t,
        ],
      };
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  return { pos: last.pos, target: last.target };
}

const DynamicCamera: React.FC<{
  pos: [number, number, number];
  target: [number, number, number];
}> = ({ pos, target }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
  }, [camera, pos, target]);
  return null;
};

/**
 * 12-second (720-frame @ 60fps) architectural interior tour of the Walmart-inspired
 * SupermarketSet with a greeter/associate, cashier, and shopper.
 */
export const SupermarketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { pos, target } = sampleCamera(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: '#dfe6ee' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: pos, near: 0.25, far: 140 }}
      >
        <DynamicCamera pos={pos} target={target} />
        <SupermarketSet />

        {/* Store Associate / Greeter wearing royal blue vest-style blazer near entrance */}
        <group position={[1.8, 0, 5.2]} rotation={[0, -0.25, 0]} scale={0.58}>
          <TeacherCharacter
            blazerColor="#0071ce"
            blouseColor="#f8fafc"
            pantsColor="#1f2937"
            hairColor="#4a2e20"
            skinColor={SKIN_TONES.tan.skin}
            blushColor={SKIN_TONES.tan.blush}
            eyeColor={EYE_COLORS.hazel}
            mouthShape="smile"
            autoBlink
            blinkSeed={2}
            idleBounce
          />
        </group>

        {/* Cashier behind register lane #1 */}
        <group position={[-8.35, 0, 7.1]} rotation={[0, -Math.PI / 2, 0]} scale={0.76}>
          <GirlCharacter
            hoodieColor="#0071ce"
            pantsColor="#1f2937"
            hairStyle="girl-ponytail"
            hairColor="#2b1f1a"
            hairAccentColor="#ffc220"
            skinColor={SKIN_TONES.eastAsian.skin}
            blushColor={SKIN_TONES.eastAsian.blush}
            eyeColor={EYE_COLORS.brown}
            mouthShape="smile"
            autoBlink
            blinkSeed={5}
            idleBounce
          />
        </group>

        {/* Shopper browsing aisle A3/A4 with cart */}
        <group position={[4.0, 0, 0.2]} rotation={[0, Math.PI, 0]} scale={0.78}>
          <ChibiCharacter
            hoodieColor="#dc2626"
            accentColor="#f8fafc"
            pantsColor="#1e3a5f"
            hairStyle="boy-swept"
            hairColor="#3d271a"
            skinColor={SKIN_TONES.light.skin}
            blushColor={SKIN_TONES.light.blush}
            eyeColor={EYE_COLORS.blue}
            mouthShape="smile"
            autoBlink
            blinkSeed={9}
            idleBounce
          />
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
