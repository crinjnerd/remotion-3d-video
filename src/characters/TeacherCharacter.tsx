import React, { useLayoutEffect, useMemo, useRef } from 'react';
import type { Group, Mesh } from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  applyEyeLidPose,
  GlossyBlueEye,
  HeadSurfaceAnchor,
  Mouth,
  type EyeLidRefs,
  type MouthShape,
} from './ChibiCharacter';
import { computeAutoBlink } from './eyeTextures';
import {
  getStandardMat,
  getTransparentStandardMat,
  SHARED_GEO,
} from './sharedResources';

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
const SIDES = [-1, 1] as const;

const MessyBunHair: React.FC<{ hairColor: string; scrunchieColor: string }> =
  React.memo(({ hairColor, scrunchieColor }) => {
    const hairMat = useMemo(
      () => getStandardMat(hairColor, 0.4, 0.04),
      [hairColor]
    );
    const scrunchieMat = useMemo(
      () => getStandardMat(scrunchieColor, 0.78, 0.02),
      [scrunchieColor]
    );
    const goldMat = useMemo(() => getStandardMat(GOLD_COLOR, 0.28, 0.78), []);

    return (
      <group>
        <mesh
          rotation={[-0.6, 0, 0]}
          geometry={SHARED_GEO.teacherHairDome}
          material={hairMat}
          castShadow
          receiveShadow
        />
        <mesh
          position={[0, 0.02, -0.22]}
          scale={[0.74, 0.72, 0.6]}
          rotation={[0.26, 0, 0]}
          geometry={SHARED_GEO.unitSphereMed}
          material={hairMat}
          castShadow
        />
        <mesh
          position={[0, 0.38, -0.24]}
          scale={[0.52, 0.36, 0.42]}
          rotation={[0.45, 0, 0]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />

        {/* Side-parted curtain bangs */}
        <mesh
          position={[-0.26, 0.42, 0.56]}
          rotation={[0.32, -0.34, 0.46]}
          scale={[0.38, 0.16, 0.2]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
        <mesh
          position={[0.3, 0.41, 0.54]}
          rotation={[0.34, 0.36, -0.52]}
          scale={[0.34, 0.15, 0.19]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
        <mesh
          position={[-0.1, 0.57, 0.44]}
          rotation={[-0.18, -0.15, 0.18]}
          scale={[0.48, 0.16, 0.24]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />

        {/* Temple tendrils */}
        {SIDES.map((side) => (
          <group key={side}>
            <mesh
              position={[side * 0.65, 0.09, 0.27]}
              rotation={[0.22, side * 0.18, side * 0.14]}
              scale={[0.072, 0.24, 0.088]}
              geometry={SHARED_GEO.unitSphereTiny}
              material={hairMat}
            />
            <mesh
              position={[side * 0.64, -0.09, 0.31]}
              rotation={[0.28, side * 0.12, side * -0.14]}
              scale={[0.058, 0.18, 0.068]}
              geometry={SHARED_GEO.unitSphereTiny}
              material={hairMat}
            />
            <mesh
              position={[side * 0.6, -0.12, -0.1]}
              rotation={[-0.2, side * -0.2, side * 0.22]}
              scale={[0.062, 0.16, 0.068]}
              geometry={SHARED_GEO.unitSphereTiny}
              material={hairMat}
            />
          </group>
        ))}

        {/* Scrunchie */}
        <mesh
          position={[0, 0.66, -0.26]}
          rotation={[Math.PI / 2 - 0.36, 0, 0]}
          geometry={SHARED_GEO.teacherBunScrunchie}
          material={scrunchieMat}
        />

        {/* Messy bun cluster */}
        <group position={[0, 0.85, -0.34]} rotation={[-0.36, 0, 0]}>
          <mesh
            scale={[0.37, 0.32, 0.35]}
            geometry={SHARED_GEO.unitSphereMed}
            material={hairMat}
            castShadow
          />
          <mesh
            position={[-0.2, 0.09, 0.12]}
            rotation={[0.4, 0.5, 0.65]}
            scale={[0.22, 0.16, 0.24]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[0.22, 0.06, 0.1]}
            rotation={[0.2, -0.4, -0.58]}
            scale={[0.21, 0.17, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[0.04, 0.18, -0.06]}
            rotation={[-0.2, 0.3, 0.2]}
            scale={[0.26, 0.18, 0.23]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.14, -0.02, -0.2]}
            rotation={[-0.5, -0.3, 0.35]}
            scale={[0.22, 0.17, 0.21]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[0.16, 0.0, -0.18]}
            rotation={[-0.4, 0.4, -0.3]}
            scale={[0.2, 0.16, 0.2]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.31, 0.22, -0.04]}
            rotation={[0.2, 0.3, 0.88]}
            geometry={SHARED_GEO.teacherBunWisp1}
            material={hairMat}
          />
          <mesh
            position={[0.28, 0.25, 0.06]}
            rotation={[0.35, -0.25, -0.78]}
            geometry={SHARED_GEO.teacherBunWisp2}
            material={hairMat}
          />
          <mesh
            position={[0.05, 0.22, -0.28]}
            rotation={[-0.95, 0.15, -0.22]}
            geometry={SHARED_GEO.teacherBunWisp3}
            material={hairMat}
          />
        </group>

        <mesh
          position={[0.45, 0.48, 0.39]}
          rotation={[0.18, 0.65, -0.45]}
          geometry={SHARED_GEO.teacherHairClip}
          material={goldMat}
        />
      </group>
    );
  });

interface TeacherFrameAnimatorProps {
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
  leftLegRef: React.RefObject<Mesh | null>;
  rightLegRef: React.RefObject<Mesh | null>;
  upperBodyRef: React.RefObject<Group | null>;
  leftHandRef: React.RefObject<Mesh | null>;
  rightHandRef: React.RefObject<Mesh | null>;
  headPivotRef: React.RefObject<Group | null>;
  leftEyeRefs: EyeLidRefs;
  rightEyeRefs: EyeLidRefs;
}

const TeacherFrameAnimator: React.FC<TeacherFrameAnimatorProps> = ({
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
  leftLegRef,
  rightLegRef,
  upperBodyRef,
  leftHandRef,
  rightHandRef,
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
    const squashFactor = idleBounce ? bouncePhase * 0.01 : 0;
    const scaleY = 1 + squashFactor;
    const scaleXZ = 1 - squashFactor * 0.5;

    const leftHandBob = idleBounce
      ? Math.sin((t - 0.14) * Math.PI * 2) * bounceAmplitude * 0.85
      : 0;
    const rightHandBob = idleBounce
      ? Math.sin((t - 0.18) * Math.PI * 2) * bounceAmplitude * 0.85
      : 0;
    const idleHeadNod = idleBounce
      ? Math.sin(t * Math.PI * 2 - 0.25) * 0.02
      : 0;

    const legBottomY = 0.31;
    const legHeight = 2.06 + idleY - legBottomY;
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
      leftHandRef.current.position.y = 2.72 + leftHandBob;
    }
    if (rightHandRef.current) {
      rightHandRef.current.position.y = 2.72 + rightHandBob;
    }
    if (headPivotRef.current) {
      headPivotRef.current.rotation.set(tiltX + idleHeadNod, tiltY, tiltZ);
    }

    const blinkAmount = autoBlink
      ? computeAutoBlink(frame, fps, blinkSeed, 3.6)
      : 0;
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
        : clampedSquint * 0.35;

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
    leftLegRef,
    rightLegRef,
    upperBodyRef,
    leftHandRef,
    rightHandRef,
    headPivotRef,
    leftEyeRefs,
    rightEyeRefs,
  ]);

  return null;
};

export const TeacherCharacter: React.FC<TeacherCharacterProps> = React.memo<TeacherCharacterProps>(
  ({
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
    const leftLegRef = useRef<Mesh>(null);
    const rightLegRef = useRef<Mesh>(null);
    const upperBodyRef = useRef<Group>(null);
    const leftHandRef = useRef<Mesh>(null);
    const rightHandRef = useRef<Mesh>(null);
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

    const clampedSquint = Math.max(0, Math.min(1, squint));
    const clampedClose = Math.max(0, Math.min(1, eyelidClose));
    const initialUpperLid =
      upperLid !== undefined
        ? Math.max(0, Math.min(1, upperLid))
        : Math.max(clampedClose, clampedSquint * 0.41);
    const initialLowerLid =
      lowerLid !== undefined
        ? Math.max(0, Math.min(1, lowerLid))
        : clampedSquint * 0.35;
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
      () => getStandardMat(shoeColor, 0.32, 0.05),
      [shoeColor]
    );
    const soleMat = useMemo(() => getStandardMat('#251a15', 0.55, 0.02), []);
    const goldMat = useMemo(() => getStandardMat(GOLD_COLOR, 0.25, 0.82), []);
    const skinMat = useMemo(
      () => getStandardMat(skinColor, 0.41, 0.02),
      [skinColor]
    );
    const pantsMat = useMemo(
      () => getStandardMat(pantsColor, 0.6, 0.02),
      [pantsColor]
    );
    const beltMat = useMemo(
      () => getStandardMat(beltColor, 0.46, 0.02),
      [beltColor]
    );
    const blouseMat = useMemo(
      () => getStandardMat(blouseColor, 0.54, 0.02),
      [blouseColor]
    );
    const blazerMat = useMemo(
      () => getStandardMat(blazerColor, 0.55, 0.02),
      [blazerColor]
    );
    const blushMat = useMemo(
      () => getTransparentStandardMat(blushColor, 0.65, 0.48),
      [blushColor]
    );

    const baseLegHeight = 2.06 - 0.31;
    const baseLegCenterY = 0.31 + baseLegHeight / 2;

    return (
      <group position={position} rotation={rotation} scale={scale}>
        <TeacherFrameAnimator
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
          leftLegRef={leftLegRef}
          rightLegRef={rightLegRef}
          upperBodyRef={upperBodyRef}
          leftHandRef={leftHandRef}
          rightHandRef={rightHandRef}
          headPivotRef={headPivotRef}
          leftEyeRefs={leftEyeRefs}
          rightEyeRefs={rightEyeRefs}
        />

        {/* Loafers */}
        <group position={[0, 0.095, 0.04]}>
          {([-0.2, 0.2] as const).map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh
                position={[0, 0.025, 0.06]}
                scale={[0.145, 0.098, 0.245]}
                geometry={SHARED_GEO.unitSphereSm}
                material={shoeMat}
                castShadow
                receiveShadow
              />
              <mesh
                position={[0, -0.055, 0.055]}
                scale={[0.148, 0.04, 0.248]}
                geometry={SHARED_GEO.unitSphereSm}
                material={soleMat}
                receiveShadow
              />
              <mesh
                position={[0, 0.09, 0.12]}
                geometry={SHARED_GEO.teacherLoaferBit}
                material={goldMat}
              />
            </group>
          ))}
        </group>

        {/* Skin ankles */}
        {([-0.2, 0.2] as const).map((x) => (
          <mesh
            key={x}
            position={[x, 0.23, 0.01]}
            geometry={SHARED_GEO.teacherAnkle}
            material={skinMat}
          />
        ))}

        {/* Unit-height trousers scaled via ref (zero per-frame geometry allocation!) */}
        <group position={[-0.2, 0, 0.01]}>
          <mesh
            ref={leftLegRef}
            position={[0, baseLegCenterY, 0]}
            scale={[1, baseLegHeight, 1]}
            geometry={SHARED_GEO.teacherLegUnit}
            material={pantsMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.32, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            geometry={SHARED_GEO.teacherTrouserCuff}
            material={pantsMat}
          />
        </group>
        <group position={[0.2, 0, 0.01]}>
          <mesh
            ref={rightLegRef}
            position={[0, baseLegCenterY, 0]}
            scale={[1, baseLegHeight, 1]}
            geometry={SHARED_GEO.teacherLegUnit}
            material={pantsMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.32, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            geometry={SHARED_GEO.teacherTrouserCuff}
            material={pantsMat}
          />
        </group>

        {/* Upper body assembly */}
        <group ref={upperBodyRef}>
          <mesh
            position={[0, 2.04, 0.01]}
            scale={[0.42, 0.34, 0.32]}
            geometry={SHARED_GEO.unitSphereMed}
            material={pantsMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 2.34, 0.01]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[1.05, 0.8, 1]}
            geometry={SHARED_GEO.teacherBelt}
            material={beltMat}
          />
          <mesh
            position={[0, 2.34, 0.325]}
            geometry={SHARED_GEO.teacherBuckle}
            material={goldMat}
          />
          <mesh
            position={[0, 2.94, 0.01]}
            scale={[1.06, 1.0, 0.8]}
            geometry={SHARED_GEO.teacherBlouse}
            material={blouseMat}
            castShadow
            receiveShadow
          />

          {/* Gold pendant necklace */}
          <mesh
            position={[0, 3.37, 0.16]}
            rotation={[Math.PI / 2 + 0.56, 0, 0]}
            geometry={SHARED_GEO.teacherNecklaceChain}
            material={goldMat}
          />
          <mesh
            position={[0, 3.27, 0.308]}
            geometry={SHARED_GEO.teacherPendantAndStud}
            material={goldMat}
          />

          {/* Open tailored blazer */}
          <mesh
            position={[0, 2.86, -0.075]}
            scale={[1.18, 1.04, 0.78]}
            geometry={SHARED_GEO.teacherBlazerBack}
            material={blazerMat}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 3.31, -0.02]}
            scale={[0.45, 0.15, 0.27]}
            geometry={SHARED_GEO.unitSphereSm}
            material={blazerMat}
          />
          <mesh
            position={[0, 2.26, -0.05]}
            scale={[0.46, 0.28, 0.34]}
            geometry={SHARED_GEO.unitSphereSm}
            material={blazerMat}
            castShadow
          />

          {SIDES.map((side) => (
            <group key={side}>
              <mesh
                position={[side * 0.275, 2.82, 0.085]}
                rotation={[0.02, side * -0.14, 0]}
                scale={[0.21, 0.57, 0.24]}
                geometry={SHARED_GEO.teacherBlazerPanel}
                material={blazerMat}
                castShadow
              />
              <mesh
                position={[side * 0.175, 3.21, 0.282]}
                rotation={[-0.14, side * 0.22, side * -0.34]}
                geometry={SHARED_GEO.teacherBlazerLapel}
                material={blazerMat}
              />
              <mesh
                position={[side * 0.255, 2.58, 0.298]}
                rotation={[Math.PI / 2, 0, 0]}
                geometry={SHARED_GEO.teacherBlazerButton}
                material={goldMat}
              />
            </group>
          ))}

          <mesh
            position={[0, 3.49, -0.02]}
            rotation={[Math.PI / 2 - 0.14, 0, Math.PI * 0.96]}
            geometry={SHARED_GEO.teacherBlazerCollar}
            material={blazerMat}
          />

          {/* Floating hands */}
          <mesh
            ref={leftHandRef}
            position={[-0.72, 2.72, 0.18]}
            geometry={SHARED_GEO.teacherHand}
            material={skinMat}
            castShadow
          />
          <mesh
            ref={rightHandRef}
            position={[0.72, 2.72, 0.18]}
            geometry={SHARED_GEO.teacherHand}
            material={skinMat}
            castShadow
          />

          {/* Neck */}
          <mesh
            position={[0, 3.63, 0]}
            geometry={SHARED_GEO.teacherNeck}
            material={skinMat}
          />

          {/* Head */}
          <group
            ref={headPivotRef}
            position={[0, 3.74, 0]}
            rotation={[tiltX, tiltY, tiltZ]}
          >
            <group position={[0, 0.66, 0]}>
              <mesh
                geometry={SHARED_GEO.teacherHead}
                material={skinMat}
                castShadow
                receiveShadow
              />
              <MessyBunHair
                hairColor={hairColor}
                scrunchieColor={scrunchieColor}
              />

              {SIDES.map((side) => (
                <HeadSurfaceAnchor
                  key={side}
                  yaw={side * (Math.PI / 2 - 0.08)}
                  pitch={0.05}
                  radius={HEAD_RADIUS - 0.05}
                >
                  <mesh
                    scale={[0.135, 0.165, 0.1]}
                    geometry={SHARED_GEO.unitSphereSm}
                    material={skinMat}
                  />
                  <mesh
                    position={[side * 0.02, -0.075, 0.08]}
                    geometry={SHARED_GEO.teacherPendantAndStud}
                    material={goldMat}
                  />
                </HeadSurfaceAnchor>
              ))}

              <HeadSurfaceAnchor
                yaw={-0.34}
                pitch={0.02}
                radius={HEAD_RADIUS - 0.014}
              >
                <group scale={[0.88, 0.88, 0.88]}>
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
                </group>
              </HeadSurfaceAnchor>
              <HeadSurfaceAnchor
                yaw={0.34}
                pitch={0.02}
                radius={HEAD_RADIUS - 0.014}
              >
                <group scale={[0.88, 0.88, 0.88]}>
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
                </group>
              </HeadSurfaceAnchor>

              {SIDES.map((side) => (
                <HeadSurfaceAnchor
                  key={side}
                  yaw={side * 0.6}
                  pitch={0.27}
                  radius={HEAD_RADIUS - 0.008}
                >
                  <mesh
                    scale={[0.095, 0.048, 0.018]}
                    geometry={SHARED_GEO.unitSphereTiny}
                    material={blushMat}
                  />
                </HeadSurfaceAnchor>
              ))}

              <HeadSurfaceAnchor
                yaw={0}
                pitch={0.28}
                radius={HEAD_RADIUS - 0.004}
              >
                <group scale={[0.92, 0.92, 0.92]}>
                  <Mouth shape={mouthShape} />
                </group>
              </HeadSurfaceAnchor>
            </group>
          </group>
        </group>
      </group>
    );
  }
);
