import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  GlossyBlueEye,
  HeadSurfaceAnchor,
  Mouth,
  type MouthShape,
} from './ChibiCharacter';
import { computeAutoBlink } from './eyeTextures';

export interface GrandmaCharacterProps {
  /** World-space position of grandma's feet origin */
  position?: [number, number, number];
  /** World-space rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1.0 = ~3.74 skull, ~1.5x a scale 0.84 student) */
  scale?: number;
  /** Eye size multiplier for reactions (default: 1) */
  eyeScale?: number;
  /** Expression shape for the mouth (default: 'smile') */
  mouthShape?: MouthShape;
  /** Head tilt in radians: single Z roll or [pitchX, yawY, rollZ] */
  headTilt?: number | [number, number, number];
  /** Enable subtle deterministic idle bounce (default: true) */
  idleBounce?: boolean;
  /** Bounce speed multiplier in cycles per second (default: 0.62) */
  bounceSpeed?: number;
  /** Vertical bounce height in world units (default: 0.03) */
  bounceAmplitude?: number;
  /** Skin vinyl color (default: '#f5d2b8') */
  skinColor?: string;
  /** Cheek blush color (default: '#f2949c') */
  blushColor?: string;
  /** Iris color (default: '#46a6ff' warm sky blue) */
  eyeColor?: string;
  /** Hair vinyl color (default: '#eef1f5' soft snowy white) */
  hairColor?: string;
  /** Cozy knit cardigan color (default: '#8f6d84' heather mauve) */
  cardiganColor?: string;
  /** Soft blouse/top color beneath the cardigan (default: '#faf3e8' warm ivory) */
  blouseColor?: string;
  /** Pleated midi skirt color (default: '#4d5563' slate charcoal) */
  skirtColor?: string;
  /** Comfortable flat shoe color (default: '#3b2c26') */
  shoeColor?: string;
  /** Wire glasses frame color (default: '#d8b460' antique gold) */
  glassesColor?: string;
  /** Wooden walking cane color (default: '#6f4428' warm walnut) */
  caneColor?: string;
  /** Toggle flared eyelashes (default: true) */
  showEyelashes?: boolean;
  /** Toggle round reading glasses (default: true) */
  showGlasses?: boolean;
  /** Toggle wooden walking cane (default: true) */
  showCane?: boolean;
  /** Upper eyelid blink closure 0..1 (default: 0) */
  eyelidClose?: number;
  /** Symmetric squint 0..1 (default: 0) */
  squint?: number;
  /** Direct override for upper eyelid 0..1 */
  upperLid?: number;
  /** Direct override for lower eyelid 0..1 */
  lowerLid?: number;
  /** Enable deterministic frame-driven periodic blinking (default: true) */
  autoBlink?: boolean;
  /** Seed offset for deterministic autoBlink timing (default: 9) */
  blinkSeed?: number;
  /** Allergic/bloodshot eyes: boolean or 0..1 intensity (default: false) */
  bloodshot?: boolean | number;
  /** Seed for branching bloodshot vein patterns (default: 19) */
  bloodshotSeed?: number;
}

const HEAD_RADIUS = 0.72;
const PEARL_COLOR = '#f9f5ee';
const BRASS_COLOR = '#dfbc62';

/**
 * Fluffy white grandma hair updo with scalloped soft forehead curls,
 * wavy temple volume, and a neat coiled low bun at the back.
 */
const GrandmaWhiteHair: React.FC<{ hairColor: string }> = ({ hairColor }) => {
  const matProps = {
    color: hairColor,
    roughness: 0.56,
    metalness: 0.04,
    clearcoat: 0.16,
    clearcoatRoughness: 0.48,
  };

  return (
    <group>
      {/* Main high-set soft silver-white hair cap */}
      <mesh rotation={[-0.6, 0, 0]} castShadow receiveShadow>
        <sphereGeometry
          args={[HEAD_RADIUS + 0.058, 44, 30, 0, Math.PI * 2, 0, Math.PI * 0.56]}
        />
        <meshPhysicalMaterial {...matProps} />
      </mesh>

      {/* Soft rounded back hair volume */}
      <mesh
        position={[0, 0.02, -0.22]}
        scale={[0.76, 0.72, 0.62]}
        rotation={[0.2, 0, 0]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>

      {/* Fluffy scalloped silver-white front curls framing upper forehead */}
      {[
        { pos: [-0.36, 0.44, 0.51] as [number, number, number], s: [0.22, 0.16, 0.2] as [number, number, number] },
        { pos: [-0.14, 0.54, 0.51] as [number, number, number], s: [0.24, 0.17, 0.21] as [number, number, number] },
        { pos: [0.14, 0.54, 0.51] as [number, number, number], s: [0.24, 0.17, 0.21] as [number, number, number] },
        { pos: [0.36, 0.44, 0.51] as [number, number, number], s: [0.22, 0.16, 0.2] as [number, number, number] },
        // Soft fluffy crown puff curls
        { pos: [-0.26, 0.68, 0.18] as [number, number, number], s: [0.25, 0.18, 0.24] as [number, number, number] },
        { pos: [0.02, 0.73, 0.16] as [number, number, number], s: [0.27, 0.19, 0.25] as [number, number, number] },
        { pos: [0.28, 0.67, 0.16] as [number, number, number], s: [0.25, 0.18, 0.24] as [number, number, number] },
      ].map((curl, idx) => (
        <mesh key={idx} position={curl.pos} scale={curl.s} castShadow receiveShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
      ))}

      {/* Rounded soft wave curls flanking both temples above the glasses arms */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.65, 0.28, 0.24]}
            scale={[0.17, 0.22, 0.22]}
            castShadow
          >
            <sphereGeometry args={[1, 18, 14]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
          <mesh
            position={[side * 0.67, 0.06, -0.02]}
            scale={[0.15, 0.22, 0.2]}
            castShadow
          >
            <sphereGeometry args={[1, 16, 14]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        </group>
      ))}

      {/* Classic coiled low grandma bun at the back of the head */}
      <group position={[0, 0.28, -0.78]}>
        <mesh scale={[0.36, 0.34, 0.3]} castShadow receiveShadow>
          <sphereGeometry args={[1, 26, 22]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* Coiled outer ring around bun */}
        <mesh rotation={[0.18, 0, 0]} position={[0, 0, 0.06]} castShadow>
          <torusGeometry args={[0.25, 0.095, 14, 28]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* Cute pearl hairpin tucked into the bun */}
        <mesh position={[0.18, 0.24, 0.06]} rotation={[0.1, 0.25, -0.58]}>
          <cylinderGeometry args={[0.012, 0.008, 0.34, 8]} />
          <meshStandardMaterial color={BRASS_COLOR} roughness={0.28} metalness={0.8} />
        </mesh>
        <mesh position={[0.27, 0.38, 0.1]}>
          <sphereGeometry args={[0.044, 14, 14]} />
          <meshPhysicalMaterial color={PEARL_COLOR} roughness={0.18} clearcoat={0.9} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Round wire-frame reading glasses fitted cleanly in front of Grandma's eyes
 * with subtle translucent lenses and temple arms reaching back to her ears.
 */
const RoundGlasses: React.FC<{ color: string }> = ({ color }) => {
  const frameZ = 0.84;
  const eyeX = 0.245;
  const eyeY = 0.0;
  const lensR = 0.205;

  // Exact hinge -> ear coordinates for perfectly flush temple arms
  const hingeX = eyeX + lensR + 0.012; // 0.462
  const earX = 0.695;
  const earZ = 0.04;
  const dx = earX - hingeX; // 0.233
  const dz = earZ - frameZ; // -0.80
  const armLen = Math.hypot(dx, dz);
  const armYaw = Math.atan2(dx, -dz); // angle outward from -Z toward +X

  return (
    <group>
      {/* Left & right round rims + faint glass lenses */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * eyeX, eyeY, frameZ]}>
          {/* Metal wire rim */}
          <mesh castShadow>
            <torusGeometry args={[lensR, 0.018, 12, 32]} />
            <meshStandardMaterial color={color} roughness={0.28} metalness={0.84} />
          </mesh>
          {/* Very subtle reflective lens disc so eyes & eyelids stay crystal clear */}
          <mesh position={[0, 0, -0.004]}>
            <circleGeometry args={[lensR - 0.01, 28]} />
            <meshPhysicalMaterial
              color="#eef7ff"
              transparent
              opacity={0.13}
              roughness={0.06}
              clearcoat={1.0}
              clearcoatRoughness={0.05}
              depthWrite={false}
            />
          </mesh>
          {/* Subtle upper-left specular glint streak on the glass lens */}
          <mesh position={[-0.075, 0.085, 0.002]} rotation={[0, 0, -0.58]}>
            <planeGeometry args={[0.095, 0.018]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.4}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      {/* Curved nose bridge joining both rims */}
      <mesh position={[0, 0.032, frameZ + 0.01]} rotation={[0, 0, Math.PI * 0.14]}>
        <torusGeometry args={[0.052, 0.014, 10, 18, Math.PI * 0.72]} />
        <meshStandardMaterial color={color} roughness={0.28} metalness={0.84} />
      </mesh>

      {/* Delicate temple arms connecting straight from hinge to ear */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          {/* Front hinge tab */}
          <mesh position={[side * (eyeX + lensR + 0.012), eyeY + 0.01, frameZ - 0.006]}>
            <boxGeometry args={[0.036, 0.026, 0.024]} />
            <meshStandardMaterial color={color} roughness={0.28} metalness={0.84} />
          </mesh>
          {/* Continuous arm oriented cleanly from hinge to ear */}
          <group
            position={[side * ((hingeX + earX) / 2), eyeY + 0.01, (frameZ + earZ) / 2]}
            rotation={[0, -side * armYaw, 0]}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.013, 0.013, armLen, 10]} />
              <meshStandardMaterial color={color} roughness={0.28} metalness={0.84} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
};

/**
 * Classic curved J-handle wooden walking cane grounded cleanly at y = 0.
 */
const WalkingCane: React.FC<{
  caneColor: string;
  position: [number, number, number];
}> = ({ caneColor, position }) => {
  const shaftHeight = 1.72;
  const crookRadius = 0.125;

  return (
    <group position={position}>
      {/* Matte dark rubber ferrule tip resting flush at y = 0 */}
      <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.036, 0.044, 0.11, 14]} />
        <meshStandardMaterial color="#242428" roughness={0.85} />
      </mesh>

      {/* Tapered warm walnut wooden shaft */}
      <mesh position={[0, 0.11 + (shaftHeight - 0.11) / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.034, 0.028, shaftHeight - 0.11, 16]} />
        <meshPhysicalMaterial
          color={caneColor}
          roughness={0.38}
          metalness={0.04}
          clearcoat={0.28}
        />
      </mesh>

      {/* Subtle brass decorative collar just below the crook */}
      <mesh position={[0, shaftHeight - 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.038, 0.037, 0.075, 16]} />
        <meshStandardMaterial color={BRASS_COLOR} roughness={0.26} metalness={0.85} />
      </mesh>

      {/* Curved wooden J-handle crook */}
      <group position={[0, shaftHeight, -crookRadius]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[crookRadius, 0.034, 14, 24, Math.PI]} />
          <meshPhysicalMaterial
            color={caneColor}
            roughness={0.36}
            metalness={0.04}
            clearcoat={0.3}
          />
        </mesh>
        {/* Rounded handle end cap */}
        <mesh position={[-crookRadius, -0.025, 0]} castShadow>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshPhysicalMaterial color={caneColor} roughness={0.36} clearcoat={0.3} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Stylized chibi Grandma character standing ~3.74 world units to the top of her
 * head — right around 50% taller (1.5x) than the scale 0.84 classroom students (~2.49).
 * Features fluffy white hair in a coiled low bun, round wire reading glasses,
 * cozy knit cardigan over a cream blouse with pearls, pleated midi skirt,
 * wooden J-handle walking cane, and shared dynamic eyelids.
 */
export const GrandmaCharacter: React.FC<GrandmaCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  eyeScale = 1,
  mouthShape = 'smile',
  headTilt = 0,
  idleBounce = true,
  bounceSpeed = 0.62,
  bounceAmplitude = 0.03,
  skinColor = '#f5d2b8',
  blushColor = '#f2949c',
  eyeColor = '#46a6ff',
  hairColor = '#eef1f5',
  cardiganColor = '#8f6d84',
  blouseColor = '#faf3e8',
  skirtColor = '#4d5563',
  shoeColor = '#3b2c26',
  glassesColor = '#d8b460',
  caneColor = '#6f4428',
  showEyelashes = true,
  showGlasses = true,
  showCane = true,
  eyelidClose = 0,
  squint = 0,
  upperLid,
  lowerLid,
  autoBlink = true,
  blinkSeed = 9,
  bloodshot = false,
  bloodshotSeed = 19,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blinkAmount = autoBlink ? computeAutoBlink(frame, fps, blinkSeed, 3.8) : 0;
  const clampedSquint = Math.max(0, Math.min(1, squint));
  const clampedBlink = Math.max(0, Math.min(1, Math.max(eyelidClose, blinkAmount)));
  const resolvedUpperLid =
    upperLid !== undefined
      ? Math.max(0, Math.min(1, upperLid))
      : Math.max(clampedBlink, clampedSquint * 0.41);
  const resolvedLowerLid =
    lowerLid !== undefined
      ? Math.max(0, Math.min(1, lowerLid))
      : clampedSquint * 0.35;
  const bloodshotAmount =
    typeof bloodshot === 'boolean'
      ? bloodshot
        ? 1
        : 0
      : Math.max(0, Math.min(1, bloodshot));

  const t = (frame / fps) * bounceSpeed;
  const bouncePhase = Math.sin(t * Math.PI * 2);
  const idleY = idleBounce ? (bouncePhase * 0.5 + 0.5) * bounceAmplitude : 0;
  const squashFactor = idleBounce ? bouncePhase * 0.01 : 0;
  const scaleY = 1 + squashFactor;
  const scaleXZ = 1 - squashFactor * 0.5;

  const leftHandBob = idleBounce
    ? Math.sin((t - 0.14) * Math.PI * 2) * bounceAmplitude * 0.85
    : 0;
  const rightHandBob = idleBounce
    ? Math.sin((t - 0.18) * Math.PI * 2) * bounceAmplitude * 0.35
    : 0;

  const idleHeadNod = idleBounce ? Math.sin(t * Math.PI * 2 - 0.2) * 0.018 : 0;
  const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Grounded comfortable flats (sole bottom flush at y = 0) */}
      <group position={[0, 0.095, 0.04]}>
        {[-0.2, 0.2].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.02, 0.05]} scale={[0.148, 0.098, 0.23]} castShadow receiveShadow>
              <sphereGeometry args={[1, 22, 16]} />
              <meshPhysicalMaterial
                color={shoeColor}
                roughness={0.44}
                metalness={0.04}
                clearcoat={0.22}
              />
            </mesh>
            {/* Dark non-slip sole */}
            <mesh position={[0, -0.055, 0.05]} scale={[0.152, 0.04, 0.235]} castShadow receiveShadow>
              <sphereGeometry args={[1, 20, 12]} />
              <meshStandardMaterial color="#251d1a" roughness={0.62} />
            </mesh>
            {/* Mary-jane strap */}
            <mesh position={[0, 0.085, 0.06]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.022, 0.022, 0.24, 10]} />
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Legs with soft cream stockings showing below midi skirt */}
      {[-0.2, 0.2].map((x) => (
        <mesh key={x} position={[x, 0.56 + idleY * 0.4, 0.01]} castShadow receiveShadow>
          <cylinderGeometry args={[0.125, 0.095, 0.88 + idleY * 0.5, 18]} />
          <meshStandardMaterial color="#ede1d4" roughness={0.75} />
        </mesh>
      ))}

      {/* Wooden walking cane resting solidly on the floor beside her right hand */}
      {showCane && <WalkingCane caneColor={caneColor} position={[0.7, 0, 0.28]} />}

      {/* Upper body assembly with gentle breathing bounce */}
      <group position={[0, idleY, 0]} scale={[scaleXZ, scaleY, scaleXZ]}>
        {/* Pleated cozy A-line midi skirt */}
        <mesh position={[0, 1.18, 0.01]} castShadow receiveShadow>
          <cylinderGeometry args={[0.37, 0.54, 0.88, 28]} />
          <meshPhysicalMaterial
            color={skirtColor}
            roughness={0.68}
            metalness={0.02}
            clearcoat={0.06}
          />
        </mesh>
        {/* Subtle skirt hem band */}
        <mesh position={[0, 0.75, 0.01]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.535, 0.032, 12, 32]} />
          <meshStandardMaterial color={skirtColor} roughness={0.72} />
        </mesh>

        {/* Cream blouse core torso */}
        <mesh position={[0, 1.9, 0.01]} scale={[1.05, 0.96, 0.86]} castShadow receiveShadow>
          <capsuleGeometry args={[0.355, 0.36, 16, 28]} />
          <meshPhysicalMaterial
            color={blouseColor}
            roughness={0.6}
            metalness={0.02}
            clearcoat={0.08}
          />
        </mesh>

        {/* Classic pearl necklace around neckline */}
        <group position={[0, 2.24, 0.08]}>
          {[-0.65, -0.44, -0.22, 0, 0.22, 0.44, 0.65].map((a, idx) => {
            const x = Math.sin(a) * 0.24;
            const z = Math.cos(a) * 0.24;
            const y = -Math.cos(a) * 0.08;
            return (
              <mesh key={idx} position={[x, y, z]} castShadow>
                <sphereGeometry args={[0.036, 12, 12]} />
                <meshPhysicalMaterial
                  color={PEARL_COLOR}
                  roughness={0.18}
                  clearcoat={0.95}
                />
              </mesh>
            );
          })}
        </group>

        {/* Cozy knit open cardigan — back shell & rounded shoulder warmth */}
        <mesh position={[0, 1.88, -0.075]} scale={[1.16, 0.98, 0.8]} castShadow receiveShadow>
          <capsuleGeometry args={[0.365, 0.4, 16, 28]} />
          <meshPhysicalMaterial
            color={cardiganColor}
            roughness={0.78}
            metalness={0.01}
            clearcoat={0.04}
          />
        </mesh>
        {/* Soft knit cardigan side-front flaps */}
        {([-1, 1] as const).map((side) => (
          <group key={side}>
            <mesh
              position={[side * 0.27, 1.82, 0.1]}
              rotation={[0.02, side * -0.14, 0]}
              scale={[0.21, 0.47, 0.25]}
              castShadow
              receiveShadow
            >
              <capsuleGeometry args={[0.92, 0.42, 12, 20]} />
              <meshPhysicalMaterial
                color={cardiganColor}
                roughness={0.78}
                clearcoat={0.04}
              />
            </mesh>
            {/* Cozy little cardigan buttons down left flap */}
            {side === -1 &&
              [1.98, 1.8, 1.62].map((by) => (
                <mesh key={by} position={[-0.2, by, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.028, 0.028, 0.02, 12]} />
                  <meshStandardMaterial color={PEARL_COLOR} roughness={0.32} />
                </mesh>
              ))}
            {/* Cute front cardigan patch pocket */}
            <mesh position={[side * 0.285, 1.7, 0.31]} scale={[0.135, 0.115, 0.036]} castShadow>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={cardiganColor} roughness={0.82} />
            </mesh>
          </group>
        ))}

        {/* Soft knit cardigan shawl collar */}
        <mesh position={[0, 2.28, -0.02]} rotation={[Math.PI / 2 - 0.12, 0, Math.PI * 0.94]} castShadow>
          <torusGeometry args={[0.25, 0.055, 12, 26, Math.PI * 1.12]} />
          <meshStandardMaterial color={cardiganColor} roughness={0.8} />
        </mesh>

        {/* Left floating vinyl-toy hand */}
        <mesh position={[-0.66, 1.74 + leftHandBob, 0.16]} castShadow receiveShadow>
          <sphereGeometry args={[0.148, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.46}
            metalness={0.02}
            clearcoat={0.14}
          />
        </mesh>

        {/* Right floating hand resting gently on top of the cane handle */}
        <mesh position={[0.68, 1.82 + rightHandBob, 0.22]} castShadow receiveShadow>
          <sphereGeometry args={[0.148, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.46}
            metalness={0.02}
            clearcoat={0.14}
          />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 2.38, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.165, 0.26, 18]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.46}
            metalness={0.02}
            clearcoat={0.14}
          />
        </mesh>

        {/* Head pivoting gently from neck (head center y = 3.02, skull top y = 3.74 ≈ 1.5x student) */}
        <group
          position={[0, 2.42, 0]}
          rotation={[tiltX + idleHeadNod + 0.03, tiltY, tiltZ]}
        >
          <group position={[0, 0.6, 0]}>
            {/* Main vinyl head sphere */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[HEAD_RADIUS, 48, 48]} />
              <meshPhysicalMaterial
                color={skinColor}
                roughness={0.46}
                metalness={0.02}
                clearcoat={0.14}
                clearcoatRoughness={0.42}
              />
            </mesh>

            {/* Fluffy white grandma hair & low coiled bun */}
            <GrandmaWhiteHair hairColor={hairColor} />

            {/* Ears + tiny pearl stud earrings */}
            {([-1, 1] as const).map((side) => (
              <HeadSurfaceAnchor
                key={side}
                yaw={side * (Math.PI / 2 - 0.08)}
                pitch={0.05}
                radius={HEAD_RADIUS - 0.05}
              >
                <mesh scale={[0.135, 0.165, 0.1]} castShadow receiveShadow>
                  <sphereGeometry args={[1, 20, 20]} />
                  <meshPhysicalMaterial
                    color={skinColor}
                    roughness={0.46}
                    metalness={0.02}
                    clearcoat={0.14}
                  />
                </mesh>
                <mesh position={[side * 0.02, -0.072, 0.082]}>
                  <sphereGeometry args={[0.036, 12, 12]} />
                  <meshPhysicalMaterial color={PEARL_COLOR} roughness={0.18} clearcoat={0.9} />
                </mesh>
              </HeadSurfaceAnchor>
            ))}

            {/* Shared dynamic eyes with eyelids, blinking, squinting & optional bloodshot veins */}
            <HeadSurfaceAnchor yaw={-0.34} pitch={0.02} radius={HEAD_RADIUS - 0.014}>
              <group scale={[0.88, 0.88, 0.88]}>
                <GlossyBlueEye
                  eyeScale={eyeScale}
                  irisColor={eyeColor}
                  side={-1}
                  showEyelashes={showEyelashes}
                  skinColor={skinColor}
                  upperLid={resolvedUpperLid}
                  lowerLid={resolvedLowerLid}
                  bloodshot={bloodshotAmount}
                  bloodshotSeed={bloodshotSeed}
                />
              </group>
            </HeadSurfaceAnchor>
            <HeadSurfaceAnchor yaw={0.34} pitch={0.02} radius={HEAD_RADIUS - 0.014}>
              <group scale={[0.88, 0.88, 0.88]}>
                <GlossyBlueEye
                  eyeScale={eyeScale}
                  irisColor={eyeColor}
                  side={1}
                  showEyelashes={showEyelashes}
                  skinColor={skinColor}
                  upperLid={resolvedUpperLid}
                  lowerLid={resolvedLowerLid}
                  bloodshot={bloodshotAmount}
                  bloodshotSeed={bloodshotSeed}
                />
              </group>
            </HeadSurfaceAnchor>

            {/* Round wire reading glasses hovering cleanly in front of eyes & lids */}
            {showGlasses && <RoundGlasses color={glassesColor} />}

            {/* Warm rosy blush cheeks */}
            {([-1, 1] as const).map((side) => (
              <HeadSurfaceAnchor
                key={side}
                yaw={side * 0.6}
                pitch={0.27}
                radius={HEAD_RADIUS - 0.008}
              >
                <mesh scale={[0.105, 0.052, 0.018]}>
                  <sphereGeometry args={[1, 18, 14]} />
                  <meshStandardMaterial
                    color={blushColor}
                    roughness={0.65}
                    transparent
                    opacity={0.5}
                  />
                </mesh>
              </HeadSurfaceAnchor>
            ))}

            {/* Sweet expressive mouth */}
            <HeadSurfaceAnchor yaw={0} pitch={0.28} radius={HEAD_RADIUS - 0.004}>
              <group scale={[0.92, 0.92, 0.92]}>
                <Mouth shape={mouthShape} />
              </group>
            </HeadSurfaceAnchor>
          </group>
        </group>
      </group>
    </group>
  );
};
