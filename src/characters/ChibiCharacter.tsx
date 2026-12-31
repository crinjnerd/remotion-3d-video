import React, { useEffect, useMemo } from 'react';
import { Color } from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { computeAutoBlink, createBloodshotScleraTexture } from './eyeTextures';
import { HairStyleMesh, type HairStyle } from './HairStyles';

export type MouthShape = 'open-oval' | 'smile' | 'flat' | 'wide-thin-smile';
export type OutfitStyle = 'hoodie' | 'shirt';

export const SKIN_TONES = {
  fair: { skin: '#fde1cf', blush: '#ff9aa2' },
  light: { skin: '#f2ccb0', blush: '#f28b92' },
  eastAsian: { skin: '#ecd0b4', blush: '#ef9398' },
  tan: { skin: '#d69f76', blush: '#dd7878' },
  brown: { skin: '#9e6545', blush: '#c45f64' },
  deep: { skin: '#6b422d', blush: '#9c4c50' },
} as const;

export const EYE_COLORS = {
  blue: '#2b82e8',
  skyBlue: '#46a6ff',
  green: '#2fa36b',
  teal: '#22a6b3',
  amber: '#d98b2e',
  hazel: '#8c6239',
  brown: '#5f371e',
  violet: '#8b5ce6',
} as const;

export interface ChibiCharacterProps {
  /** World-space position of the character's feet origin */
  position?: [number, number, number];
  /** World-space rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1) */
  scale?: number;
  /** Eye size multiplier for reactions, e.g. 1.0 normal, 1.28 shocked (default: 1) */
  eyeScale?: number;
  /** Expression shape for the mouth (default: 'smile') */
  mouthShape?: MouthShape;
  /**
   * Head tilt in radians.
   * Pass a single number for Z-axis roll tilt, or [pitchX, yawY, rollZ].
   */
  headTilt?: number | [number, number, number];
  /** Enable subtle deterministic frame-driven idle bounce (default: true) */
  idleBounce?: boolean;
  /** Bounce speed multiplier in cycles per second (default: 1.0) */
  bounceSpeed?: number;
  /** Vertical bounce height in world units (default: 0.055) */
  bounceAmplitude?: number;
  /** Torso outfit style: 'hoodie' or clean normal 'shirt' (default: 'hoodie') */
  outfit?: OutfitStyle;
  /** Primary hoodie/shirt vinyl color (default: '#ff6b6b') */
  hoodieColor?: string;
  /** Skin vinyl color for head and floating hands (default: '#f6d4bc') */
  skinColor?: string;
  /** Accent color for drawstrings and shoe soles (default: '#fff4ec') */
  accentColor?: string;
  /** Shoe upper color (default: '#2d3142') */
  shoeColor?: string;
  /** Pants/leg color (default: '#33415c') */
  pantsColor?: string;
  /** Iris color for the cartoon chibi eyes (default: '#2b82e8') */
  eyeColor?: string;
  /** Hair vinyl color (default: '#4a3122') */
  hairColor?: string;
  /** Accent color for hair clips / scrunchies on girl hairstyles (default: '#ff7eb6') */
  hairAccentColor?: string;
  /** Sculpted hairstyle preset (default: 'boy-swept') */
  hairStyle?: HairStyle;
  /** Toggle sculpted hair on/off (default: true) */
  showHair?: boolean;
  /** Toggle cute flared cartoon eyelashes on upper outer eye corners (default: false) */
  showEyelashes?: boolean;
  /** Cheek blush color (default: '#ff9aa2') */
  blushColor?: string;
  /** Upper eyelid blink closure from 0 (open) to 1 (fully closed) (default: 0) */
  eyelidClose?: number;
  /** Symmetric squint amount from 0 (relaxed) to 1 (tight squint) (default: 0) */
  squint?: number;
  /** Optional direct override for upper eyelid closure 0..1 */
  upperLid?: number;
  /** Optional direct override for lower eyelid raise 0..1 */
  lowerLid?: number;
  /** Enable deterministic frame-driven periodic blinking (default: false) */
  autoBlink?: boolean;
  /** Seed offset for deterministic autoBlink timing (default: 0) */
  blinkSeed?: number;
  /** Allergic/bloodshot eyes: boolean or 0..1 intensity (default: false) */
  bloodshot?: boolean | number;
  /** Deterministic seed for branching bloodshot vein patterns (default: 7) */
  bloodshotSeed?: number;
}

const HEAD_RADIUS = 0.82;
const INK_COLOR = '#18141c';
const PUPIL_COLOR = '#07090f';
const BODY_Y_OFFSET = 0.22;

interface SurfaceAnchorProps {
  yaw: number;
  pitch: number;
  radius: number;
  children: React.ReactNode;
}

/**
 * Places children flush and perpendicular to the front hemisphere of the head
 * using nested Y (yaw) -> X (pitch) rotations around the head center.
 */
export const HeadSurfaceAnchor: React.FC<SurfaceAnchorProps> = ({
  yaw,
  pitch,
  radius,
  children,
}) => (
  <group rotation={[0, yaw, 0]}>
    <group rotation={[pitch, 0, 0]}>
      <group position={[0, 0, radius]}>{children}</group>
    </group>
  </group>
);

interface EyeProps {
  eyeScale: number;
  irisColor: string;
  side: -1 | 1;
  showEyelashes: boolean;
  skinColor: string;
  upperLid: number;
  lowerLid: number;
  bloodshot: number;
  bloodshotSeed: number;
}

/**
 * Circular cartoon chibi eye with enlarged iris, harmonious limbal ring & inner glow
 * derived automatically from irisColor, larger glossy dark pupil, triple twinkling
 * catchlights, optional flared eyelashes, dynamic hinged upper & lower eyelids
 * (blink + squint), and optional bloodshot/allergic sclera veins with puffy rosy lids.
 */
export const GlossyBlueEye: React.FC<EyeProps> = ({
  eyeScale,
  irisColor,
  side,
  showEyelashes,
  skinColor,
  upperLid,
  lowerLid,
  bloodshot,
  bloodshotSeed,
}) => {
  const safeScale = Math.max(0.25, eyeScale);
  const zOffset = (safeScale - 1) * 0.032;
  const clampedUpper = Math.max(0, Math.min(1, upperLid));
  const clampedLower = Math.max(0, Math.min(1, lowerLid));
  const clampedBloodshot = Math.max(0, Math.min(1, bloodshot));

  const { ringHex, glowHex, lidHex, puffHex } = useMemo(() => {
    const base = new Color(irisColor);
    const ring = base.clone().multiplyScalar(0.38);
    const glow = base.clone().lerp(new Color('#ffffff'), 0.52);
    const skin = new Color(skinColor);
    const lid = skin.clone().lerp(new Color('#dc7882'), clampedBloodshot * 0.42);
    const puff = skin.clone().lerp(new Color('#c85a68'), 0.25 + clampedBloodshot * 0.35);
    return {
      ringHex: `#${ring.getHexString()}`,
      glowHex: `#${glow.getHexString()}`,
      lidHex: `#${lid.getHexString()}`,
      puffHex: `#${puff.getHexString()}`,
    };
  }, [irisColor, skinColor, clampedBloodshot]);

  const bloodshotTex = useMemo(() => {
    if (clampedBloodshot <= 0.01) return null;
    return createBloodshotScleraTexture(clampedBloodshot, bloodshotSeed + (side > 0 ? 5.3 : 0));
  }, [clampedBloodshot, bloodshotSeed, side]);

  useEffect(() => {
    return () => {
      bloodshotTex?.dispose();
    };
  }, [bloodshotTex]);

  // Expose slightly more white sclera when bloodshot so red veins & pink corners pop
  const irisGroupScale = 1 - clampedBloodshot * 0.14;

  // Map 0..1 lid closures onto the hinged spherical-shell eyelid angles
  // Upper hemisphere (+Y): -0.44*PI = wide open, 0 = half closed, +0.44*PI = sealed shut
  // Lower hemisphere (-Y): +0.44*PI = wide open, 0 = half closed, -0.44*PI = sealed shut
  const upperRx = -Math.PI * 0.44 + clampedUpper * Math.PI * 0.86;
  const lowerRx = Math.PI * 0.44 - clampedLower * Math.PI * 0.86;

  // Hide lower-lid seam once upper lid is essentially blinked shut for a crisp single lash arc
  const upperActive = clampedUpper > 0.015;
  const lowerActive = clampedLower > 0.015 && clampedUpper < 0.82;

  return (
    <group position={[0, 0, zOffset]} scale={[safeScale, safeScale, safeScale]}>
      {/* Circular crisp white sclera (front hemisphere when bloodshot for exact UV alignment) */}
      <mesh scale={[0.19, 0.194, 0.072]} castShadow={false}>
        {bloodshotTex ? (
          <sphereGeometry args={[1, 36, 28, 0, Math.PI, 0, Math.PI]} />
        ) : (
          <sphereGeometry args={[1, 32, 32]} />
        )}
        <meshPhysicalMaterial
          color={bloodshotTex ? '#ffffff' : '#fcfdff'}
          map={bloodshotTex ?? undefined}
          roughness={bloodshotTex ? 0.07 : 0.14}
          metalness={0.02}
          clearcoat={bloodshotTex ? 1.0 : 0.65}
          clearcoatRoughness={bloodshotTex ? 0.05 : 0.1}
        />
      </mesh>

      {/* Subtle dark back-cap when using front-hemisphere sclera */}
      {bloodshotTex && (
        <mesh scale={[0.189, 0.193, 0.068]} rotation={[0, Math.PI, 0]} castShadow={false}>
          <sphereGeometry args={[1, 20, 16, 0, Math.PI, 0, Math.PI]} />
          <meshStandardMaterial color="#f5e6e8" roughness={0.25} />
        </mesh>
      )}

      {/* Iris, pupil, lower glow & catchlights */}
      <group scale={[irisGroupScale, irisGroupScale, 1]}>
        {/* Enlarged deep limbal ring matching the iris hue */}
        <mesh position={[0, -0.003, 0.036]} scale={[0.156, 0.16, 0.044]}>
          <sphereGeometry args={[1, 30, 30]} />
          <meshPhysicalMaterial
            color={ringHex}
            roughness={0.12}
            metalness={0.04}
            clearcoat={0.9}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Enlarged vibrant iris */}
        <mesh position={[0, -0.003, 0.042]} scale={[0.143, 0.147, 0.048]}>
          <sphereGeometry args={[1, 30, 30]} />
          <meshPhysicalMaterial
            color={irisColor}
            roughness={0.1}
            metalness={0.04}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Soft harmonious lower inner glow inside the iris */}
        <mesh position={[0, -0.066, 0.056]} scale={[0.098, 0.052, 0.038]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshBasicMaterial
            color={glowHex}
            transparent
            opacity={0.76}
            toneMapped={false}
          />
        </mesh>

        {/* Larger glossy dark pupil centered in the iris */}
        <mesh position={[0, -0.001, 0.062]} scale={[0.098, 0.101, 0.04]}>
          <sphereGeometry args={[1, 28, 28]} />
          <meshPhysicalMaterial
            color={PUPIL_COLOR}
            roughness={0.03}
            metalness={0.08}
            clearcoat={1.0}
            clearcoatRoughness={0.02}
          />
        </mesh>

        {/* Primary white specular catchlight (upper-left twinkle) */}
        <mesh position={[-0.056, 0.066, 0.098]} scale={[1, 1.02, 0.4]}>
          <sphereGeometry args={[0.044, 18, 18]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>

        {/* Secondary white iris twinkle (lower-right) */}
        <mesh position={[0.058, -0.06, 0.096]} scale={[1, 1, 0.4]}>
          <sphereGeometry args={[0.024, 14, 14]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>

        {/* Tiny sparkle glint near upper-right edge of iris */}
        <mesh position={[0.072, 0.042, 0.094]} scale={[1, 1, 0.4]}>
          <sphereGeometry args={[0.013, 12, 12]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      {/* Dynamic hinged UPPER eyelid shell (clears catchlights at z <= 0.116) */}
      <group scale={[0.206, 0.21, 0.128]}>
        <group rotation={[upperRx, 0, 0]}>
          {upperActive && (
            <mesh castShadow={false}>
              <sphereGeometry args={[1, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial
                color={lidHex}
                roughness={0.44}
                metalness={0.02}
                clearcoat={0.14}
                clearcoatRoughness={0.42}
              />
            </mesh>
          )}
          {/* Upper ink lash rim riding right along the eyelid's front edge */}
          <mesh rotation={[Math.PI / 2, 0, Math.PI * 0.06]}>
            <torusGeometry
              args={[1.0, showEyelashes ? 0.092 : 0.068, 10, 28, Math.PI * 0.88]}
            />
            <meshStandardMaterial color={INK_COLOR} roughness={0.42} />
          </mesh>
        </group>
      </group>

      {/* Optional flared cartoon eyelashes attached smoothly to upper eyelid angle */}
      {showEyelashes && (
        <group rotation={[upperRx * 0.82, 0, 0]}>
          <group position={[0, Math.sin(-upperRx * 0.18) * 0.02, 0.05]}>
            <mesh
              position={[side * 0.185, 0.095, 0]}
              rotation={[0, 0, side * -0.95]}
            >
              <capsuleGeometry args={[0.014, 0.08, 6, 10]} />
              <meshStandardMaterial color={INK_COLOR} roughness={0.42} />
            </mesh>
            <mesh
              position={[side * 0.205, 0.038, -0.002]}
              rotation={[0, 0, side * -1.28]}
            >
              <capsuleGeometry args={[0.012, 0.068, 6, 10]} />
              <meshStandardMaterial color={INK_COLOR} roughness={0.42} />
            </mesh>
            <mesh
              position={[side * 0.148, 0.145, 0]}
              rotation={[0, 0, side * -0.62]}
            >
              <capsuleGeometry args={[0.011, 0.056, 6, 10]} />
              <meshStandardMaterial color={INK_COLOR} roughness={0.42} />
            </mesh>
          </group>
        </group>
      )}

      {/* Dynamic hinged LOWER eyelid shell for expressive squinting */}
      {lowerActive && (
        <group scale={[0.206, 0.21, 0.125]}>
          <group rotation={[lowerRx, 0, 0]}>
            <mesh castShadow={false}>
              <sphereGeometry
                args={[1, 32, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]}
              />
              <meshPhysicalMaterial
                color={lidHex}
                roughness={0.44}
                metalness={0.02}
                clearcoat={0.14}
                clearcoatRoughness={0.42}
              />
            </mesh>
            {/* Subtle rosy/shadowed lower eyelid edge rim so squints read crisply */}
            <mesh rotation={[Math.PI / 2, 0, Math.PI * 0.12]}>
              <torusGeometry args={[1.0, 0.042, 8, 24, Math.PI * 0.76]} />
              <meshStandardMaterial color={puffHex} roughness={0.55} />
            </mesh>
          </group>
        </group>
      )}

      {/* Subtle puffy allergic under-eye bag / irritated crease tucked tightly beneath eye */}
      {clampedBloodshot > 0.2 && (
        <mesh position={[0, -0.02, 0.044]} rotation={[0, 0, -Math.PI * 0.8]}>
          <torusGeometry args={[0.194, 0.01 * clampedBloodshot + 0.004, 8, 24, Math.PI * 0.6]} />
          <meshStandardMaterial
            color={puffHex}
            roughness={0.62}
            transparent
            opacity={0.32 * clampedBloodshot}
          />
        </mesh>
      )}
    </group>
  );
};

interface MouthProps {
  shape: MouthShape;
}

export const Mouth: React.FC<MouthProps> = ({ shape }) => {
  if (shape === 'open-oval') {
    return (
      <group position={[0, -0.015, 0.014]}>
        {/* Dark mouth rim/cavity */}
        <mesh scale={[0.095, 0.118, 0.036]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#2a121f" roughness={0.65} />
        </mesh>
        {/* Subtle inner tongue */}
        <mesh position={[0, -0.042, 0.012]} scale={[0.062, 0.048, 0.026]}>
          <sphereGeometry args={[1, 18, 18]} />
          <meshStandardMaterial color="#f27d8a" roughness={0.5} />
        </mesh>
      </group>
    );
  }

  if (shape === 'flat') {
    return (
      <group position={[0, 0, 0.018]} rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <capsuleGeometry args={[0.021, 0.14, 10, 18]} />
          <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
        </mesh>
      </group>
    );
  }

  if (shape === 'wide-thin-smile') {
    const wideRadius = 0.28;
    const thinTube = 0.012;
    const wideArc = Math.PI * 0.42;
    const endX = wideRadius * Math.sin(wideArc / 2);
    const endY = -wideRadius * Math.cos(wideArc / 2);

    return (
      <group position={[0, wideRadius * 0.88, 0.018]}>
        <mesh rotation={[0, 0, -(Math.PI / 2 + wideArc / 2)]}>
          <torusGeometry args={[wideRadius, thinTube, 12, 36, wideArc]} />
          <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
        </mesh>
        <mesh position={[-endX, endY, 0]}>
          <sphereGeometry args={[thinTube, 10, 10]} />
          <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
        </mesh>
        <mesh position={[endX, endY, 0]}>
          <sphereGeometry args={[thinTube, 10, 10]} />
          <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
        </mesh>
      </group>
    );
  }

  // Default: 'smile'
  const smileRadius = 0.095;
  const tubeRadius = 0.02;
  const arc = Math.PI * 0.72;
  const endX = smileRadius * Math.sin(arc / 2);
  const endY = -smileRadius * Math.cos(arc / 2);

  return (
    <group position={[0, smileRadius * 0.62, 0.018]}>
      <mesh rotation={[0, 0, -(Math.PI / 2 + arc / 2)]}>
        <torusGeometry args={[smileRadius, tubeRadius, 14, 28, arc]} />
        <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
      </mesh>
      {/* Rounded end caps */}
      <mesh position={[-endX, endY, 0]}>
        <sphereGeometry args={[tubeRadius, 12, 12]} />
        <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
      </mesh>
      <mesh position={[endX, endY, 0]}>
        <sphereGeometry args={[tubeRadius, 12, 12]} />
        <meshStandardMaterial color={INK_COLOR} roughness={0.45} />
      </mesh>
    </group>
  );
};

/**
 * Stylized chibi vinyl-toy 3D character with modular boy/girl hairstyles,
 * circular eyes with enlarged blue irises, pupils, twinkling catchlights,
 * optional eyelashes, hoodie or clean normal shirt, proper stubby cartoon legs,
 * and floating sphere hands.
 * All animation is driven deterministically by Remotion's useCurrentFrame().
 */
export const ChibiCharacter: React.FC<ChibiCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  eyeScale = 1,
  mouthShape = 'smile',
  headTilt = 0,
  idleBounce = true,
  bounceSpeed = 1.0,
  bounceAmplitude = 0.055,
  outfit = 'hoodie',
  hoodieColor = '#ff6b6b',
  skinColor = '#ffe0c9',
  accentColor = '#fff4ec',
  shoeColor = '#2d3142',
  pantsColor = '#33415c',
  eyeColor = '#2b82e8',
  hairColor = '#4a3122',
  hairAccentColor = '#ff7eb6',
  hairStyle = 'boy-swept',
  showHair = true,
  showEyelashes = false,
  blushColor = '#ff9aa2',
  eyelidClose = 0,
  squint = 0,
  upperLid,
  lowerLid,
  autoBlink = false,
  blinkSeed = 0,
  bloodshot = false,
  bloodshotSeed = 7,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blinkAmount = autoBlink ? computeAutoBlink(frame, fps, blinkSeed) : 0;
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
  const squashFactor = idleBounce ? bouncePhase * 0.015 : 0;
  const scaleY = 1 + squashFactor;
  const scaleXZ = 1 - squashFactor * 0.5;

  const leftHandBob = idleBounce
    ? Math.sin((t - 0.14) * Math.PI * 2) * bounceAmplitude * 0.9
    : 0;
  const rightHandBob = idleBounce
    ? Math.sin((t - 0.18) * Math.PI * 2) * bounceAmplitude * 0.9
    : 0;

  const idleHeadNod = idleBounce ? Math.sin(t * Math.PI * 2 - 0.3) * 0.025 : 0;
  const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  // Legs span continuously from inside shoes (y = 0.16) up to pelvis (y = 0.62 + idleY)
  const legBottomY = 0.16;
  const legTopY = 0.62 + idleY;
  const legHeight = legTopY - legBottomY;
  const legCenterY = legBottomY + legHeight / 2;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Grounded stubby vinyl sneakers (sole bottom rests flush at y = 0) */}
      <group position={[0, 0.103, 0.04]}>
        {[-0.21, 0.21].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            {/* Sneaker upper */}
            <mesh position={[0, 0.02, 0.05]} scale={[0.172, 0.125, 0.25]} castShadow receiveShadow>
              <sphereGeometry args={[1, 22, 18]} />
              <meshPhysicalMaterial
                color={shoeColor}
                roughness={0.42}
                metalness={0.04}
                clearcoat={0.22}
                clearcoatRoughness={0.4}
              />
            </mesh>
            {/* White toe cap accent */}
            <mesh position={[0, -0.012, 0.212]} scale={[0.132, 0.062, 0.105]} castShadow>
              <sphereGeometry args={[1, 20, 14]} />
              <meshStandardMaterial color={accentColor} roughness={0.55} />
            </mesh>
            {/* Sneaker ankle collar */}
            <mesh position={[0, 0.095, -0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[0.112, 0.032, 12, 22]} />
              <meshStandardMaterial color={accentColor} roughness={0.58} />
            </mesh>
            {/* White sole rim */}
            <mesh position={[0, -0.055, 0.05]} scale={[0.18, 0.048, 0.258]} castShadow receiveShadow>
              <sphereGeometry args={[1, 22, 14]} />
              <meshStandardMaterial color={accentColor} roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Proper stubby cartoon chibi legs connecting shoes up into pelvis/shorts */}
      {[-0.21, 0.21].map((x) => (
        <group key={x} position={[x, 0, 0.01]}>
          <mesh position={[0, legCenterY, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.15, 0.122, legHeight, 22]} />
            <meshPhysicalMaterial
              color={pantsColor}
              roughness={0.58}
              metalness={0.02}
              clearcoat={0.08}
            />
          </mesh>
          <mesh position={[0, 0.225, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <torusGeometry args={[0.12, 0.03, 12, 22]} />
            <meshStandardMaterial color="#4a5b7a" roughness={0.68} />
          </mesh>
        </group>
      ))}

      {/* Upper body assembly with idle bounce */}
      <group position={[0, idleY, 0]} scale={[scaleXZ, scaleY, scaleXZ]}>
        {/* Rounded capsule torso (hoodie OR clean normal shirt) */}
        <group position={[0, 0.72 + BODY_Y_OFFSET, 0]}>
          <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
            <capsuleGeometry args={[0.4, 0.26, 16, 32]} />
            <meshPhysicalMaterial
              color={hoodieColor}
              roughness={0.5}
              metalness={0.02}
              clearcoat={0.14}
              clearcoatRoughness={0.48}
            />
          </mesh>

          {/* Rounded shorts/hips pelvis joining both chibi legs */}
          <mesh position={[0, -0.34, 0.01]} scale={[0.375, 0.22, 0.34]} castShadow receiveShadow>
            <sphereGeometry args={[1, 24, 18]} />
            <meshPhysicalMaterial
              color={pantsColor}
              roughness={0.58}
              metalness={0.02}
              clearcoat={0.08}
            />
          </mesh>

          {/* Bottom hem */}
          <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <torusGeometry args={[0.36, outfit === 'shirt' ? 0.052 : 0.072, 16, 32]} />
            <meshPhysicalMaterial
              color={hoodieColor}
              roughness={0.56}
              metalness={0.02}
              clearcoat={0.1}
            />
          </mesh>

          {outfit === 'hoodie' ? (
            <>
              {/* Front kangaroo pocket */}
              <mesh position={[0, -0.09, 0.32]} scale={[0.28, 0.135, 0.13]} castShadow receiveShadow>
                <sphereGeometry args={[1, 24, 18]} />
                <meshPhysicalMaterial
                  color={hoodieColor}
                  roughness={0.54}
                  metalness={0.02}
                  clearcoat={0.12}
                />
              </mesh>

              {/* Hoodie collar / cowl around neck */}
              <mesh
                position={[0, 0.42, -0.02]}
                rotation={[Math.PI / 2 - 0.12, 0, 0]}
                castShadow
                receiveShadow
              >
                <torusGeometry args={[0.34, 0.095, 16, 32]} />
                <meshPhysicalMaterial
                  color={hoodieColor}
                  roughness={0.52}
                  metalness={0.02}
                  clearcoat={0.14}
                />
              </mesh>

              {/* Draped hood resting behind the neck */}
              <mesh
                position={[0, 0.35, -0.34]}
                scale={[0.41, 0.25, 0.24]}
                rotation={[0.28, 0, 0]}
                castShadow
                receiveShadow
              >
                <sphereGeometry args={[1, 24, 18]} />
                <meshPhysicalMaterial
                  color={hoodieColor}
                  roughness={0.54}
                  metalness={0.02}
                  clearcoat={0.12}
                />
              </mesh>

              {/* Hoodie drawstrings & aglets */}
              {[-0.125, 0.125].map((x, idx) => (
                <group
                  key={x}
                  position={[x, 0.23, 0.425]}
                  rotation={[-0.16, 0, idx === 0 ? -0.05 : 0.05]}
                >
                  <mesh castShadow>
                    <capsuleGeometry args={[0.02, 0.19, 8, 12]} />
                    <meshStandardMaterial color={accentColor} roughness={0.6} />
                  </mesh>
                  <mesh position={[0, -0.118, 0]} castShadow>
                    <sphereGeometry args={[0.029, 14, 14]} />
                    <meshStandardMaterial color={accentColor} roughness={0.45} />
                  </mesh>
                </group>
              ))}
            </>
          ) : (
            /* Clean normal crew-neck t-shirt collar — no hood, no strings, no pocket */
            <mesh
              position={[0, 0.41, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
              receiveShadow
            >
              <torusGeometry args={[0.26, 0.048, 14, 28]} />
              <meshStandardMaterial color={accentColor} roughness={0.58} />
            </mesh>
          )}
        </group>

        {/* Left floating sphere hand */}
        <mesh
          position={[-0.68, 0.72 + BODY_Y_OFFSET + leftHandBob, 0.12]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.165, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
            clearcoatRoughness={0.42}
          />
        </mesh>

        {/* Right floating sphere hand */}
        <mesh
          position={[0.68, 0.72 + BODY_Y_OFFSET + rightHandBob, 0.12]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[0.165, 24, 24]} />
          <meshPhysicalMaterial
            color={skinColor}
            roughness={0.44}
            metalness={0.02}
            clearcoat={0.14}
            clearcoatRoughness={0.42}
          />
        </mesh>

        {/* Large spherical head pivoting from neck base */}
        <group
          position={[0, 1.16 + BODY_Y_OFFSET, 0]}
          rotation={[tiltX + idleHeadNod, tiltY, tiltZ]}
        >
          <group position={[0, HEAD_RADIUS - 0.06, 0]}>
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

            {/* Modular sculpted boy/girl hairstyle */}
            {showHair && (
              <HairStyleMesh
                style={hairStyle}
                color={hairColor}
                accentColor={hairAccentColor}
              />
            )}

            {/* Small rounded vinyl ears */}
            {[-1, 1].map((side) => (
              <HeadSurfaceAnchor
                key={side}
                yaw={side * (Math.PI / 2 - 0.08)}
                pitch={0.05}
                radius={HEAD_RADIUS - 0.06}
              >
                <mesh scale={[0.15, 0.18, 0.11]} castShadow receiveShadow>
                  <sphereGeometry args={[1, 20, 20]} />
                  <meshPhysicalMaterial
                    color={skinColor}
                    roughness={0.44}
                    metalness={0.02}
                    clearcoat={0.14}
                  />
                </mesh>
              </HeadSurfaceAnchor>
            ))}

            {/* Oversized circular cartoon eyes with dynamic eyelids & optional bloodshot veins */}
            <HeadSurfaceAnchor yaw={-0.36} pitch={0.02} radius={HEAD_RADIUS - 0.016}>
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
            </HeadSurfaceAnchor>
            <HeadSurfaceAnchor yaw={0.36} pitch={0.02} radius={HEAD_RADIUS - 0.016}>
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
            </HeadSurfaceAnchor>

            {/* Subtle rosy vinyl blush cheeks */}
            {[-1, 1].map((side) => (
              <HeadSurfaceAnchor
                key={side}
                yaw={side * 0.62}
                pitch={0.3}
                radius={HEAD_RADIUS - 0.008}
              >
                <mesh scale={[0.11, 0.058, 0.02]}>
                  <sphereGeometry args={[1, 18, 14]} />
                  <meshStandardMaterial
                    color={blushColor}
                    roughness={0.65}
                    transparent
                    opacity={0.55}
                  />
                </mesh>
              </HeadSurfaceAnchor>
            ))}

            {/* Expressive mouth */}
            <HeadSurfaceAnchor yaw={0} pitch={0.29} radius={HEAD_RADIUS - 0.004}>
              <Mouth shape={mouthShape} />
            </HeadSurfaceAnchor>
          </group>
        </group>
      </group>
    </group>
  );
};
