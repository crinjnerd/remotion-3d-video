import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  GlossyBlueEye,
  HeadSurfaceAnchor,
  Mouth,
  type MouthShape,
} from './ChibiCharacter';
import { computeAutoBlink } from './eyeTextures';

export interface TeacherCharacterProps {
  /** World-space position of the teacher's feet origin */
  position?: [number, number, number];
  /** World-space rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1.0 = ~5.12 skull / ~5.5 bun, ~2x a scale 0.84 student) */
  scale?: number;
  /** Eye size multiplier for reactions (default: 1) */
  eyeScale?: number;
  /** Expression shape for the mouth (default: 'smile') */
  mouthShape?: MouthShape;
  /** Head tilt in radians: single Z roll or [pitchX, yawY, rollZ] */
  headTilt?: number | [number, number, number];
  /** Enable subtle deterministic idle bounce (default: true) */
  idleBounce?: boolean;
  /** Bounce speed multiplier in cycles per second (default: 0.78) */
  bounceSpeed?: number;
  /** Vertical bounce height in world units (default: 0.04) */
  bounceAmplitude?: number;
  /** Skin vinyl color (default: '#f2ccb0') */
  skinColor?: string;
  /** Cheek blush color (default: '#f28b92') */
  blushColor?: string;
  /** Iris color (default: '#2fa36b') */
  eyeColor?: string;
  /** Hair vinyl color (default: '#5a3825' warm chestnut brown) */
  hairColor?: string;
  /** Messy-bun scrunchie/hair-tie color (default: '#e6cfb1') */
  scrunchieColor?: string;
  /** Tailored office-casual blazer color (default: '#2e3e58' deep navy) */
  blazerColor?: string;
  /** Cream blouse color worn beneath the blazer (default: '#f8f1e6') */
  blouseColor?: string;
  /** Tailored office slacks color (default: '#4a4e58' charcoal) */
  pantsColor?: string;
  /** Belt leather color (default: '#8a5a32') */
  beltColor?: string;
  /** Classic loafer color (default: '#3b2a22') */
  shoeColor?: string;
  /** Toggle flared cartoon eyelashes (default: true) */
  showEyelashes?: boolean;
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
  /** Seed offset for deterministic autoBlink timing (default: 3) */
  blinkSeed?: number;
  /** Allergic/bloodshot eyes: boolean or 0..1 intensity (default: false) */
  bloodshot?: boolean | number;
  /** Seed for branching bloodshot vein patterns (default: 11) */
  bloodshotSeed?: number;
}

const HEAD_RADIUS = 0.72;
const GOLD_COLOR = '#dfbc62';

/**
 * Stylized brown-haired messy-bun updo with swept side-parted curtain bangs,
 * loose face-framing temple tendrils, soft cream scrunchie, multi-lobe
 * tousled bun coils, and jaunty stray wisps.
 */
const MessyBunHair: React.FC<{ hairColor: string; scrunchieColor: string }> = ({
  hairColor,
  scrunchieColor,
}) => {
  const matProps = {
    color: hairColor,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.24,
    clearcoatRoughness: 0.34,
  };

  return (
    <group>
      {/* Main high-set crown cap covering scalp & sides while leaving face clear */}
      <mesh rotation={[-0.6, 0, 0]} castShadow receiveShadow>
        <sphereGeometry
          args={[HEAD_RADIUS + 0.052, 44, 30, 0, Math.PI * 2, 0, Math.PI * 0.56]}
        />
        <meshPhysicalMaterial {...matProps} />
      </mesh>

      {/* Gathered-up back hair volume tapering upward toward the messy bun */}
      <mesh
        position={[0, 0.02, -0.22]}
        scale={[0.74, 0.72, 0.6]}
        rotation={[0.26, 0, 0]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <mesh
        position={[0, 0.38, -0.24]}
        scale={[0.52, 0.36, 0.42]}
        rotation={[0.45, 0, 0]}
        castShadow
      >
        <sphereGeometry args={[1, 24, 20]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>

      {/* Soft side-parted curtain bangs framing the upper forehead (above eyelids) */}
      <mesh
        position={[-0.26, 0.42, 0.56]}
        rotation={[0.32, -0.34, 0.46]}
        scale={[0.38, 0.16, 0.2]}
        castShadow
      >
        <sphereGeometry args={[1, 22, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <mesh
        position={[0.3, 0.41, 0.54]}
        rotation={[0.34, 0.36, -0.52]}
        scale={[0.34, 0.15, 0.19]}
        castShadow
      >
        <sphereGeometry args={[1, 22, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      {/* Subtle extra volume sweep on the parted left front */}
      <mesh
        position={[-0.1, 0.57, 0.44]}
        rotation={[-0.18, -0.15, 0.18]}
        scale={[0.48, 0.16, 0.24]}
        castShadow
      >
        <sphereGeometry args={[1, 22, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>

      {/* Loose face-framing temple wisps / tendrils flanking ears (joined cleanly) */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.65, 0.09, 0.27]}
            rotation={[0.22, side * 0.18, side * 0.14]}
            scale={[0.072, 0.24, 0.088]}
            castShadow
          >
            <sphereGeometry args={[1, 14, 14]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
          {/* Overlapping gently-curved lower tendril continuing smoothly from upper strand */}
          <mesh
            position={[side * 0.64, -0.09, 0.31]}
            rotation={[0.28, side * 0.12, side * -0.14]}
            scale={[0.058, 0.18, 0.068]}
            castShadow
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
          {/* Soft wispy back strand tucked smoothly behind ear */}
          <mesh
            position={[side * 0.6, -0.12, -0.1]}
            rotation={[-0.2, side * -0.2, side * 0.22]}
            scale={[0.062, 0.16, 0.068]}
          >
            <sphereGeometry args={[1, 10, 10]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        </group>
      ))}

      {/* Cute soft cream scrunchie / hair tie at base of bun */}
      <mesh position={[0, 0.66, -0.26]} rotation={[Math.PI / 2 - 0.36, 0, 0]} castShadow>
        <torusGeometry args={[0.25, 0.068, 14, 28]} />
        <meshStandardMaterial color={scrunchieColor} roughness={0.78} />
      </mesh>

      {/* Messy bun cluster perched high & slightly back */}
      <group position={[0, 0.85, -0.34]} rotation={[-0.36, 0, 0]}>
        {/* Main plump bun core */}
        <mesh scale={[0.37, 0.32, 0.35]} castShadow receiveShadow>
          <sphereGeometry args={[1, 28, 22]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>

        {/* Overlapping twisted hair coils creating organic messy-bun volume */}
        <mesh
          position={[-0.2, 0.09, 0.12]}
          rotation={[0.4, 0.5, 0.65]}
          scale={[0.22, 0.16, 0.24]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[0.22, 0.06, 0.1]}
          rotation={[0.2, -0.4, -0.58]}
          scale={[0.21, 0.17, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[0.04, 0.18, -0.06]}
          rotation={[-0.2, 0.3, 0.2]}
          scale={[0.26, 0.18, 0.23]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[-0.14, -0.02, -0.2]}
          rotation={[-0.5, -0.3, 0.35]}
          scale={[0.22, 0.17, 0.21]}
          castShadow
        >
          <sphereGeometry args={[1, 18, 14]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[0.16, 0.0, -0.18]}
          rotation={[-0.4, 0.4, -0.3]}
          scale={[0.2, 0.16, 0.2]}
          castShadow
        >
          <sphereGeometry args={[1, 18, 14]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>

        {/* Jaunty stray messy-bun wisps poking gently outward */}
        <mesh
          position={[-0.31, 0.22, -0.04]}
          rotation={[0.2, 0.3, 0.88]}
          castShadow
        >
          <coneGeometry args={[0.068, 0.26, 12]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[0.28, 0.25, 0.06]}
          rotation={[0.35, -0.25, -0.78]}
          castShadow
        >
          <coneGeometry args={[0.062, 0.24, 12]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[0.05, 0.22, -0.28]}
          rotation={[-0.95, 0.15, -0.22]}
          castShadow
        >
          <coneGeometry args={[0.06, 0.25, 12]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
      </group>

      {/* Small gold hair clip tucked neatly on side above temple */}
      <mesh position={[0.45, 0.48, 0.39]} rotation={[0.18, 0.65, -0.45]}>
        <boxGeometry args={[0.16, 0.032, 0.025]} />
        <meshStandardMaterial color={GOLD_COLOR} roughness={0.28} metalness={0.78} />
      </mesh>
    </group>
  );
};

/**
 * Stylized adult chibi teacher character standing ~5.12 world units to head crown
 * (~5.5 including messy bun) — about twice as tall as a scale 0.84 student (~2.5).
 * Features brown hair in a messy bun, office-casual open blazer over a tucked cream
 * blouse, tailored slacks with belt, loafers, and shared dynamic eyelids.
 */
export const TeacherCharacter: React.FC<TeacherCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  eyeScale = 1,
  mouthShape = 'smile',
  headTilt = 0,
  idleBounce = true,
  bounceSpeed = 0.78,
  bounceAmplitude = 0.04,
  skinColor = '#f2ccb0',
  blushColor = '#f28b92',
  eyeColor = '#2fa36b',
  hairColor = '#5a3825',
  scrunchieColor = '#e6cfb1',
  blazerColor = '#2e3e58',
  blouseColor = '#f8f1e6',
  pantsColor = '#4a4e58',
  beltColor = '#8a5a32',
  shoeColor = '#3b2a22',
  showEyelashes = true,
  eyelidClose = 0,
  squint = 0,
  upperLid,
  lowerLid,
  autoBlink = true,
  blinkSeed = 3,
  bloodshot = false,
  bloodshotSeed = 11,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blinkAmount = autoBlink ? computeAutoBlink(frame, fps, blinkSeed, 3.6) : 0;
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
    ? Math.sin((t - 0.18) * Math.PI * 2) * bounceAmplitude * 0.85
    : 0;

  const idleHeadNod = idleBounce ? Math.sin(t * Math.PI * 2 - 0.25) * 0.02 : 0;
  const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  // Tailored slacks stretch smoothly from ankle cuff (0.31) to pelvis (2.06 + idleY)
  const legBottomY = 0.31;
  const legTopY = 2.06 + idleY;
  const legHeight = legTopY - legBottomY;
  const legCenterY = legBottomY + legHeight / 2;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Grounded office-casual leather loafers (sole bottom flush at y = 0) */}
      <group position={[0, 0.095, 0.04]}>
        {[-0.2, 0.2].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            {/* Loafer upper */}
            <mesh position={[0, 0.025, 0.06]} scale={[0.145, 0.098, 0.245]} castShadow receiveShadow>
              <sphereGeometry args={[1, 22, 16]} />
              <meshPhysicalMaterial
                color={shoeColor}
                roughness={0.34}
                metalness={0.05}
                clearcoat={0.35}
              />
            </mesh>
            {/* Subtle block heel & sole */}
            <mesh position={[0, -0.055, 0.055]} scale={[0.148, 0.04, 0.248]} castShadow receiveShadow>
              <sphereGeometry args={[1, 20, 12]} />
              <meshStandardMaterial color="#251a15" roughness={0.55} />
            </mesh>
            {/* Tiny gold loafer horsebit accent */}
            <mesh position={[0, 0.09, 0.12]}>
              <boxGeometry args={[0.12, 0.02, 0.03]} />
              <meshStandardMaterial color={GOLD_COLOR} roughness={0.28} metalness={0.8} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Skin ankles peeking between ankle slacks and loafers */}
      {[-0.2, 0.2].map((x) => (
        <mesh key={x} position={[x, 0.23, 0.01]} castShadow receiveShadow>
          <cylinderGeometry args={[0.096, 0.09, 0.24, 16]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
          />
        </mesh>
      ))}

      {/* Tailored ankle-length office trousers */}
      {[-0.2, 0.2].map((x) => (
        <group key={x} position={[x, 0, 0.01]}>
          <mesh position={[0, legCenterY, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.185, 0.118, legHeight, 24]} />
            <meshPhysicalMaterial
              color={pantsColor}
              roughness={0.62}
              metalness={0.02}
              clearcoat={0.06}
            />
          </mesh>
          {/* Crisp trouser hem cuff */}
          <mesh position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.116, 0.024, 12, 22]} />
            <meshStandardMaterial color={pantsColor} roughness={0.66} />
          </mesh>
        </group>
      ))}

      {/* Upper body assembly with gentle idle breathing bounce */}
      <group position={[0, idleY, 0]} scale={[scaleXZ, scaleY, scaleXZ]}>
        {/* Tailored hips / upper trousers */}
        <mesh position={[0, 2.04, 0.01]} scale={[0.42, 0.34, 0.32]} castShadow receiveShadow>
          <sphereGeometry args={[1, 28, 22]} />
          <meshPhysicalMaterial color={pantsColor} roughness={0.62} clearcoat={0.06} />
        </mesh>

        {/* Waistband / slim brown leather belt */}
        <mesh position={[0, 2.34, 0.01]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.8, 1]} castShadow>
          <torusGeometry args={[0.355, 0.036, 12, 32]} />
          <meshStandardMaterial color={beltColor} roughness={0.46} />
        </mesh>
        {/* Gold belt buckle */}
        <mesh position={[0, 2.34, 0.325]}>
          <boxGeometry args={[0.115, 0.088, 0.035]} />
          <meshStandardMaterial color={GOLD_COLOR} roughness={0.28} metalness={0.82} />
        </mesh>

        {/* Tucked cream blouse torso */}
        <mesh position={[0, 2.94, 0.01]} scale={[1.06, 1.0, 0.8]} castShadow receiveShadow>
          <capsuleGeometry args={[0.355, 0.62, 16, 30]} />
          <meshPhysicalMaterial
            color={blouseColor}
            roughness={0.56}
            metalness={0.02}
            clearcoat={0.08}
          />
        </mesh>

        {/* Delicate gold pendant necklace hugging blouse front */}
        <mesh position={[0, 3.37, 0.16]} rotation={[Math.PI / 2 + 0.56, 0, 0]}>
          <torusGeometry args={[0.175, 0.011, 8, 24, Math.PI]} />
          <meshStandardMaterial color={GOLD_COLOR} roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh position={[0, 3.27, 0.308]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color={GOLD_COLOR} roughness={0.22} metalness={0.88} />
        </mesh>

        {/* Open Tailored Blazer — back shell & smooth hip flare */}
        <mesh position={[0, 2.86, -0.075]} scale={[1.18, 1.04, 0.78]} castShadow receiveShadow>
          <capsuleGeometry args={[0.37, 0.68, 16, 28]} />
          <meshPhysicalMaterial
            color={blazerColor}
            roughness={0.58}
            metalness={0.02}
            clearcoat={0.1}
          />
        </mesh>
        {/* Blazer shoulder yoke smoothing top silhouette cleanly across shoulders */}
        <mesh position={[0, 3.31, -0.02]} scale={[0.45, 0.15, 0.27]} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 18]} />
          <meshPhysicalMaterial color={blazerColor} roughness={0.58} clearcoat={0.1} />
        </mesh>
        {/* Tailored blazer hip flare skirt */}
        <mesh position={[0, 2.26, -0.05]} scale={[0.46, 0.28, 0.34]} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 18]} />
          <meshPhysicalMaterial color={blazerColor} roughness={0.58} clearcoat={0.1} />
        </mesh>

        {/* Left & right tailored open front blazer flaps flanking blouse & belt */}
        {([-1, 1] as const).map((side) => (
          <group key={side}>
            {/* Contoured front blazer panel hugging the torso cleanly */}
            <mesh
              position={[side * 0.275, 2.82, 0.085]}
              rotation={[0.02, side * -0.14, 0]}
              scale={[0.21, 0.57, 0.24]}
              castShadow
              receiveShadow
            >
              <capsuleGeometry args={[0.92, 0.52, 12, 20]} />
              <meshPhysicalMaterial color={blazerColor} roughness={0.58} clearcoat={0.1} />
            </mesh>
            {/* Flat folded notched lapel lying cleanly on top of upper blouse */}
            <mesh
              position={[side * 0.175, 3.21, 0.282]}
              rotation={[-0.14, side * 0.22, side * -0.34]}
              castShadow
            >
              <boxGeometry args={[0.128, 0.36, 0.036]} />
              <meshPhysicalMaterial color={blazerColor} roughness={0.52} clearcoat={0.14} />
            </mesh>
            {/* Gold blazer button centered on the lower front panel */}
            <mesh position={[side * 0.255, 2.58, 0.298]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.022, 14]} />
              <meshStandardMaterial color={GOLD_COLOR} roughness={0.28} metalness={0.82} />
            </mesh>
          </group>
        ))}

        {/* Sleek tailored collar band hugging closely behind the neck */}
        <mesh position={[0, 3.49, -0.02]} rotation={[Math.PI / 2 - 0.14, 0, Math.PI * 0.96]} castShadow>
          <torusGeometry args={[0.215, 0.038, 12, 26, Math.PI * 1.08]} />
          <meshPhysicalMaterial color={blazerColor} roughness={0.56} clearcoat={0.1} />
        </mesh>

        {/* Left & right floating vinyl-toy sphere hands */}
        <mesh
          position={[-0.72, 2.72 + leftHandBob, 0.18]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.155, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
            clearcoatRoughness={0.42}
          />
        </mesh>
        <mesh
          position={[0.72, 2.72 + rightHandBob, 0.18]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.155, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
            clearcoatRoughness={0.42}
          />
        </mesh>

        {/* Slender neck */}
        <mesh position={[0, 3.63, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.145, 0.16, 0.34, 20]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
          />
        </mesh>

        {/* Adult-chibi head pivoting from neck base (head center y = 4.40, skull top y = 5.12) */}
        <group
          position={[0, 3.74, 0]}
          rotation={[tiltX + idleHeadNod, tiltY, tiltZ]}
        >
          <group position={[0, 0.66, 0]}>
            {/* Main vinyl head sphere */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[HEAD_RADIUS, 48, 48]} />
              <meshPhysicalMaterial
                color={skinColor}
                roughness={0.44}
                metalness={0.02}
                clearcoat={0.14}
                clearcoatRoughness={0.42}
              />
            </mesh>

            {/* Brown hair put up in a messy bun */}
            <MessyBunHair hairColor={hairColor} scrunchieColor={scrunchieColor} />

            {/* Ears + tiny gold stud earrings */}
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
                    roughness={0.44}
                    metalness={0.02}
                    clearcoat={0.14}
                  />
                </mesh>
                <mesh position={[side * 0.02, -0.075, 0.08]}>
                  <sphereGeometry args={[0.032, 12, 12]} />
                  <meshStandardMaterial color={GOLD_COLOR} roughness={0.22} metalness={0.85} />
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

            {/* Rosy blush cheeks */}
            {([-1, 1] as const).map((side) => (
              <HeadSurfaceAnchor
                key={side}
                yaw={side * 0.6}
                pitch={0.27}
                radius={HEAD_RADIUS - 0.008}
              >
                <mesh scale={[0.095, 0.048, 0.018]}>
                  <sphereGeometry args={[1, 18, 14]} />
                  <meshStandardMaterial
                    color={blushColor}
                    roughness={0.65}
                    transparent
                    opacity={0.48}
                  />
                </mesh>
              </HeadSurfaceAnchor>
            ))}

            {/* Expressive mouth */}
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
