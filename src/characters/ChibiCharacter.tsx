import React, { useLayoutEffect, useMemo, useRef } from 'react';
import {
  Color,
  MeshPhysicalMaterial,
  TorusGeometry,
  type CanvasTexture,
  type Group,
  type Mesh,
} from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { computeAutoBlink, createBloodshotScleraTexture } from './eyeTextures';
import { HairStyleMesh, type HairStyle } from './HairStyles';
import { Headphones } from './Headphones';
import {
  getBasicMat,
  getEyePhysicalMat,
  getStandardMat,
  getTransparentStandardMat,
  SHARED_GEO,
} from './sharedResources';

export type MouthShape = 'open-oval' | 'smile' | 'flat' | 'wide-thin-smile' | 'pucker';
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
  /** Toggle chunky over-ear headphones on the head (default: false) */
  showHeadphones?: boolean;
  /** Over-ear headphone shell color (default: '#f1f5f9') */
  headphoneColor?: string;
  /** Over-ear headphone accent ring color (default: '#38bdf8') */
  headphoneAccentColor?: string;
  /** Local offset added to resting left hand position */
  leftHandOffset?: [number, number, number];
  /** Local offset added to resting right hand position */
  rightHandOffset?: [number, number, number];
  /** Local Euler rotation applied to left hand group */
  leftHandRotation?: [number, number, number];
  /** Local Euler rotation applied to right hand group */
  rightHandRotation?: [number, number, number];
  /** Props mounted inside the left hand group so they track hand movement */
  leftHandChildren?: React.ReactNode;
  /** Props mounted inside the right hand group so they track hand movement */
  rightHandChildren?: React.ReactNode;
  /** Accessories mounted inside the head sphere group so they track head tilt */
  headChildren?: React.ReactNode;
  /** Effects mounted inside the mouth surface anchor so they stay locked to lips */
  mouthChildren?: React.ReactNode;
  /** Cheek puff intensity 0..1 during breath hold (default: 0) */
  cheekPuff?: number;
  /** Subtle torso scale multiplier during inhale (default: 1) */
  chestScale?: number;
}

const HEAD_RADIUS = 0.82;
const INK_COLOR = '#18141c';
const PUPIL_COLOR = '#07090f';
const BODY_Y_OFFSET = 0.22;
const SIDES = [-1, 1] as const;

export interface EyeLidRefs {
  upperGroup: React.RefObject<Group | null>;
  upperShellMesh: React.RefObject<Mesh | null>;
  lashOuterGroup: React.RefObject<Group | null>;
  lashInnerGroup: React.RefObject<Group | null>;
  lowerGroup: React.RefObject<Group | null>;
}

export function applyEyeLidPose(
  refs: EyeLidRefs,
  upperLidVal: number,
  lowerLidVal: number
): void {
  const clampedUpper = Math.max(0, Math.min(1, upperLidVal));
  const clampedLower = Math.max(0, Math.min(1, lowerLidVal));
  const upperRx = -Math.PI * 0.46 + clampedUpper * Math.PI * 0.96;
  const lowerRx = Math.PI * 0.46 - clampedLower * Math.PI * 0.92;
  const upperActive = clampedUpper > 0.015;
  const lowerActive = clampedLower > 0.015;

  if (refs.upperGroup.current) {
    refs.upperGroup.current.rotation.x = upperRx;
  }
  if (refs.upperShellMesh.current) {
    refs.upperShellMesh.current.visible = upperActive;
  }
  if (refs.lashOuterGroup.current) {
    refs.lashOuterGroup.current.rotation.x = upperRx;
  }
  if (refs.lashInnerGroup.current) {
    refs.lashInnerGroup.current.position.y = Math.sin(-upperRx * 0.14) * 0.014;
  }
  if (refs.lowerGroup.current) {
    refs.lowerGroup.current.visible = lowerActive;
    refs.lowerGroup.current.rotation.x = lowerRx;
  }
}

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

const bloodshotScleraMatCache = new WeakMap<
  CanvasTexture,
  MeshPhysicalMaterial
>();
const puffBagGeoCache = new Map<string, TorusGeometry>();

function getBloodshotScleraMat(tex: CanvasTexture): MeshPhysicalMaterial {
  let mat = bloodshotScleraMatCache.get(tex);
  if (!mat) {
    mat = new MeshPhysicalMaterial({
      color: '#ffffff',
      map: tex,
      roughness: 0.07,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    bloodshotScleraMatCache.set(tex, mat);
  }
  return mat;
}

function getPuffBagGeo(clampedBloodshot: number): TorusGeometry {
  const tube = 0.01 * clampedBloodshot + 0.004;
  const key = tube.toFixed(4);
  let geo = puffBagGeoCache.get(key);
  if (!geo) {
    geo = new TorusGeometry(0.194, tube, 6, 18, Math.PI * 0.6);
    puffBagGeoCache.set(key, geo);
  }
  return geo;
}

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
  lidRefs?: EyeLidRefs;
}

/**
 * Circular cartoon chibi eye with pooled materials & shared geometries,
 * enlarged iris, harmonious limbal ring & inner glow, triple catchlights,
 * dynamic hinged upper & lower eyelids, and cached bloodshot sclera veins.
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
  lidRefs,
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
    const puff = skin
      .clone()
      .lerp(new Color('#c85a68'), 0.25 + clampedBloodshot * 0.35);
    return {
      ringHex: `#${ring.getHexString()}`,
      glowHex: `#${glow.getHexString()}`,
      lidHex: `#${lid.getHexString()}`,
      puffHex: `#${puff.getHexString()}`,
    };
  }, [irisColor, skinColor, clampedBloodshot]);

  const bloodshotTex = useMemo(() => {
    if (clampedBloodshot <= 0.01) return null;
    return createBloodshotScleraTexture(
      clampedBloodshot,
      bloodshotSeed + (side > 0 ? 5.3 : 0)
    );
  }, [clampedBloodshot, bloodshotSeed, side]);

  const scleraMat = useMemo(
    () =>
      bloodshotTex
        ? getBloodshotScleraMat(bloodshotTex)
        : getEyePhysicalMat('#fcfdff', 0.14, 0.02, 0.65, 0.1),
    [bloodshotTex]
  );
  const backCapMat = useMemo(() => getStandardMat('#f5e6e8', 0.25, 0.01), []);
  const ringMat = useMemo(
    () => getEyePhysicalMat(ringHex, 0.12, 0.04, 0.9, 0.05),
    [ringHex]
  );
  const irisMat = useMemo(
    () => getEyePhysicalMat(irisColor, 0.1, 0.04, 1.0, 0.04),
    [irisColor]
  );
  const glowMat = useMemo(() => getBasicMat(glowHex, 0.76, false), [glowHex]);
  const pupilMat = useMemo(
    () => getEyePhysicalMat(PUPIL_COLOR, 0.03, 0.08, 1.0, 0.02),
    []
  );
  const whiteGlintMat = useMemo(() => getBasicMat('#ffffff', 1, false), []);
  const lidMat = useMemo(() => getStandardMat(lidHex, 0.41, 0.02), [lidHex]);
  const inkMat = useMemo(() => getStandardMat(INK_COLOR, 0.42, 0.02), []);
  const puffRimMat = useMemo(
    () => getStandardMat(puffHex, 0.55, 0.02),
    [puffHex]
  );
  const puffBagMat = useMemo(
    () =>
      clampedBloodshot > 0.2
        ? getTransparentStandardMat(puffHex, 0.62, 0.32 * clampedBloodshot)
        : null,
    [puffHex, clampedBloodshot]
  );
  const puffBagGeo = useMemo(
    () => (clampedBloodshot > 0.2 ? getPuffBagGeo(clampedBloodshot) : null),
    [clampedBloodshot]
  );

  const irisGroupScale = 1 - clampedBloodshot * 0.14;
  const upperRx = -Math.PI * 0.46 + clampedUpper * Math.PI * 0.96;
  const lowerRx = Math.PI * 0.46 - clampedLower * Math.PI * 0.92;
  const upperActive = clampedUpper > 0.015;
  const lowerActive = clampedLower > 0.015;

  return (
    <group position={[0, 0, zOffset]} scale={[safeScale, safeScale, safeScale]}>
      {/* Circular crisp white sclera */}
      <mesh
        scale={[0.19, 0.194, 0.072]}
        geometry={
          bloodshotTex
            ? SHARED_GEO.eyeScleraFrontHemi
            : SHARED_GEO.eyeScleraFull
        }
        material={scleraMat}
      />

      {/* Subtle dark back-cap when using front-hemisphere sclera */}
      {bloodshotTex && (
        <mesh
          scale={[0.189, 0.193, 0.068]}
          rotation={[0, Math.PI, 0]}
          geometry={SHARED_GEO.eyeScleraBackCap}
          material={backCapMat}
        />
      )}

      {/* Iris, pupil, lower glow & catchlights */}
      <group scale={[irisGroupScale, irisGroupScale, 1]}>
        <mesh
          position={[0, -0.003, 0.036]}
          scale={[0.156, 0.16, 0.044]}
          geometry={SHARED_GEO.eyeIrisDisk}
          material={ringMat}
        />
        <mesh
          position={[0, -0.003, 0.042]}
          scale={[0.143, 0.147, 0.048]}
          geometry={SHARED_GEO.eyeIrisDisk}
          material={irisMat}
        />
        <mesh
          position={[0, -0.066, 0.056]}
          scale={[0.098, 0.052, 0.038]}
          geometry={SHARED_GEO.unitSphereSm}
          material={glowMat}
        />
        <mesh
          position={[0, -0.001, 0.062]}
          scale={[0.098, 0.101, 0.04]}
          geometry={SHARED_GEO.eyeIrisDisk}
          material={pupilMat}
        />
        <mesh
          position={[-0.056, 0.066, 0.098]}
          scale={[1, 1.02, 0.4]}
          geometry={SHARED_GEO.eyeCatchlight1}
          material={whiteGlintMat}
        />
        <mesh
          position={[0.058, -0.06, 0.096]}
          scale={[1, 1, 0.4]}
          geometry={SHARED_GEO.eyeCatchlight2}
          material={whiteGlintMat}
        />
        <mesh
          position={[0.072, 0.042, 0.094]}
          scale={[1, 1, 0.4]}
          geometry={SHARED_GEO.eyeCatchlight3}
          material={whiteGlintMat}
        />
      </group>

      {/* Dynamic hinged UPPER eyelid shell (kept mounted with visible flag to avoid blink churn) */}
      <group scale={[0.208, 0.212, 0.148]}>
        <group ref={lidRefs?.upperGroup} rotation={[upperRx, 0, 0]}>
          <mesh
            ref={lidRefs?.upperShellMesh}
            visible={upperActive}
            geometry={SHARED_GEO.eyeUpperLidShell}
            material={lidMat}
          />
          <mesh
            rotation={[Math.PI / 2, 0, Math.PI * 0.06]}
            geometry={
              showEyelashes
                ? SHARED_GEO.eyeUpperLashThick
                : SHARED_GEO.eyeUpperLashThin
            }
            material={inkMat}
          />
        </group>
      </group>

      {/* Optional flared cartoon eyelashes attached smoothly to upper eyelid angle */}
      {showEyelashes && (
        <group ref={lidRefs?.lashOuterGroup} rotation={[upperRx, 0, 0]}>
          <group
            ref={lidRefs?.lashInnerGroup}
            position={[0, Math.sin(-upperRx * 0.14) * 0.014, 0.05]}
          >
            <mesh
              position={[side * 0.185, 0.095, 0]}
              rotation={[0, 0, side * -0.95]}
              geometry={SHARED_GEO.eyelash1}
              material={inkMat}
            />
            <mesh
              position={[side * 0.205, 0.038, -0.002]}
              rotation={[0, 0, side * -1.28]}
              geometry={SHARED_GEO.eyelash2}
              material={inkMat}
            />
            <mesh
              position={[side * 0.148, 0.145, 0]}
              rotation={[0, 0, side * -0.62]}
              geometry={SHARED_GEO.eyelash3}
              material={inkMat}
            />
          </group>
        </group>
      )}

      {/* Dynamic hinged LOWER eyelid shell (kept mounted with visible flag) */}
      <group
        ref={lidRefs?.lowerGroup}
        visible={lowerActive}
        scale={[0.208, 0.212, 0.144]}
        rotation={[lowerRx, 0, 0]}
      >
        <mesh geometry={SHARED_GEO.eyeLowerLidShell} material={lidMat} />
        <mesh
          rotation={[Math.PI / 2, 0, Math.PI * 0.12]}
          geometry={SHARED_GEO.eyeLowerRim}
          material={puffRimMat}
        />
      </group>

      {/* Subtle puffy allergic under-eye bag */}
      {puffBagGeo && puffBagMat && (
        <mesh
          position={[0, -0.02, 0.044]}
          rotation={[0, 0, -Math.PI * 0.8]}
          geometry={puffBagGeo}
          material={puffBagMat}
        />
      )}
    </group>
  );
};

interface MouthProps {
  shape: MouthShape;
}

export const Mouth: React.FC<MouthProps> = React.memo<MouthProps>(({ shape }) => {
  const inkMat = useMemo(() => getStandardMat(INK_COLOR, 0.45, 0.02), []);
  const cavityMat = useMemo(() => getStandardMat('#2a121f', 0.65, 0.02), []);
  const tongueMat = useMemo(() => getStandardMat('#f27d8a', 0.5, 0.02), []);

  if (shape === 'open-oval') {
    return (
      <group position={[0, -0.015, 0.014]}>
        <mesh
          scale={[0.095, 0.118, 0.036]}
          geometry={SHARED_GEO.unitSphereSm}
          material={cavityMat}
        />
        <mesh
          position={[0, -0.042, 0.012]}
          scale={[0.062, 0.048, 0.026]}
          geometry={SHARED_GEO.unitSphereSm}
          material={tongueMat}
        />
      </group>
    );
  }

  if (shape === 'pucker') {
    return (
      <group position={[0, -0.008, 0.018]}>
        <mesh
          scale={[0.88, 0.94, 0.55]}
          geometry={SHARED_GEO.mouthPuckerInner}
          material={cavityMat}
        />
        <mesh
          position={[0, 0, 0.008]}
          scale={[1.05, 0.98, 0.85]}
          geometry={SHARED_GEO.mouthPuckerOuter}
          material={inkMat}
        />
      </group>
    );
  }

  if (shape === 'flat') {
    return (
      <group position={[0, 0, 0.018]} rotation={[0, 0, Math.PI / 2]}>
        <mesh geometry={SHARED_GEO.mouthFlat} material={inkMat} />
      </group>
    );
  }

  if (shape === 'wide-thin-smile') {
    const wideRadius = 0.28;
    const wideArc = Math.PI * 0.42;
    const endX = wideRadius * Math.sin(wideArc / 2);
    const endY = -wideRadius * Math.cos(wideArc / 2);

    return (
      <group position={[0, wideRadius * 0.88, 0.018]}>
        <mesh
          rotation={[0, 0, -(Math.PI / 2 + wideArc / 2)]}
          geometry={SHARED_GEO.mouthWideSmileArc}
          material={inkMat}
        />
        <mesh
          position={[-endX, endY, 0]}
          geometry={SHARED_GEO.mouthWideSmileCap}
          material={inkMat}
        />
        <mesh
          position={[endX, endY, 0]}
          geometry={SHARED_GEO.mouthWideSmileCap}
          material={inkMat}
        />
      </group>
    );
  }

  // Default: 'smile'
  const smileRadius = 0.095;
  const arc = Math.PI * 0.72;
  const endX = smileRadius * Math.sin(arc / 2);
  const endY = -smileRadius * Math.cos(arc / 2);

  return (
    <group position={[0, smileRadius * 0.62, 0.018]}>
      <mesh
        rotation={[0, 0, -(Math.PI / 2 + arc / 2)]}
        geometry={SHARED_GEO.mouthSmileArc}
        material={inkMat}
      />
      <mesh
        position={[-endX, endY, 0]}
        geometry={SHARED_GEO.mouthSmileCap}
        material={inkMat}
      />
      <mesh
        position={[endX, endY, 0]}
        geometry={SHARED_GEO.mouthSmileCap}
        material={inkMat}
      />
    </group>
  );
});

interface ChibiFrameAnimatorProps {
  idleBounce: boolean;
  bounceSpeed: number;
  bounceAmplitude: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  autoBlink: boolean;
  blinkSeed: number;
  eyelidClose: number;
  squint: number;
  upperLid?: number;
  lowerLid?: number;
  leftHandOffset: [number, number, number];
  rightHandOffset: [number, number, number];
  leftHandRotation: [number, number, number];
  rightHandRotation: [number, number, number];
  cheekPuff: number;
  chestScale: number;
  leftLegRef: React.RefObject<Mesh | null>;
  rightLegRef: React.RefObject<Mesh | null>;
  upperBodyRef: React.RefObject<Group | null>;
  leftHandRef: React.RefObject<Group | null>;
  rightHandRef: React.RefObject<Group | null>;
  leftCheekRef: React.RefObject<Mesh | null>;
  rightCheekRef: React.RefObject<Mesh | null>;
  headPivotRef: React.RefObject<Group | null>;
  leftEyeRefs: EyeLidRefs;
  rightEyeRefs: EyeLidRefs;
}

/**
 * Zero-reconciliation leaf animator: subscribes to Remotion's current frame
 * and mutates Three.js Object3D transforms directly in useLayoutEffect before draw().
 */
const ChibiFrameAnimator: React.FC<ChibiFrameAnimatorProps> = ({
  idleBounce,
  bounceSpeed,
  bounceAmplitude,
  tiltX,
  tiltY,
  tiltZ,
  autoBlink,
  blinkSeed,
  eyelidClose,
  squint,
  upperLid,
  lowerLid,
  leftHandOffset,
  rightHandOffset,
  leftHandRotation,
  rightHandRotation,
  cheekPuff,
  chestScale,
  leftLegRef,
  rightLegRef,
  upperBodyRef,
  leftHandRef,
  rightHandRef,
  leftCheekRef,
  rightCheekRef,
  headPivotRef,
  leftEyeRefs,
  rightEyeRefs,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  useLayoutEffect(() => {
    const t = (frame / fps) * bounceSpeed;
    const bouncePhase = Math.sin(t * Math.PI * 2);
    const idleY = idleBounce ? (bouncePhase * 0.5 + 0.5) * bounceAmplitude : 0;
    const squashFactor = idleBounce ? bouncePhase * 0.015 : 0;
    const scaleY = (1 + squashFactor) * chestScale;
    const scaleXZ = (1 - squashFactor * 0.5) * (1 + (chestScale - 1) * 1.15);

    const leftHandBob = idleBounce
      ? Math.sin((t - 0.14) * Math.PI * 2) * bounceAmplitude * 0.9
      : 0;
    const rightHandBob = idleBounce
      ? Math.sin((t - 0.18) * Math.PI * 2) * bounceAmplitude * 0.9
      : 0;
    const idleHeadNod = idleBounce
      ? Math.sin(t * Math.PI * 2 - 0.3) * 0.025
      : 0;

    const legBottomY = 0.16;
    const legHeight = 0.62 + idleY - legBottomY;
    const legCenterY = legBottomY + legHeight / 2;

    if (leftLegRef.current) {
      leftLegRef.current.position.y = legCenterY;
      leftLegRef.current.scale.y = legHeight;
    }
    if (rightLegRef.current) {
      rightLegRef.current.position.y = legCenterY;
      rightLegRef.current.scale.y = legHeight;
    }
    if (upperBodyRef.current) {
      upperBodyRef.current.position.y = idleY;
      upperBodyRef.current.scale.set(scaleXZ, scaleY, scaleXZ);
    }
    if (leftHandRef.current) {
      leftHandRef.current.position.set(
        -0.68 + leftHandOffset[0],
        0.72 + BODY_Y_OFFSET + leftHandBob + leftHandOffset[1],
        0.12 + leftHandOffset[2]
      );
      leftHandRef.current.rotation.set(
        leftHandRotation[0],
        leftHandRotation[1],
        leftHandRotation[2]
      );
    }
    if (rightHandRef.current) {
      rightHandRef.current.position.set(
        0.68 + rightHandOffset[0],
        0.72 + BODY_Y_OFFSET + rightHandBob + rightHandOffset[1],
        0.12 + rightHandOffset[2]
      );
      rightHandRef.current.rotation.set(
        rightHandRotation[0],
        rightHandRotation[1],
        rightHandRotation[2]
      );
    }
    const puff = Math.max(0, Math.min(1, cheekPuff));
    const cheekSx = 0.11 + puff * 0.07;
    const cheekSy = 0.058 + puff * 0.055;
    const cheekSz = 0.02 + puff * 0.055;
    if (leftCheekRef.current) {
      leftCheekRef.current.scale.set(cheekSx, cheekSy, cheekSz);
    }
    if (rightCheekRef.current) {
      rightCheekRef.current.scale.set(cheekSx, cheekSy, cheekSz);
    }
    if (headPivotRef.current) {
      headPivotRef.current.rotation.set(tiltX + idleHeadNod, tiltY, tiltZ);
    }

    const blinkAmount = autoBlink ? computeAutoBlink(frame, fps, blinkSeed) : 0;
    const clampedSquint = Math.max(0, Math.min(1, squint));
    const clampedBlink = Math.max(
      0,
      Math.min(1, Math.max(eyelidClose, blinkAmount))
    );
    const resolvedUpper =
      upperLid !== undefined
        ? Math.max(0, Math.min(1, upperLid))
        : Math.max(clampedBlink, clampedSquint * 0.41);
    const resolvedLower =
      lowerLid !== undefined
        ? Math.max(0, Math.min(1, lowerLid))
        : Math.max(clampedSquint * 0.28, clampedBlink * 0.22);

    applyEyeLidPose(leftEyeRefs, resolvedUpper, resolvedLower);
    applyEyeLidPose(rightEyeRefs, resolvedUpper, resolvedLower);
  }, [
    frame,
    fps,
    idleBounce,
    bounceSpeed,
    bounceAmplitude,
    tiltX,
    tiltY,
    tiltZ,
    autoBlink,
    blinkSeed,
    eyelidClose,
    squint,
    upperLid,
    lowerLid,
    leftHandOffset,
    rightHandOffset,
    leftHandRotation,
    rightHandRotation,
    cheekPuff,
    chestScale,
    leftLegRef,
    rightLegRef,
    upperBodyRef,
    leftHandRef,
    rightHandRef,
    leftCheekRef,
    rightCheekRef,
    headPivotRef,
    leftEyeRefs,
    rightEyeRefs,
  ]);

  return null;
};

export const ChibiCharacter: React.FC<ChibiCharacterProps> = React.memo<ChibiCharacterProps>(
  ({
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
    showHeadphones = false,
    headphoneColor = '#f1f5f9',
    headphoneAccentColor = '#38bdf8',
    leftHandOffset = [0, 0, 0],
    rightHandOffset = [0, 0, 0],
    leftHandRotation = [0, 0, 0],
    rightHandRotation = [0, 0, 0],
    leftHandChildren,
    rightHandChildren,
    headChildren,
    mouthChildren,
    cheekPuff = 0,
    chestScale = 1,
  }) => {
    const leftLegRef = useRef<Mesh>(null);
    const rightLegRef = useRef<Mesh>(null);
    const upperBodyRef = useRef<Group>(null);
    const leftHandRef = useRef<Group>(null);
    const rightHandRef = useRef<Group>(null);
    const leftCheekRef = useRef<Mesh>(null);
    const rightCheekRef = useRef<Mesh>(null);
    const headPivotRef = useRef<Group>(null);

    const lUpperGroup = useRef<Group>(null);
    const lUpperShell = useRef<Mesh>(null);
    const lLashOuter = useRef<Group>(null);
    const lLashInner = useRef<Group>(null);
    const lLowerGroup = useRef<Group>(null);
    const leftEyeRefs = useMemo<EyeLidRefs>(
      () => ({
        upperGroup: lUpperGroup,
        upperShellMesh: lUpperShell,
        lashOuterGroup: lLashOuter,
        lashInnerGroup: lLashInner,
        lowerGroup: lLowerGroup,
      }),
      []
    );

    const rUpperGroup = useRef<Group>(null);
    const rUpperShell = useRef<Mesh>(null);
    const rLashOuter = useRef<Group>(null);
    const rLashInner = useRef<Group>(null);
    const rLowerGroup = useRef<Group>(null);
    const rightEyeRefs = useMemo<EyeLidRefs>(
      () => ({
        upperGroup: rUpperGroup,
        upperShellMesh: rUpperShell,
        lashOuterGroup: rLashOuter,
        lashInnerGroup: rLashInner,
        lowerGroup: rLowerGroup,
      }),
      []
    );

    const currentFrame = useCurrentFrame();
    const { fps: currentFps } = useVideoConfig();
    const clampedSquint = Math.max(0, Math.min(1, squint));
    const currentBlink = autoBlink
      ? computeAutoBlink(currentFrame, currentFps, blinkSeed)
      : 0;
    const clampedClose = Math.max(
      0,
      Math.min(1, Math.max(eyelidClose, currentBlink))
    );
    const initialUpperLid =
      upperLid !== undefined
        ? Math.max(0, Math.min(1, upperLid))
        : Math.max(clampedClose, clampedSquint * 0.41);
    const initialLowerLid =
      lowerLid !== undefined
        ? Math.max(0, Math.min(1, lowerLid))
        : Math.max(clampedSquint * 0.28, clampedClose * 0.22);
    const bloodshotAmount =
      typeof bloodshot === 'boolean'
        ? bloodshot
          ? 1
          : 0
        : Math.max(0, Math.min(1, bloodshot));

    const [tiltX, tiltY, tiltZ] = Array.isArray(headTilt)
      ? headTilt
      : [0, 0, headTilt];

    const shoeMat = useMemo(
      () => getStandardMat(shoeColor, 0.39, 0.04),
      [shoeColor]
    );
    const accentMat = useMemo(
      () => getStandardMat(accentColor, 0.56, 0.02),
      [accentColor]
    );
    const pantsMat = useMemo(
      () => getStandardMat(pantsColor, 0.56, 0.02),
      [pantsColor]
    );
    const cuffMat = useMemo(() => getStandardMat('#4a5b7a', 0.68, 0.02), []);
    const hoodieMat = useMemo(
      () => getStandardMat(hoodieColor, 0.48, 0.02),
      [hoodieColor]
    );
    const skinMat = useMemo(
      () => getStandardMat(skinColor, 0.41, 0.02),
      [skinColor]
    );
    const blushMat = useMemo(
      () => getTransparentStandardMat(blushColor, 0.65, 0.55),
      [blushColor]
    );

    const baseLegHeight = 0.62 - 0.16;
    const baseLegCenterY = 0.16 + baseLegHeight / 2;

    return (
      <group position={position} rotation={rotation} scale={scale}>
        <ChibiFrameAnimator
          idleBounce={idleBounce}
          bounceSpeed={bounceSpeed}
          bounceAmplitude={bounceAmplitude}
          tiltX={tiltX}
          tiltY={tiltY}
          tiltZ={tiltZ}
          autoBlink={autoBlink}
          blinkSeed={blinkSeed}
          eyelidClose={eyelidClose}
          squint={squint}
          upperLid={upperLid}
          lowerLid={lowerLid}
          leftHandOffset={leftHandOffset}
          rightHandOffset={rightHandOffset}
          leftHandRotation={leftHandRotation}
          rightHandRotation={rightHandRotation}
          cheekPuff={cheekPuff}
          chestScale={chestScale}
          leftLegRef={leftLegRef}
          rightLegRef={rightLegRef}
          upperBodyRef={upperBodyRef}
          leftHandRef={leftHandRef}
          rightHandRef={rightHandRef}
          leftCheekRef={leftCheekRef}
          rightCheekRef={rightCheekRef}
          headPivotRef={headPivotRef}
          leftEyeRefs={leftEyeRefs}
          rightEyeRefs={rightEyeRefs}
        />

        {/* Grounded stubby vinyl sneakers (sole bottom rests flush at y = 0) */}
        <group position={[0, 0.103, 0.04]}>
          {([-0.21, 0.21] as const).map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh
                position={[0, 0.02, 0.05]}
                scale={[0.172, 0.125, 0.25]}
                geometry={SHARED_GEO.unitSphereSm}
                material={shoeMat}
                castShadow
                receiveShadow
              />
              <mesh
                position={[0, -0.012, 0.212]}
                scale={[0.132, 0.062, 0.105]}
                geometry={SHARED_GEO.unitSphereTiny}
                material={accentMat}
              />
              <mesh
                position={[0, 0.095, -0.02]}
                rotation={[Math.PI / 2, 0, 0]}
                geometry={SHARED_GEO.chibiSneakerCollar}
                material={accentMat}
              />
              <mesh
                position={[0, -0.055, 0.05]}
                scale={[0.18, 0.048, 0.258]}
                geometry={SHARED_GEO.unitSphereSm}
                material={accentMat}
                receiveShadow
              />
            </group>
          ))}
        </group>

        {/* Unit-height chibi legs scaled via ref (zero per-frame geometry allocation!) */}
        <group position={[-0.21, 0, 0.01]}>
          <mesh
            ref={leftLegRef}
            position={[0, baseLegCenterY, 0]}
            scale={[1, baseLegHeight, 1]}
            geometry={SHARED_GEO.chibiLegUnit}
            material={pantsMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.225, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            geometry={SHARED_GEO.chibiLegCuff}
            material={cuffMat}
          />
        </group>
        <group position={[0.21, 0, 0.01]}>
          <mesh
            ref={rightLegRef}
            position={[0, baseLegCenterY, 0]}
            scale={[1, baseLegHeight, 1]}
            geometry={SHARED_GEO.chibiLegUnit}
            material={pantsMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.225, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            geometry={SHARED_GEO.chibiLegCuff}
            material={cuffMat}
          />
        </group>

        {/* Upper body assembly with ref-driven idle bounce */}
        <group ref={upperBodyRef}>
          <group position={[0, 0.72 + BODY_Y_OFFSET, 0]}>
            <mesh
              position={[0, 0.08, 0]}
              geometry={SHARED_GEO.chibiTorso}
              material={hoodieMat}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.34, 0.01]}
              scale={[0.375, 0.22, 0.34]}
              geometry={SHARED_GEO.unitSphereMed}
              material={pantsMat}
              castShadow
              receiveShadow
            />
            <mesh
              position={[0, -0.25, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              geometry={
                outfit === 'shirt'
                  ? SHARED_GEO.chibiHemShirt
                  : SHARED_GEO.chibiHemHoodie
              }
              material={hoodieMat}
            />

            {outfit === 'hoodie' ? (
              <>
                <mesh
                  position={[0, -0.09, 0.32]}
                  scale={[0.28, 0.135, 0.13]}
                  geometry={SHARED_GEO.unitSphereSm}
                  material={hoodieMat}
                />
                <mesh
                  position={[0, 0.42, -0.02]}
                  rotation={[Math.PI / 2 - 0.12, 0, 0]}
                  geometry={SHARED_GEO.chibiHoodCowl}
                  material={hoodieMat}
                />
                <mesh
                  position={[0, 0.35, -0.34]}
                  scale={[0.41, 0.25, 0.24]}
                  rotation={[0.28, 0, 0]}
                  geometry={SHARED_GEO.unitSphereSm}
                  material={hoodieMat}
                  castShadow
                />
                {([-0.125, 0.125] as const).map((x, idx) => (
                  <group
                    key={x}
                    position={[x, 0.23, 0.425]}
                    rotation={[-0.16, 0, idx === 0 ? -0.05 : 0.05]}
                  >
                    <mesh
                      geometry={SHARED_GEO.chibiDrawstring}
                      material={accentMat}
                    />
                    <mesh
                      position={[0, -0.118, 0]}
                      geometry={SHARED_GEO.chibiAglet}
                      material={accentMat}
                    />
                  </group>
                ))}
              </>
            ) : (
              <mesh
                position={[0, 0.41, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                geometry={SHARED_GEO.chibiShirtCollar}
                material={accentMat}
              />
            )}
          </group>

          {/* Left & right floating sphere hands (wrapped in groups so props track hand offsets/rotations) */}
          <group
            ref={leftHandRef}
            position={[
              -0.68 + leftHandOffset[0],
              0.72 + BODY_Y_OFFSET + leftHandOffset[1],
              0.12 + leftHandOffset[2],
            ]}
            rotation={leftHandRotation}
          >
            <mesh
              geometry={SHARED_GEO.chibiHand}
              material={skinMat}
              castShadow
            />
            {leftHandChildren}
          </group>
          <group
            ref={rightHandRef}
            position={[
              0.68 + rightHandOffset[0],
              0.72 + BODY_Y_OFFSET + rightHandOffset[1],
              0.12 + rightHandOffset[2],
            ]}
            rotation={rightHandRotation}
          >
            <mesh
              geometry={SHARED_GEO.chibiHand}
              material={skinMat}
              castShadow
            />
            {rightHandChildren}
          </group>

          {/* Large spherical head pivoting from neck base */}
          <group
            ref={headPivotRef}
            position={[0, 1.16 + BODY_Y_OFFSET, 0]}
            rotation={[tiltX, tiltY, tiltZ]}
          >
            <group position={[0, HEAD_RADIUS - 0.06, 0]}>
              <mesh
                geometry={SHARED_GEO.chibiHead}
                material={skinMat}
                castShadow
                receiveShadow
              />

              {showHair && (
                <HairStyleMesh
                  style={hairStyle}
                  color={hairColor}
                  accentColor={hairAccentColor}
                />
              )}

              {showHeadphones && (
                <Headphones
                  headRadius={HEAD_RADIUS}
                  color={headphoneColor}
                  accentColor={headphoneAccentColor}
                />
              )}

              {headChildren}

              {/* Small rounded vinyl ears */}
              {SIDES.map((side) => (
                <HeadSurfaceAnchor
                  key={side}
                  yaw={side * (Math.PI / 2 - 0.08)}
                  pitch={0.05}
                  radius={HEAD_RADIUS - 0.06}
                >
                  <mesh
                    scale={[0.15, 0.18, 0.11]}
                    geometry={SHARED_GEO.unitSphereSm}
                    material={skinMat}
                  />
                </HeadSurfaceAnchor>
              ))}

              {/* Oversized circular cartoon eyes */}
              <HeadSurfaceAnchor
                yaw={-0.36}
                pitch={0.02}
                radius={HEAD_RADIUS - 0.016}
              >
                <GlossyBlueEye
                  eyeScale={eyeScale}
                  irisColor={eyeColor}
                  side={-1}
                  showEyelashes={showEyelashes}
                  skinColor={skinColor}
                  upperLid={initialUpperLid}
                  lowerLid={initialLowerLid}
                  bloodshot={bloodshotAmount}
                  bloodshotSeed={bloodshotSeed}
                  lidRefs={leftEyeRefs}
                />
              </HeadSurfaceAnchor>
              <HeadSurfaceAnchor
                yaw={0.36}
                pitch={0.02}
                radius={HEAD_RADIUS - 0.016}
              >
                <GlossyBlueEye
                  eyeScale={eyeScale}
                  irisColor={eyeColor}
                  side={1}
                  showEyelashes={showEyelashes}
                  skinColor={skinColor}
                  upperLid={initialUpperLid}
                  lowerLid={initialLowerLid}
                  bloodshot={bloodshotAmount}
                  bloodshotSeed={bloodshotSeed}
                  lidRefs={rightEyeRefs}
                />
              </HeadSurfaceAnchor>

              {/* Subtle rosy vinyl blush cheeks (animated puff during breath hold) */}
              {SIDES.map((side) => (
                <HeadSurfaceAnchor
                  key={side}
                  yaw={side * 0.62}
                  pitch={0.3}
                  radius={HEAD_RADIUS - 0.008}
                >
                  <mesh
                    ref={side < 0 ? leftCheekRef : rightCheekRef}
                    scale={[0.11, 0.058, 0.02]}
                    geometry={SHARED_GEO.unitSphereTiny}
                    material={blushMat}
                  />
                </HeadSurfaceAnchor>
              ))}

              {/* Expressive mouth */}
              <HeadSurfaceAnchor
                yaw={0}
                pitch={0.29}
                radius={HEAD_RADIUS - 0.004}
              >
                <Mouth shape={mouthShape} />
                {mouthChildren}
              </HeadSurfaceAnchor>
            </group>
          </group>
        </group>
      </group>
    );
  }
);
