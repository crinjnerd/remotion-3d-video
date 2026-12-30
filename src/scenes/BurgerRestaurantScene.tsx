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
  EmployeeVisor,
  EYE_COLORS,
  GirlCharacter,
  SKIN_TONES,
  TeacherCharacter,
} from '../characters';
import { BurgerRestaurantSet } from '../sets';

type Vec3 = [number, number, number];

interface CameraKeyframe {
  frame: number;
  pos: Vec3;
  target: Vec3;
  label: string;
}

const KEYFRAMES: CameraKeyframe[] = [
  // 1. Full dollhouse overview of dining room, kiosks, counter, kitchen, walk-ins & all 4 staff
  { frame: 0, pos: [0, 28.5, 30.5], target: [0, 0.4, 0.2], label: 'Burger Restaurant' },
  { frame: 85, pos: [0, 28.5, 30.5], target: [0, 0.4, 0.2], label: 'Burger Restaurant' },
  // 2. Front dining room showing self-order kiosks, round 2-chair tables & 6-seat booths
  { frame: 165, pos: [-2.8, 7.6, 13.8], target: [-0.2, 1.0, 3.6], label: 'Dining & Kiosks' },
  { frame: 280, pos: [2.8, 7.2, 13.2], target: [2.2, 1.0, 3.6], label: '6-Seat Booths & Tables' },
  // 3. Order counter with Manager & Cashier wearing red visors + glowing menu boards
  { frame: 380, pos: [0.2, 4.6, 6.2], target: [0.2, 2.2, -1.2], label: 'Order Counter & Staff' },
  { frame: 495, pos: [0.8, 4.2, 5.8], target: [0.4, 2.35, -1.4], label: 'Manager & Cashier' },
  // 4. Back-of-house kitchen: Grill, Deep Fryer, Fries, Ingredients Line & Walk-In Cooler/Freezer
  { frame: 600, pos: [0.5, 5.8, -1.1], target: [0.4, 1.15, -5.8], label: 'Kitchen & Prep Line' },
  { frame: 715, pos: [5.4, 5.2, -1.2], target: [1.8, 1.1, -6.2], label: 'Grill & Deep Fryer' },
  { frame: 805, pos: [-2.2, 4.6, -1.0], target: [-6.1, 1.55, -6.0], label: 'Walk-In Cooler & Freezer' },
  // 5. Return to full restaurant overview
  { frame: 880, pos: [0, 28.5, 30.5], target: [0, 0.4, 0.2], label: 'Burger Restaurant' },
  { frame: 900, pos: [0, 28.5, 30.5], target: [0, 0.4, 0.2], label: 'Burger Restaurant' },
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function sampleCamera(frame: number): { pos: Vec3; target: Vec3; label: string } {
  if (frame <= KEYFRAMES[0].frame) return KEYFRAMES[0];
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
 * 15-second (900-frame @ 60fps) architectural showcase of the fast-food burger
 * restaurant featuring 4 employees (1 Manager + 3 Crew) ALL wearing red visors.
 */
export const BurgerRestaurantScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { pos, target, label } = sampleCamera(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: '#e8dfd2' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: pos, near: 0.2, far: 140 }}
      >
        <DynamicCamera pos={pos} target={target} />
        <BurgerRestaurantSet />

        {/* --- 4 EMPLOYEES — ALL WEARING RED VISORS --- */}

        {/* 1. Store Manager behind the counter (distinct black manager blazer + gold accents + red visor) */}
        <group position={[1.15, 0, -1.72]} rotation={[0, -0.1, 0]} scale={0.62}>
          <TeacherCharacter
            blazerColor="#1e222a"
            blouseColor="#f8fafc"
            pantsColor="#2d3138"
            hairColor="#4a2e20"
            skinColor={SKIN_TONES.tan.skin}
            blushColor={SKIN_TONES.tan.blush}
            eyeColor={EYE_COLORS.hazel}
            mouthShape="smile"
            autoBlink
            blinkSeed={1}
            idleBounce
          />
          <EmployeeVisor position={[0, 4.7, 0.08]} headRadius={0.72} color="#d62027" />
        </group>

        {/* 2. Front Counter Cashier wearing red fast-food crew shirt + red visor */}
        <group position={[-0.38, 0, -1.76]} rotation={[0, 0.08, 0]} scale={0.78}>
          <GirlCharacter
            hoodieColor="#d62027"
            pantsColor="#262930"
            hairStyle="girl-ponytail"
            hairColor="#2b1f1a"
            hairAccentColor="#f5be2c"
            skinColor={SKIN_TONES.eastAsian.skin}
            blushColor={SKIN_TONES.eastAsian.blush}
            eyeColor={EYE_COLORS.brown}
            mouthShape="smile"
            autoBlink
            blinkSeed={4}
            idleBounce
          />
          <EmployeeVisor position={[0, 2.46, 0.08]} headRadius={0.82} color="#d62027" />
        </group>

        {/* 3. Grill Cook tending sizzling burger patties on the flat-top grill + red visor */}
        <group position={[-0.45, 0, -5.28]} rotation={[0, Math.PI - 0.15, 0]} scale={0.78}>
          <ChibiCharacter
            hoodieColor="#252830"
            accentColor="#d62027"
            pantsColor="#1f2329"
            hairStyle="boy-swept"
            hairColor="#3d271a"
            skinColor={SKIN_TONES.light.skin}
            blushColor={SKIN_TONES.light.blush}
            eyeColor={EYE_COLORS.blue}
            mouthShape="smile"
            autoBlink
            blinkSeed={7}
            idleBounce
          />
          <EmployeeVisor position={[0, 2.46, 0.08]} headRadius={0.82} color="#d62027" />
        </group>

        {/* 4. Prep & Deep Fryer Line Employee assembling burgers & fries + red visor */}
        <group position={[2.7, 0, -4.95]} rotation={[0, -0.35, 0]} scale={0.78}>
          <GirlCharacter
            hoodieColor="#d62027"
            pantsColor="#262930"
            hairStyle="girl-bob"
            hairColor="#1f1a18"
            skinColor={SKIN_TONES.brown.skin}
            blushColor={SKIN_TONES.brown.blush}
            eyeColor={EYE_COLORS.amber}
            mouthShape="smile"
            autoBlink
            blinkSeed={11}
            idleBounce
          />
          <EmployeeVisor position={[0, 2.46, 0.08]} headRadius={0.82} color="#d62027" />
        </group>
      </ThreeCanvas>

      {/* Clean floating zone label pill */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 36,
          color: '#2b1e1c',
          background: 'rgba(255, 250, 244, 0.92)',
          border: '2px solid rgba(200, 32, 38, 0.25)',
          borderRadius: 999,
          padding: '10px 30px',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};
