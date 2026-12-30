import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { computeAutoBlink } from './eyeTextures';

export interface CatCharacterProps {
  /** World-space position of the cat's paws origin (default: [0, 0, 0]) */
  position?: [number, number, number];
  /** World-space rotation in radians (default: [0, 0, 0]) */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1.0 ≈ compact orange tabby ~0.88 tall to ear tips) */
  scale?: number;
  /** Primary orange fur color (default: '#ea8635') */
  furColor?: string;
  /** Darker ginger tabby stripe color (default: '#b9531c') */
  stripeColor?: string;
  /** Cream muzzle, belly & paw color (default: '#fcead2') */
  bellyColor?: string;
  /** Expressive iris color (default: '#43b36d' bright emerald green) */
  eyeColor?: string;
  /** Collar color (default: '#3885b8' classic teal-blue) */
  collarColor?: string;
  /** Enable gentle tail sway animation driven by Remotion frame (default: true) */
  swayTail?: boolean;
  /** Enable subtle breathing bounce (default: true) */
  idleBounce?: boolean;
  /** Enable deterministic periodic blinking (default: true) */
  autoBlink?: boolean;
  /** Seed for autoBlink offset (default: 8) */
  blinkSeed?: number;
  /** Manual eyelid blink override 0..1 */
  eyelidClose?: number;
  /** Head tilt [pitchX, yawY, rollZ] or single roll angle */
  headTilt?: number | [number, number, number];
}

const GOLD = '#dfbc62';
const PINK_INNER = '#f4a2ad';

/**
 * Stylized orange tabby CatCharacter with darker ginger stripes, cream chest/paws,
 * pointed triangular ears with soft pink interiors, expressive green eyes with
 * dynamic blinking, tiny whiskers, collar with gold bell, and swaying curled tail.
 */
export const CatCharacter: React.FC<CatCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  furColor = '#ea8635',
  stripeColor = '#b9531c',
  bellyColor = '#fcead2',
  eyeColor = '#43b36d',
  collarColor = '#3885b8',
  swayTail = true,
  idleBounce = true,
  autoBlink = true,
  blinkSeed = 8,
  eyelidClose = 0,
  headTilt = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t = frame / fps;
  const breath = idleBounce ? Math.sin(t * Math.PI * 2 * 1.15) * 0.012 : 0;
  const tailSway = swayTail ? Math.sin(t * Math.PI * 2 * 0.85) * 0.28 : 0;
  const blink = Math.max(
    eyelidClose,
    autoBlink ? computeAutoBlink(frame, fps, blinkSeed, 3.9) : 0
  );
  const lidScaleY = Math.max(0.08, 1 - blink * 0.92);

  const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  const furMat = {
    color: furColor,
    roughness: 0.62,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.5,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four nimble paws & slender legs grounded flush at y = 0 */}
      {[
        [-0.12, 0.22],
        [0.12, 0.22],
        [-0.13, -0.22],
        [0.13, -0.22],
      ].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0, lz]}>
          {/* Cream sock paw resting flush at y = 0 */}
          <mesh position={[0, 0.045, 0.03]} scale={[0.068, 0.045, 0.086]} castShadow receiveShadow>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color={bellyColor} roughness={0.68} />
          </mesh>
          {/* Leg cylinder */}
          <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.06, 0.052, 0.32, 14]} />
            <meshPhysicalMaterial {...furMat} />
          </mesh>
        </group>
      ))}

      {/* Body with subtle breathing motion */}
      <group position={[0, breath, 0]}>
        {/* Compact sleek torso */}
        <mesh
          position={[0, 0.41, 0.01]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.2, 0.29, 0.19]}
          castShadow
          receiveShadow
        >
          <capsuleGeometry args={[0.88, 0.88, 14, 24]} />
          <meshPhysicalMaterial {...furMat} />
        </mesh>

        {/* Cream chest bib */}
        <mesh position={[0, 0.41, 0.28]} scale={[0.145, 0.165, 0.12]} castShadow>
          <sphereGeometry args={[1, 16, 14]} />
          <meshStandardMaterial color={bellyColor} roughness={0.72} />
        </mesh>

        {/* Tabby saddle stripes curving flush across the back */}
        {[-0.14, -0.02, 0.1].map((sz, i) => (
          <mesh
            key={i}
            position={[0, 0.435, sz]}
            rotation={[0, 0, Math.PI * 0.12]}
            scale={[0.175, 0.162, 0.042]}
          >
            <torusGeometry args={[1.0, 0.16, 10, 24, Math.PI * 0.76]} />
            <meshStandardMaterial color={stripeColor} roughness={0.68} />
          </mesh>
        ))}

        {/* Graceful tall swaying orange tabby tail with flush darker rings */}
        <group position={[0, 0.46, -0.32]} rotation={[0.18, tailSway, 0]}>
          <group position={[0, 0.24, -0.09]} rotation={[-0.36, 0, 0]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.042, 0.44, 10, 14]} />
              <meshPhysicalMaterial {...furMat} />
            </mesh>
            {/* Darker tail ring stripes coaxial with the tail capsule */}
            {[-0.12, 0.0, 0.12].map((ty, idx) => (
              <mesh key={idx} position={[0, ty, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.042, 0.011, 8, 18]} />
                <meshStandardMaterial color={stripeColor} roughness={0.68} />
              </mesh>
            ))}
            {/* Cute cream tail tip */}
            <mesh position={[0, 0.25, 0]} castShadow>
              <sphereGeometry args={[0.044, 12, 12]} />
              <meshStandardMaterial color={bellyColor} roughness={0.68} />
            </mesh>
          </group>
        </group>

        {/* Neck & collar with little gold bell */}
        <mesh position={[0, 0.54, 0.22]} rotation={[0.28, 0, 0]} castShadow>
          <cylinderGeometry args={[0.125, 0.14, 0.18, 16]} />
          <meshPhysicalMaterial {...furMat} />
        </mesh>
        <mesh position={[0, 0.55, 0.245]} rotation={[Math.PI / 2 + 0.25, 0, 0]} castShadow>
          <torusGeometry args={[0.138, 0.026, 10, 24]} />
          <meshStandardMaterial color={collarColor} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.49, 0.375]} castShadow>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshStandardMaterial color={GOLD} roughness={0.22} metalness={0.88} />
        </mesh>

        {/* Cute rounded cat head */}
        <group
          position={[0, 0.69, 0.3]}
          rotation={[tiltX + Math.sin(t * 1.1 + 1.2) * 0.025, tiltY, tiltZ]}
        >
          <mesh scale={[0.225, 0.195, 0.198]} castShadow receiveShadow>
            <sphereGeometry args={[1, 28, 22]} />
            <meshPhysicalMaterial {...furMat} />
          </mesh>

          {/* Cream whisker pads / cheeks */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={side}
              position={[side * 0.055, -0.052, 0.176]}
              scale={[0.068, 0.048, 0.046]}
            >
              <sphereGeometry args={[1, 14, 12]} />
              <meshStandardMaterial color={bellyColor} roughness={0.68} />
            </mesh>
          ))}

          {/* Tiny pink triangle nose */}
          <mesh position={[0, -0.025, 0.212]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.026, 0.024, 3]} />
            <meshStandardMaterial color={PINK_INNER} roughness={0.42} />
          </mesh>

          {/* Classic tabby forehead stripes tucked flush on the brow */}
          {[-0.036, 0, 0.036].map((fx, i) => (
            <mesh
              key={i}
              position={[fx, 0.118, 0.134]}
              rotation={[-0.66, 0, i === 0 ? -0.16 : i === 2 ? 0.16 : 0]}
              scale={[0.014, 0.046, 0.012]}
            >
              <sphereGeometry args={[1, 8, 8]} />
              <meshStandardMaterial color={stripeColor} roughness={0.68} />
            </mesh>
          ))}

          {/* Delicate whiskers on both cheeks */}
          {([-1, 1] as const).map((side) => (
            <group key={side}>
              {[-0.02, 0.008, 0.036].map((wy, idx) => (
                <mesh
                  key={idx}
                  position={[side * 0.165, wy - 0.045, 0.165]}
                  rotation={[0, side * -0.22, side * (idx - 1) * 0.16 + Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.004, 0.003, 0.16, 6]} />
                  <meshStandardMaterial color="#f5f0e8" roughness={0.5} />
                </mesh>
              ))}
            </group>
          ))}

          {/* Expressive emerald-green eyes with dark pupils & dynamic blink */}
          {([-1, 1] as const).map((side) => (
            <group
              key={side}
              position={[side * 0.095, 0.028, 0.168]}
              rotation={[0, side * 0.24, 0]}
              scale={[1, lidScaleY, 1]}
            >
              {/* Bright iris */}
              <mesh scale={[0.052, 0.055, 0.032]}>
                <sphereGeometry args={[1, 18, 16]} />
                <meshPhysicalMaterial
                  color={eyeColor}
                  roughness={0.08}
                  clearcoat={1.0}
                  clearcoatRoughness={0.04}
                />
              </mesh>
              {/* Vertical cute cat pupil */}
              <mesh position={[0, 0, 0.024]} scale={[0.02, 0.042, 0.016]}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshBasicMaterial color="#0b0d12" />
              </mesh>
              {/* Sparkle catchlight */}
              <mesh position={[-0.016, 0.018, 0.034]}>
                <sphereGeometry args={[0.013, 10, 10]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
              </mesh>
            </group>
          ))}

          {/* Pointed triangular ears with soft pink inner triangles */}
          {([-1, 1] as const).map((side) => (
            <group
              key={side}
              position={[side * 0.135, 0.205, 0.01]}
              rotation={[0.08, side * -0.15, side * -0.34]}
            >
              <mesh castShadow>
                <coneGeometry args={[0.088, 0.19, 4]} />
                <meshPhysicalMaterial {...furMat} />
              </mesh>
              <mesh position={[0, -0.012, 0.034]} scale={[0.56, 0.62, 0.35]}>
                <coneGeometry args={[0.088, 0.16, 4]} />
                <meshStandardMaterial color={PINK_INNER} roughness={0.62} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};
