import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { computeAutoBlink } from './eyeTextures';

export interface DogCharacterProps {
  /** World-space position of the dog's paws origin (default: [0, 0, 0]) */
  position?: [number, number, number];
  /** World-space rotation in radians (default: [0, 0, 0]) */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1.0 ≈ medium-large breed ~1.56 tall to ears) */
  scale?: number;
  /** Primary coat color (default: '#d49a4f' warm golden retriever) */
  coatColor?: string;
  /** Lighter chest, belly, muzzle & paw feathering color (default: '#f0cfa0') */
  chestColor?: string;
  /** Floppy ear & tail tip accent color (default: '#b57c36') */
  earColor?: string;
  /** Nose leather color (default: '#231d21') */
  noseColor?: string;
  /** Collar color (default: '#c9433b' classic red) */
  collarColor?: string;
  /** Toggle cute panting tongue (default: true) */
  showTongue?: boolean;
  /** Enable tail wag animation driven by Remotion frame (default: true) */
  wagTail?: boolean;
  /** Tail wag speed in cycles per second (default: 2.2) */
  wagSpeed?: number;
  /** Enable subtle breathing bounce (default: true) */
  idleBounce?: boolean;
  /** Enable deterministic periodic blinking (default: true) */
  autoBlink?: boolean;
  /** Seed for autoBlink offset (default: 4) */
  blinkSeed?: number;
  /** Manual eyelid blink override 0..1 */
  eyelidClose?: number;
  /** Head tilt [pitchX, yawY, rollZ] or single roll angle */
  headTilt?: number | [number, number, number];
}

const INK = '#18141c';
const GOLD = '#dfbc62';

/**
 * Stylized medium-large breed dog (Golden Retriever / Labrador proportions)
 * with broad chest, sturdy legs grounded flush at y = 0, floppy ears, cream
 * chest ruff, collar with brass tag, happy tongue, wagging tail, and blinking eyes.
 */
export const DogCharacter: React.FC<DogCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  coatColor = '#d49a4f',
  chestColor = '#f0cfa0',
  earColor = '#b57c36',
  noseColor = '#231d21',
  collarColor = '#c9433b',
  showTongue = true,
  wagTail = true,
  wagSpeed = 2.2,
  idleBounce = true,
  autoBlink = true,
  blinkSeed = 4,
  eyelidClose = 0,
  headTilt = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t = frame / fps;
  const breath = idleBounce ? Math.sin(t * Math.PI * 2 * 0.9) * 0.018 : 0;
  const wagAngle = wagTail ? Math.sin(t * Math.PI * 2 * wagSpeed) * 0.42 : 0;
  const blink = Math.max(
    eyelidClose,
    autoBlink ? computeAutoBlink(frame, fps, blinkSeed, 3.4) : 0
  );
  const lidScaleY = Math.max(0.08, 1 - blink * 0.92);

  const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  const coatMat = {
    color: coatColor,
    roughness: 0.62,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.52,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four sturdy legs grounded flush at y = 0 */}
      {[
        [-0.21, 0.42],
        [0.21, 0.42],
        [-0.22, -0.4],
        [0.22, -0.4],
      ].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0, lz]}>
          {/* Rounded paw resting flush on floor */}
          <mesh position={[0, 0.068, 0.055]} scale={[0.105, 0.068, 0.138]} castShadow receiveShadow>
            <sphereGeometry args={[1, 18, 12]} />
            <meshStandardMaterial color={chestColor} roughness={0.68} />
          </mesh>
          {/* Upper/lower leg shaft */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[i < 2 ? 0.095 : 0.108, 0.082, 0.58, 16]} />
            <meshPhysicalMaterial {...coatMat} />
          </mesh>
          {/* Haunch muscle bulge on hind legs */}
          {i >= 2 && (
            <mesh position={[0, 0.58, -0.02]} scale={[0.13, 0.18, 0.16]} castShadow>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial {...coatMat} />
            </mesh>
          )}
        </group>
      ))}

      {/* Torso with gentle breathing motion */}
      <group position={[0, breath, 0]}>
        {/* Main deep-chested barrel body oriented along +Z */}
        <mesh
          position={[0, 0.72, 0.02]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.31, 0.48, 0.3]}
          castShadow
          receiveShadow
        >
          <capsuleGeometry args={[0.92, 0.96, 16, 26]} />
          <meshPhysicalMaterial {...coatMat} />
        </mesh>

        {/* Slightly fuller chest front */}
        <mesh position={[0, 0.76, 0.4]} scale={[0.29, 0.28, 0.26]} castShadow receiveShadow>
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...coatMat} />
        </mesh>

        {/* Soft cream chest ruff */}
        <mesh position={[0, 0.73, 0.555]} scale={[0.23, 0.25, 0.165]} castShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color={chestColor} roughness={0.72} />
        </mesh>

        {/* Lighter belly underside */}
        <mesh
          position={[0, 0.51, 0.0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.22, 0.36, 0.12]}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color={chestColor} roughness={0.74} />
        </mesh>

        {/* Fluffy wagging golden tail */}
        <group position={[0, 0.84, -0.52]} rotation={[0.42, wagAngle, 0]}>
          <mesh position={[0, 0.18, -0.22]} rotation={[-0.78, 0, 0]} castShadow>
            <capsuleGeometry args={[0.072, 0.38, 10, 16]} />
            <meshPhysicalMaterial {...coatMat} />
          </mesh>
          {/* Feathered tail plume */}
          <mesh position={[0, 0.32, -0.34]} scale={[0.095, 0.13, 0.18]} rotation={[0.6, 0, 0]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color={earColor} roughness={0.68} />
          </mesh>
        </group>

        {/* Neck & collar */}
        <mesh position={[0, 0.99, 0.44]} rotation={[0.38, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.21, 0.24, 0.34, 20]} />
          <meshPhysicalMaterial {...coatMat} />
        </mesh>
        {/* Red nylon collar */}
        <mesh position={[0, 0.97, 0.49]} rotation={[Math.PI / 2 + 0.36, 0, 0]} castShadow>
          <torusGeometry args={[0.22, 0.042, 12, 26]} />
          <meshStandardMaterial color={collarColor} roughness={0.55} />
        </mesh>
        {/* Hanging brass ID tag */}
        <mesh position={[0, 0.86, 0.695]} rotation={[0.2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.052, 0.022, 16]} />
          <meshStandardMaterial color={GOLD} roughness={0.26} metalness={0.85} />
        </mesh>

        {/* Expressive Head */}
        <group
          position={[0, 1.21, 0.62]}
          rotation={[tiltX + Math.sin(t * 1.4) * 0.02, tiltY, tiltZ]}
        >
          {/* Rounded cranium */}
          <mesh scale={[0.31, 0.285, 0.29]} castShadow receiveShadow>
            <sphereGeometry args={[1, 30, 24]} />
            <meshPhysicalMaterial {...coatMat} />
          </mesh>

          {/* Soft cream muzzle / snout */}
          <mesh position={[0, -0.058, 0.25]} scale={[0.165, 0.125, 0.21]} castShadow receiveShadow>
            <sphereGeometry args={[1, 22, 16]} />
            <meshStandardMaterial color={chestColor} roughness={0.62} />
          </mesh>
          {/* Lower jaw */}
          <mesh position={[0, -0.14, 0.21]} scale={[0.12, 0.068, 0.16]} castShadow>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color={chestColor} roughness={0.66} />
          </mesh>

          {/* Cute glossy dark nose */}
          <mesh position={[0, -0.005, 0.435]} scale={[0.072, 0.052, 0.05]} castShadow>
            <sphereGeometry args={[1, 18, 14]} />
            <meshPhysicalMaterial
              color={noseColor}
              roughness={0.18}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
            />
          </mesh>

          {/* Subtle dark happy mouth seam */}
          <mesh position={[0, -0.1, 0.39]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.012, 0.1, 6, 10]} />
            <meshStandardMaterial color={INK} roughness={0.5} />
          </mesh>

          {/* Happy pink panting tongue */}
          {showTongue && (
            <mesh position={[0, -0.155, 0.36]} rotation={[0.48, 0, 0]} scale={[0.06, 0.085, 0.028]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshStandardMaterial color="#f0788c" roughness={0.45} />
            </mesh>
          )}

          {/* Expressive glossy dark eyes with crisp catchlights & dynamic blink */}
          {([-1, 1] as const).map((side) => (
            <group
              key={side}
              position={[side * 0.138, 0.068, 0.242]}
              rotation={[0, side * 0.26, 0]}
              scale={[1, lidScaleY, 1]}
            >
              {/* Glossy dark eyeball */}
              <mesh scale={[0.062, 0.066, 0.042]}>
                <sphereGeometry args={[1, 20, 16]} />
                <meshPhysicalMaterial
                  color="#161214"
                  roughness={0.08}
                  clearcoat={1.0}
                  clearcoatRoughness={0.05}
                />
              </mesh>
              {/* Warm specular catchlight twinkle */}
              <mesh position={[-0.018, 0.022, 0.036]}>
                <sphereGeometry args={[0.017, 10, 10]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
              </mesh>
              {/* Soft cute eyebrow dot above eye */}
              <mesh position={[0, 0.095, -0.005]} scale={[0.044, 0.02, 0.022]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshStandardMaterial color={chestColor} roughness={0.7} />
              </mesh>
            </group>
          ))}

          {/* Classic floppy Retriever ears */}
          {([-1, 1] as const).map((side) => (
            <mesh
              key={side}
              position={[side * 0.295, -0.035, 0.02]}
              rotation={[0.14, side * 0.12, side * 0.34]}
              scale={[0.085, 0.23, 0.16]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[1, 18, 16]} />
              <meshStandardMaterial color={earColor} roughness={0.68} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};
