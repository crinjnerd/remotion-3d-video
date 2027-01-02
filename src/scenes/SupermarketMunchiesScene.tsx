import React, { useLayoutEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree, type Camera } from '@react-three/fiber';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  ChibiCharacter,
  EYE_COLORS,
  EmployeeVisor,
  GirlCharacter,
  GrandmaCharacter,
  SKIN_TONES,
  type MouthShape,
} from '../characters';
import {
  CerealBoxProp,
  ChipBagProp,
  MunchiesCart,
  VapeExhaleSmoke,
  VapeProp,
  computeVapeHitState,
  type VapeHitState,
} from '../props';
import { SupermarketExterior, SupermarketSet } from '../sets';
import { FriedHudOverlay, type HudPill } from './FriedHudOverlay';
import { WordCaptions } from './WordCaptions';
import {
  BEAT_TIMINGS,
  CAPTION_CHUNKS,
  SUPERMARKET_CLIPS,
  SUPERMARKET_TIMINGS,
  VAPE_HIT_WINDOWS,
  type SupermarketRole,
} from './supermarketMunchiesVoiceover';

type Vec3 = [number, number, number];

const CUBIC_IN_OUT = Easing.inOut(Easing.cubic);
const CLAMP_OPTS = {
  easing: CUBIC_IN_OUT,
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const BG_STYLE: React.CSSProperties = { backgroundColor: '#cfe2f3' };
const GL_CONFIG = { powerPreference: 'high-performance' as const };
const INITIAL_CAM_POS: Vec3 = [-0.92, 2.02, 25.35];
const CAMERA_CONFIG = {
  fov: 52,
  position: INITIAL_CAM_POS,
  near: 0.2,
  far: 180,
};

function lerpVec(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function getBeat(frame: number): { beat: number; t: number } {
  for (let b = 1; b <= 22; b++) {
    const r = BEAT_TIMINGS[b];
    if (r && frame < r.end) {
      const t = interpolate(frame, [r.start, r.end], [0, 1], CLAMP_OPTS);
      return { beat: b, t };
    }
  }
  return { beat: 22, t: 1 };
}

function combineVapeStates(
  frame: number,
  windows: Array<{ start: number; duration: number }>
): VapeHitState {
  for (const w of windows) {
    const s = computeVapeHitState(frame, w.start, w.duration);
    if (s.active) return s;
  }
  return computeVapeHitState(-999, 0, 100);
}

type SpeakingRole = Exclude<SupermarketRole, 'narrator'>;

const SPEAKING_WORD_RANGES: Record<SpeakingRole, Array<[number, number]>> = (() => {
  const ranges: Record<SpeakingRole, Array<[number, number]>> = {
    hero: [],
    friend: [],
    grandma: [],
    cashier: [],
    manager: [],
  };
  const dialogueClips = SUPERMARKET_CLIPS.filter(
    (c): c is typeof c & { role: SpeakingRole } => c.role !== 'narrator'
  );
  for (const chunk of CAPTION_CHUNKS) {
    for (const w of chunk.words) {
      const owner = dialogueClips.find(
        (c) =>
          w.startFrame >= c.startFrame - 2 &&
          w.startFrame < c.startFrame + c.durationFrames + 2
      );
      if (owner) {
        ranges[owner.role].push([w.startFrame, Math.max(w.startFrame + 3, w.endFrame)]);
      }
    }
  }
  return ranges;
})();

function getSpeakingMouth(
  frame: number,
  role: SpeakingRole,
  restShape: MouthShape
): MouthShape {
  const words = SPEAKING_WORD_RANGES[role];
  for (let i = 0; i < words.length; i++) {
    const [s, e] = words[i];
    if (frame >= s && frame <= e) {
      return Math.floor((frame - s) / 5) % 2 === 0 ? 'open-oval' : 'flat';
    }
  }
  return restShape;
}

/**
 * Interior front storefront glass wall (Z = +11.8) so reverse shots from Checkout
 * show authentic automatic sliding doors and bright daylight instead of an empty void.
 */
const InteriorFrontWall: React.FC = React.memo(() => (
  <group position={[0, 0, 11.8]}>
    {/* Upper wall fascia */}
    <mesh position={[0, 4.9, 0]}>
      <boxGeometry args={[30, 2.2, 0.25]} />
      <meshStandardMaterial color="#0071ce" roughness={0.48} />
    </mesh>
    <mesh position={[0, 3.8, -0.08]}>
      <boxGeometry args={[30, 0.16, 0.14]} />
      <meshStandardMaterial color="#ffc220" roughness={0.4} />
    </mesh>
    {/* Bright daylight glass panes */}
    <mesh position={[0, 1.9, 0.02]}>
      <planeGeometry args={[29.8, 3.8]} />
      <meshStandardMaterial
        color="#bae6fd"
        emissive="#e0f2fe"
        emissiveIntensity={0.45}
        roughness={0.14}
        metalness={0.25}
      />
    </mesh>
    {/* Aluminum mullions framing sliding doors */}
    {[-12, -8, -4, 0, 4, 8, 12].map((mx) => (
      <mesh key={mx} position={[mx, 1.9, -0.06]}>
        <boxGeometry args={[0.16, 3.85, 0.14]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.3} />
      </mesh>
    ))}
    {/* Side wall lower wing pillars */}
    <mesh position={[-14.2, 1.9, -0.05]}>
      <boxGeometry args={[1.6, 3.8, 0.22]} />
      <meshStandardMaterial color="#eef2f6" roughness={0.8} />
    </mesh>
    <mesh position={[14.2, 1.9, -0.05]}>
      <boxGeometry args={[1.6, 3.8, 0.22]} />
      <meshStandardMaterial color="#eef2f6" roughness={0.8} />
    </mesh>
  </group>
));

function applyCameraForFrame(camera: Camera, frame: number): void {
  const { beat, t } = getBeat(frame);
  let pos: Vec3;
  let look: Vec3;

  switch (beat) {
    case 1:
      // Parking lot establishing + Hero blinker inhale & smoke cloud
      pos = lerpVec([-0.92, 2.02, 25.35], [-0.72, 1.98, 24.75], t);
      look = [-0.35, 1.56, 20.6];
      break;
    case 2:
      // Friend rips blinker & blows cloud straight toward sky
      pos = lerpVec([0.95, 2.06, 25.25], [0.75, 2.0, 24.65], t);
      look = [0.35, 1.72, 20.6];
      break;
    case 3:
      // Walking inside for "one water" (looking down open Corridor A2-A3 toward Action Alley)
      pos = lerpVec([0.0, 2.38, 0.1], [0.0, 2.28, 0.65], t);
      look = [0.0, 1.52, 4.35];
      break;
    case 4:
      // Aisle 2 entrance — munchies hit like a freight train
      pos = lerpVec([0.0, 2.22, -2.65], [0.0, 2.1, -2.05], t);
      look = [0.0, 1.5, 1.45];
      break;
    case 5:
      // Hero close-up holding CRUNCHOS nacho chips
      pos = lerpVec([-0.22, 1.98, -2.5], [-0.12, 1.92, -2.1], t);
      look = [0.0, 1.52, 1.4];
      break;
    case 6:
      // Friend sneaking a blinker behind the Cheetos & exhaling over Aisle A2
      pos = lerpVec([-0.15, 2.04, -3.35], [0.05, 1.98, -2.85], t);
      look = [0.25, 1.65, 0.58];
      break;
    case 7:
      // Cart jumping to Level 1 snack haul!
      pos = lerpVec([-0.06, 2.86, -4.15], [-0.03, 2.68, -3.7], t);
      look = [0.0, 1.32, 0.35];
      break;
    case 8:
      // Hero munching directly out of an open CRUNCHOS bag in Aisle A2 (cart moved behind!)
      pos = lerpVec([0.15, 1.98, -2.35], [0.05, 1.92, -1.95], t);
      look = [-0.35, 1.52, 1.35];
      break;
    case 9:
      // Grandma rolls up beside Hero in wide-open Action Alley
      pos = lerpVec([-0.3, 2.15, 0.85], [-0.3, 2.08, 1.35], t);
      look = [-0.35, 1.48, 4.75];
      break;
    case 10:
      // Tight unobstructed Grandma reveal in Corridor A2-A3 — bloodshot eyes + Frosted Flakes!
      pos = lerpVec([-0.75, 1.9, 1.85], [-0.75, 1.84, 2.35], t);
      look = [-0.95, 1.46, 4.75];
      break;
    case 11:
      // Dairy/Frozen wall — Hero sneaks one more blinker by the milk (cart level 2)
      pos = lerpVec([-0.15, 2.08, -4.1], [-0.2, 2.02, -4.55], t);
      look = [0.15, 1.56, -8.2];
      break;
    case 12:
      // Checkout establishing shot — east of ProduceStand, towering Level 3 snack mountain!
      pos = lerpVec([-9.45, 2.95, 2.15], [-9.6, 2.75, 2.65], t);
      look = [-10.45, 1.35, 6.65];
      break;
    case 13:
      // Cashier scanning items — beep beep beep
      pos = lerpVec([-10.2, 2.15, 4.85], [-9.95, 2.08, 5.15], t);
      look = [-8.25, 1.46, 7.05];
      break;
    case 14:
      // Tight insert on glowing 42% vape resting on top of the black conveyor belt!
      pos = lerpVec([-10.65, 2.18, 9.55], [-10.35, 1.98, 9.15], t);
      look = [-9.2, 1.08, 7.95];
      break;
    case 15:
      // DEAD SILENCE — high wide shot, everybody turns to stare at Lane 1
      pos = lerpVec([-9.4, 3.95, 2.05], [-9.25, 3.75, 2.55], t);
      look = [-9.5, 1.3, 7.4];
      break;
    case 16:
      // Cashier deadpan holds up glowing vape (east of Lane 1 register pole, full vape centered!)
      pos = lerpVec([-8.65, 2.08, 3.8], [-8.55, 2.0, 4.15], t);
      look = [-8.58, 1.52, 7.0];
      break;
    case 17:
      // Hero nervous panic ("snack asthma")
      pos = lerpVec([-7.95, 2.05, 5.2], [-8.2, 1.98, 5.55], t);
      look = [-10.55, 1.54, 7.25];
      break;
    case 18:
      // Store manager walks straight over from Action Alley
      pos = lerpVec([-11.7, 2.25, 3.55], [-11.35, 2.12, 4.05], t);
      look = [-8.5, 1.5, 5.55];
      break;
    case 19:
      // Tense standoff — zoomed out and clear of the snack cart so both faces are visible
      pos = lerpVec([-10.1, 2.65, 2.8], [-9.95, 2.48, 3.3], t);
      look = [-9.8, 1.52, 6.35];
      break;
    case 20:
      // Store manager pulls out his own vape & rips a massive blinker + exhale!
      pos = lerpVec([-12.4, 2.15, 5.2], [-12.0, 2.08, 5.25], t);
      look = [-8.95, 1.62, 5.5];
      break;
    case 21:
      // BGM SLAMS BACK IN — Manager grins ("forgot the Oreos") + Hero + Cashier
      pos = lerpVec([-12.2, 2.18, 5.25], [-11.85, 2.12, 5.1], t);
      look = [-9.45, 1.56, 6.15];
      break;
    case 22:
    default:
      // Victory puff & wide celebration shot (east of ProduceStand)!
      pos = lerpVec([-9.75, 2.65, 2.35], [-9.6, 2.75, 1.95], t);
      look = [-10.15, 1.52, 6.55];
      break;
  }

  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  camera.updateProjectionMatrix();
}

const DynamicCamera: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  useLayoutEffect(() => {
    applyCameraForFrame(camera, frame);
  }, [camera, frame]);
  return null;
};

/**
 * Main Character: brown skin, forest-teal hoodie, sculpted locs, white/cyan over-ear
 * headphones, bloodshot eyes, full vape-hit choreography + exhale smoke + chip munching.
 */
const HeroActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat, t } = getBeat(frame);

  const vapeState = combineVapeStates(frame, [
    VAPE_HIT_WINDOWS.b01Hero,
    VAPE_HIT_WINDOWS.b11Hero,
    VAPE_HIT_WINDOWS.b22Hero,
  ]);

  let pos: Vec3 = [-0.82, 0, 20.6];
  let rotY = 0.22;
  let headBase: Vec3 = [0.04, 0.02, -0.04];
  let showVape = false;
  let showChipLeft = false;
  let showChipOpen = false;
  let leftHandOffset: Vec3 = [0, 0, 0];
  let leftHandRotation: Vec3 = [0, 0, 0];
  let rightHandOffset: Vec3 = vapeState.rightHandOffset;
  let rightHandRotation: Vec3 = vapeState.rightHandRotation;
  let mouthRest: MouthShape = 'wide-thin-smile';
  let smokeDir: Vec3 = [0, 0.42, 1.0];

  if (beat === 1) {
    pos = [-0.82, 0, 20.6];
    rotY = 0.2;
    showVape = true;
    smokeDir = [0.28, -0.05, 0.96];
  } else if (beat === 2) {
    pos = [-0.82, 0, 20.6];
    rotY = 0.58; // watch friend blow cloud to sky
    headBase = [-0.08, 0.14, 0];
  } else if (beat === 3) {
    pos = [-0.58, 0, 4.35];
    rotY = Math.PI;
  } else if (beat === 4) {
    pos = [0.0, 0, 1.45];
    rotY = Math.PI;
    mouthRest = 'open-oval';
  } else if (beat === 5) {
    pos = [0.0, 0, 1.4];
    rotY = Math.PI;
    showChipLeft = true;
    leftHandOffset = [0.22, 0.58, 0.48];
    leftHandRotation = [0.1, -0.35, -0.18];
    mouthRest = 'open-oval';
  } else if (beat === 6) {
    pos = [-0.48, 0, 1.75];
    rotY = Math.PI + 0.35;
  } else if (beat === 7) {
    pos = [-0.78, 0, 1.35];
    rotY = Math.PI + 0.22;
    mouthRest = 'smile';
  } else if (beat === 8) {
    pos = [-0.35, 0, 1.35];
    rotY = Math.PI;
    showChipOpen = true;
    leftHandOffset = [0.34, 0.46, 0.54];
    const chew = Math.sin(frame * 0.42);
    rightHandOffset = [-0.52, 0.52 + chew * 0.1, 0.6];
    mouthRest = chew > 0 ? 'open-oval' : 'flat';
  } else if (beat === 9 || beat === 10) {
    pos = [0.25, 0, 4.75];
    rotY = Math.PI + 0.35;
    mouthRest = 'flat';
  } else if (beat === 11) {
    pos = [-0.25, 0, -8.25];
    rotY = 0.15;
    showVape = true;
    smokeDir = [0.22, 0.05, 0.97];
  } else if (beat >= 12) {
    pos = [-10.55, 0, 7.25];
    rotY = Math.PI / 2;
    if (beat === 15 || beat === 16 || beat === 17) {
      mouthRest = 'open-oval';
      headBase = [0.04, 0.08, 0.05];
    }
    if (beat === 17) {
      // Awkward shrugging hands during "snack asthma"
      leftHandOffset = [-0.08, 0.28, 0.22];
      rightHandOffset = [0.08, 0.28, 0.22];
    }
    if (beat === 21) {
      mouthRest = 'smile';
      rotY = Math.PI * 0.72;
    }
    if (beat === 22) {
      rotY = Math.PI * 1.04; // face victory camera cleanly!
      showVape = true;
      mouthRest = 'smile';
      smokeDir = [0.18, 0.12, 0.97];
    }
  }

  const speaking = getSpeakingMouth(frame, 'hero', mouthRest);
  const mouthShape = vapeState.mouthOverride ?? speaking;

  const headTilt: Vec3 = [
    headBase[0] + vapeState.headTiltDelta[0],
    headBase[1] + vapeState.headTiltDelta[1],
    headBase[2] + vapeState.headTiltDelta[2],
  ];

  // Subtle walking bob inside B03
  const walkY = beat === 3 ? Math.abs(Math.sin(t * Math.PI * 6)) * 0.08 : 0;

  return (
    <group position={[pos[0], pos[1] + walkY, pos[2]]} rotation={[0, rotY, 0]} scale={0.86}>
      <ChibiCharacter
        skinColor={SKIN_TONES.brown.skin}
        blushColor={SKIN_TONES.brown.blush}
        eyeColor={EYE_COLORS.hazel}
        hairStyle="boy-locs"
        hairColor="#1d1512"
        outfit="hoodie"
        hoodieColor="#1d7874"
        accentColor="#fff4ec"
        pantsColor="#1e293b"
        shoeColor="#18181b"
        showHeadphones
        headphoneColor="#f1f5f9"
        headphoneAccentColor="#38bdf8"
        bloodshot={1.0}
        bloodshotSeed={13}
        squint={Math.min(0.92, 0.54 + vapeState.squintBoost)}
        mouthShape={mouthShape}
        headTilt={headTilt}
        cheekPuff={vapeState.cheekPuff}
        chestScale={vapeState.chestScale}
        leftHandOffset={leftHandOffset}
        rightHandOffset={rightHandOffset}
        leftHandRotation={leftHandRotation}
        rightHandRotation={rightHandRotation}
        autoBlink
        blinkSeed={2}
        idleBounce
        mouthChildren={
          <VapeExhaleSmoke
            exhaleProgress={vapeState.exhaleProgress}
            origin={[0, 0, 0.04]}
            direction={smokeDir}
            scale={1.0}
            seed={13}
          />
        }
        leftHandChildren={
          showChipLeft || showChipOpen ? (
            <ChipBagProp
              position={[0.04, 0.06, 0.14]}
              rotation={[0.08, 0.18, -0.05]}
              scale={0.96}
              variant="crunchos"
              open={showChipOpen}
            />
          ) : null
        }
        rightHandChildren={
          showVape ? (
            <VapeProp
              position={[-0.14, -0.22, 0.16]}
              scale={0.22}
              bodyColor="#2c3647"
              accentColor="#38bdf8"
              batteryPercent={Math.max(12, 64 - vapeState.batteryDrain)}
              puffIntensity={vapeState.puffIntensity * 0.78}
              showSmoke={false}
            />
          ) : null
        }
      />
    </group>
  );
});

/**
 * Friend ("Marcus"): tan skin, mustard hoodie, messy hair, vivid bloodshot eyes,
 * blows skyward vape cloud in B02 and sneaky Aisle A2 cloud in B06.
 */
const FriendActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat } = getBeat(frame);

  const vapeState = combineVapeStates(frame, [
    VAPE_HIT_WINDOWS.b02Friend,
    VAPE_HIT_WINDOWS.b06Friend,
  ]);

  let pos: Vec3 = [0.82, 0, 20.6];
  let rotY = -0.22;
  let showVape = false;
  let smokeDir: Vec3 = [-0.18, 0.35, 0.92];

  if (beat === 1 || beat === 2) {
    pos = [0.82, 0, 20.6];
    rotY = -0.2;
    showVape = beat === 2;
    smokeDir = [-0.18, 0.35, 0.92];
  } else if (beat === 3) {
    pos = [0.58, 0, 4.45];
    rotY = Math.PI;
  } else if (beat === 4 || beat === 5) {
    pos = [0.68, 0, 2.35];
    rotY = Math.PI - 0.16;
  } else if (beat === 6) {
    pos = [0.42, 0, 0.58];
    rotY = Math.PI - 0.16;
    showVape = true;
    smokeDir = [-0.25, 0.22, 0.94];
  } else if (beat === 7) {
    pos = [0.78, 0, 1.35];
    rotY = Math.PI - 0.2;
  } else if (beat === 8) {
    pos = [0.62, 0, 1.35];
    rotY = Math.PI - 0.2;
  } else if (beat === 9 || beat === 10) {
    pos = [1.15, 0, 5.15];
    rotY = Math.PI + 0.15;
  } else if (beat === 11) {
    pos = [1.05, 0, -8.15];
    rotY = -0.35;
  } else {
    pos = [-11.15, 0, 8.35];
    rotY = Math.PI * 0.42;
  }

  const speaking = getSpeakingMouth(frame, 'friend', 'smile');
  const mouthShape = vapeState.mouthOverride ?? speaking;

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={0.85}>
      <ChibiCharacter
        skinColor={SKIN_TONES.tan.skin}
        blushColor={SKIN_TONES.tan.blush}
        eyeColor={EYE_COLORS.green}
        hairStyle="boy-messy"
        hairColor="#4a3122"
        outfit="hoodie"
        hoodieColor="#e5a01d"
        accentColor="#fff4ec"
        pantsColor="#283448"
        bloodshot={1.0}
        bloodshotSeed={29}
        squint={Math.min(0.92, 0.52 + vapeState.squintBoost)}
        mouthShape={mouthShape}
        headTilt={[
          0.02 + vapeState.headTiltDelta[0],
          vapeState.headTiltDelta[1],
          vapeState.headTiltDelta[2],
        ]}
        cheekPuff={vapeState.cheekPuff}
        chestScale={vapeState.chestScale}
        rightHandOffset={vapeState.rightHandOffset}
        rightHandRotation={vapeState.rightHandRotation}
        autoBlink
        blinkSeed={9}
        idleBounce
        mouthChildren={
          <VapeExhaleSmoke
            exhaleProgress={vapeState.exhaleProgress}
            origin={[0, 0, 0.04]}
            direction={smokeDir}
            scale={1.05}
            seed={29}
          />
        }
        rightHandChildren={
          showVape ? (
            <VapeProp
              position={[-0.14, -0.22, 0.16]}
              scale={0.22}
              bodyColor="#2c3647"
              accentColor="#38bdf8"
              batteryPercent={Math.max(12, 61 - vapeState.batteryDrain)}
              puffIntensity={vapeState.puffIntensity * 0.78}
              showSmoke={false}
            />
          ) : null
        }
      />
    </group>
  );
});

const GrandmaActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat } = getBeat(frame);
  if (beat < 9) return null;

  const isCheckout = beat >= 12;
  const pos: Vec3 = isCheckout ? [-10.55, 0, 9.65] : [-0.95, 0, 4.75];
  const rotY = isCheckout ? Math.PI : Math.PI - 0.25;
  const mouthShape = getSpeakingMouth(frame, 'grandma', 'smile');

  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <GrandmaCharacter
        scale={0.72}
        bloodshot={1.0}
        bloodshotSeed={41}
        squint={0.56}
        mouthShape={mouthShape}
        autoBlink
        blinkSeed={15}
        idleBounce
      />
      {/* Frosted Flakes box held out in B09–B10 */}
      {!isCheckout && (
        <CerealBoxProp
          position={[0.38, 0.96, 0.42]}
          rotation={[0.05, -0.25, 0.08]}
          variant="frosted"
          scale={0.95}
        />
      )}
    </group>
  );
});

const CashierActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat } = getBeat(frame);
  const mouthShape = getSpeakingMouth(frame, 'cashier', beat === 15 || beat === 16 ? 'flat' : 'smile');
  const holdingVape = beat === 16 || beat === 17;
  const rotY = beat === 16 ? -Math.PI * 0.88 : -Math.PI / 2;

  return (
    <group position={[-8.25, 0, 7.05]} rotation={[0, rotY, 0]} scale={0.78}>
      <GirlCharacter
        hoodieColor="#0071ce"
        pantsColor="#1f2937"
        hairStyle="girl-ponytail"
        hairColor="#2b1f1a"
        hairAccentColor="#ffc220"
        skinColor={SKIN_TONES.eastAsian.skin}
        blushColor={SKIN_TONES.eastAsian.blush}
        eyeColor={EYE_COLORS.brown}
        bloodshot={0.96}
        bloodshotSeed={53}
        squint={0.48}
        mouthShape={mouthShape}
        rightHandOffset={holdingVape ? [-0.08, 0.78, 0.62] : [0, 0, 0]}
        autoBlink
        blinkSeed={5}
        idleBounce
        rightHandChildren={
          holdingVape ? (
            <VapeProp
              position={[-0.12, -0.14, 0.14]}
              rotation={[0.1, -0.3, 0.08]}
              scale={0.22}
              bodyColor="#2c3647"
              accentColor="#38bdf8"
              batteryPercent={42}
              puffIntensity={0.75}
              showSmoke={false}
            />
          ) : null
        }
      />
    </group>
  );
});

/**
 * Store Manager twist: walks over deadpan, pulls out matching royal-blue/gold vape,
 * rips a blinker & blows a huge cloud in B20, then recommends Oreos in B21!
 */
const ManagerActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat, t } = getBeat(frame);
  if (beat < 18) return null;

  const vapeState = computeVapeHitState(
    frame,
    VAPE_HIT_WINDOWS.b20Manager.start,
    VAPE_HIT_WINDOWS.b20Manager.duration
  );

  let pos: Vec3 = [-8.95, 0, 5.5];
  if (beat === 18) {
    pos = lerpVec([-5.4, 0, 4.75], [-8.95, 0, 5.5], t);
  }
  const walkY = beat === 18 ? Math.abs(Math.sin(t * Math.PI * 5)) * 0.09 : 0;
  const rotY =
    beat === 22
      ? -Math.PI * 0.78
      : beat === 21
        ? -Math.PI * 0.62
        : -Math.PI / 2;
  const showVape = beat >= 20;
  const mouthShape =
    vapeState.mouthOverride ?? getSpeakingMouth(frame, 'manager', beat === 21 ? 'smile' : 'flat');

  return (
    <group position={[pos[0], pos[1] + walkY, pos[2]]} rotation={[0, rotY, 0]} scale={0.9}>
      <ChibiCharacter
        outfit="shirt"
        hoodieColor="#0071ce"
        accentColor="#ffc220"
        pantsColor="#1e293b"
        skinColor={SKIN_TONES.light.skin}
        blushColor={SKIN_TONES.light.blush}
        hairStyle="boy-swept"
        hairColor="#3d271a"
        eyeColor={EYE_COLORS.hazel}
        bloodshot={1.0}
        bloodshotSeed={67}
        squint={Math.min(0.92, 0.58 + vapeState.squintBoost)}
        mouthShape={mouthShape}
        headTilt={[
          vapeState.headTiltDelta[0],
          vapeState.headTiltDelta[1],
          vapeState.headTiltDelta[2],
        ]}
        cheekPuff={vapeState.cheekPuff}
        chestScale={vapeState.chestScale}
        rightHandOffset={vapeState.rightHandOffset}
        rightHandRotation={vapeState.rightHandRotation}
        autoBlink
        blinkSeed={21}
        idleBounce
        headChildren={
          <EmployeeVisor
            position={[0, 0.34, 0.08]}
            headRadius={0.82}
            color="#0071ce"
            trimColor="#ffc220"
          />
        }
        mouthChildren={
          <VapeExhaleSmoke
            exhaleProgress={vapeState.exhaleProgress}
            origin={[0, 0, 0.04]}
            direction={[0.26, -0.04, 0.96]}
            scale={1.12}
            seed={67}
          />
        }
        rightHandChildren={
          showVape ? (
            <VapeProp
              position={[-0.14, -0.22, 0.16]}
              scale={0.22}
              bodyColor="#004c91"
              accentColor="#ffc220"
              batteryPercent={Math.max(12, 77 - vapeState.batteryDrain)}
              puffIntensity={vapeState.puffIntensity * 0.78}
              showSmoke={false}
            />
          ) : null
        }
      />
    </group>
  );
});

/**
 * All 3 background shoppers — EVERY single one has vivid bloodshot eyes!
 * They snap around toward Checkout Lane 1 when the music cuts at Beat 15.
 */
const BackgroundShoppers: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const b15 = BEAT_TIMINGS[15];
  const turnT = b15
    ? interpolate(frame, [b15.start, b15.start + 14], [0, 1], CLAMP_OPTS)
    : 0;

  return (
    <group>
      {/* Shopper 1: near Produce/A1 */}
      <ChibiCharacter
        position={[-7.8, 0, 1.8]}
        rotation={[0, 0.25 + (-0.5 - 0.25) * turnT, 0]}
        scale={0.78}
        hoodieColor="#dc2626"
        pantsColor="#1e3a5f"
        hairStyle="boy-spiky"
        hairColor="#2a1f18"
        skinColor={SKIN_TONES.fair.skin}
        blushColor={SKIN_TONES.fair.blush}
        eyeColor={EYE_COLORS.blue}
        bloodshot={0.95}
        bloodshotSeed={71}
        squint={0.5}
        mouthShape="flat"
        autoBlink
        blinkSeed={31}
      />
      {/* Shopper 2: in line behind Lane 2 */}
      <GirlCharacter
        position={[-5.95, 0, 9.2]}
        rotation={[0, Math.PI + (-Math.PI * 0.55 - Math.PI) * turnT, 0]}
        scale={0.76}
        hoodieColor="#a78bfa"
        pantsColor="#33415c"
        hairStyle="girl-bob"
        hairColor="#5c3a21"
        skinColor={SKIN_TONES.deep.skin}
        blushColor={SKIN_TONES.deep.blush}
        eyeColor={EYE_COLORS.amber}
        bloodshot={0.95}
        bloodshotSeed={83}
        squint={0.48}
        mouthShape="flat"
        autoBlink
        blinkSeed={37}
      />
      {/* Shopper 3: near Self-Checkout */}
      <ChibiCharacter
        position={[3.8, 0, 6.2]}
        rotation={[0, Math.PI + (-Math.PI * 0.5 - Math.PI) * turnT, 0]}
        scale={0.78}
        hoodieColor="#81b29a"
        pantsColor="#2b303a"
        hairStyle="boy-bowl"
        hairColor="#1c1816"
        skinColor={SKIN_TONES.tan.skin}
        blushColor={SKIN_TONES.tan.blush}
        eyeColor={EYE_COLORS.brown}
        bloodshot={0.95}
        bloodshotSeed={97}
        squint={0.52}
        mouthShape="flat"
        autoBlink
        blinkSeed={43}
      />
    </group>
  );
});

const SceneCart: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat } = getBeat(frame);

  let pos: Vec3 = [0.0, 0, 2.95];
  let rotY = 0;
  let fillLevel: 0 | 1 | 2 | 3 = 0;

  if (beat <= 3) {
    pos = [0.0, 0, 2.95];
    rotY = 0;
    fillLevel = 0;
  } else if (beat <= 6) {
    pos = [0.45, 0, 2.4];
    rotY = 0.08;
    fillLevel = 0;
  } else if (beat === 7) {
    pos = [0.0, 0, 0.35];
    rotY = 0.12;
    fillLevel = 1;
  } else if (beat === 8) {
    pos = [0.55, 0, 2.15];
    rotY = 0.18;
    fillLevel = 1;
  } else if (beat <= 10) {
    pos = [0.95, 0, 4.15];
    rotY = -0.25;
    fillLevel = 1;
  } else if (beat === 11) {
    pos = [0.65, 0, -7.25];
    rotY = 0.18;
    fillLevel = 2;
  } else {
    pos = [-11.35, 0, 6.1];
    rotY = 0.32;
    fillLevel = 3;
  }

  return <MunchiesCart position={pos} rotation={[0, rotY, 0]} fillLevel={fillLevel} />;
});

/**
 * Snacks + glowing 42% vape sliding along Checkout Lane 1 conveyor belt (Beats 13-15).
 */
const ConveyorItems: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const { beat, t } = getBeat(frame);
  if (beat < 13 || beat > 15) return null;

  const slideZ = beat === 13 ? 8.35 - t * 0.45 : beat === 14 ? 8.45 - t * 0.6 : 7.85;

  return (
    <group>
      <ChipBagProp position={[-9.2, 1.09, 7.2]} rotation={[0.45, 0.2, 0.15]} scale={0.78} variant="crunchos" />
      <CerealBoxProp position={[-9.32, 1.15, 7.55]} rotation={[0.0, 0.15, 0.0]} scale={0.72} variant="loops" />
      {beat >= 14 && (
        <VapeProp
          position={[-9.2, 1.08, slideZ]}
          rotation={[0.25, -0.55, Math.PI * 0.45]}
          scale={0.28}
          bodyColor="#2c3647"
          accentColor="#38bdf8"
          batteryPercent={42}
          puffIntensity={0.78}
          showSmoke={beat === 14 || beat === 15}
        />
      )}
    </group>
  );
});

const MemoSupermarketExterior = React.memo(SupermarketExterior);
const MemoSupermarketSet = React.memo(SupermarketSet);
const StaticSetShell: React.FC<{ isExterior: boolean }> = React.memo(
  ({ isExterior }) =>
    isExterior ? (
      <MemoSupermarketExterior showVehicles />
    ) : (
      <>
        <color attach="background" args={['#dfe6ee']} />
        <MemoSupermarketSet />
        <InteriorFrontWall />
      </>
    )
);

const SceneStage: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const isExterior = frame < BEAT_TIMINGS[3].start;

  return (
    <>
      <StaticSetShell isExterior={isExterior} />
      {!isExterior && (
        <>
          <BackgroundShoppers />
          <GrandmaActor />
          <CashierActor />
          <ManagerActor />
          <SceneCart />
          <ConveyorItems />
        </>
      )}
      <HeroActor />
      <FriendActor />
    </>
  );
});

export const SupermarketMunchiesScene: React.FC = () => {
  const { width, height } = useVideoConfig();

  const hudPills: HudPill[] = useMemo(
    () => [
      {
        startFrame: BEAT_TIMINGS[1].start,
        endFrame: BEAT_TIMINGS[2].end,
        eyebrow: 'SUPERMART PARKING LOT',
        title: '4:20 PM • COMPLETELY FRIED',
        tone: 'dark',
      },
      {
        startFrame: BEAT_TIMINGS[3].start,
        endFrame: BEAT_TIMINGS[3].end,
        eyebrow: 'MISSION',
        title: '1 Water • In & Out',
        tone: 'dark',
      },
      {
        startFrame: BEAT_TIMINGS[4].start,
        endFrame: BEAT_TIMINGS[5].end,
        eyebrow: 'AISLE A2',
        title: 'SNACKS & CHIPS',
        tone: 'gold',
      },
      {
        startFrame: BEAT_TIMINGS[7].start,
        endFrame: BEAT_TIMINGS[8].end,
        eyebrow: 'CART STATUS',
        title: '42 SNACKS • 0 WATERS',
        tone: 'alert',
      },
      {
        startFrame: BEAT_TIMINGS[10].start,
        endFrame: BEAT_TIMINGS[10].end,
        eyebrow: 'THREAT LEVEL',
        title: 'GRANDMA IS ON MARS',
        tone: 'gold',
      },
      {
        startFrame: BEAT_TIMINGS[12].start,
        endFrame: BEAT_TIMINGS[13].end,
        eyebrow: 'CHECKOUT • LANE 1',
        title: 'TOTAL: $148.92',
        tone: 'dark',
      },
      {
        startFrame: BEAT_TIMINGS[14].start,
        endFrame: BEAT_TIMINGS[16].end,
        eyebrow: 'SCANNER ALERT',
        title: 'ITEM NOT FOUND: VAPE',
        tone: 'alert',
      },
      {
        startFrame: BEAT_TIMINGS[18].start,
        endFrame: BEAT_TIMINGS[20].end,
        eyebrow: 'SECURITY CHECK',
        title: 'MANAGER APPROACHING',
        tone: 'alert',
      },
      {
        startFrame: BEAT_TIMINGS[21].start,
        endFrame: BEAT_TIMINGS[22].end,
        eyebrow: 'EMPLOYEE DISCOUNT',
        title: 'APPROVED • +2 OREOS',
        tone: 'success',
      },
    ],
    []
  );

  // Sync SFX frames precisely
  const vapeSfxFrames = useMemo(
    () => [
      VAPE_HIT_WINDOWS.b01Hero.start + 18,
      VAPE_HIT_WINDOWS.b02Friend.start + 18,
      VAPE_HIT_WINDOWS.b06Friend.start + 18,
      VAPE_HIT_WINDOWS.b11Hero.start + 18,
      VAPE_HIT_WINDOWS.b20Manager.start + 18,
      VAPE_HIT_WINDOWS.b22Hero.start + 18,
    ],
    []
  );

  const b13Start = BEAT_TIMINGS[13].start;
  const b14Start = BEAT_TIMINGS[14].start;
  const b15Start = BEAT_TIMINGS[15].start;
  const bgmStop = SUPERMARKET_TIMINGS.bgmStopFrame;
  const bgmResume = SUPERMARKET_TIMINGS.bgmResumeFrame;

  return (
    <AbsoluteFill style={BG_STYLE}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        gl={GL_CONFIG}
        camera={CAMERA_CONFIG}
      >
        <DynamicCamera />
        <SceneStage />
      </ThreeCanvas>

      {/* Groovy BGM: cuts dead silent at Beat 15, slams back in at Beat 21! */}
      <Sequence from={0} durationInFrames={bgmStop}>
        <Audio src={staticFile('audio/sm-bgm.mp3')} volume={0.16} />
      </Sequence>
      <Sequence
        from={bgmResume}
        durationInFrames={Math.max(1, SUPERMARKET_TIMINGS.totalFrames - bgmResume)}
      >
        <Audio src={staticFile('audio/sm-bgm.mp3')} volume={0.18} startFrom={600} />
      </Sequence>

      {/* Voiceover narration + multi-character dialogue */}
      {SUPERMARKET_CLIPS.map((clip) => (
        <Sequence
          key={`${clip.fileName}-${clip.startFrame}`}
          from={clip.startFrame}
          durationInFrames={clip.durationFrames}
        >
          <Audio src={staticFile(`audio/${clip.fileName}`)} volume={clip.volume ?? 1} />
        </Sequence>
      ))}

      {/* Synced vape inhale/exhale SFX */}
      {vapeSfxFrames.map((sf, idx) => (
        <Sequence key={`vape-sfx-${idx}`} from={sf} durationInFrames={135}>
          <Audio src={staticFile('audio/sm-sfx-vape.mp3')} volume={0.2} />
        </Sequence>
      ))}

      {/* Barcode scanner beeps x3 in B13 */}
      {[b13Start + 45, b13Start + 82, b13Start + 118].map((bf, idx) => (
        <Sequence key={`beep-${idx}`} from={bf} durationInFrames={12}>
          <Audio src={staticFile('audio/sm-sfx-beep.mp3')} volume={0.48} />
        </Sequence>
      ))}

      {/* Register error buzz when vape slides onto belt in B14 */}
      <Sequence from={b14Start + 92} durationInFrames={30}>
        <Audio src={staticFile('audio/sm-sfx-error.mp3')} volume={0.55} />
      </Sequence>

      {/* Vinyl tape-stop at exact moment music cuts in B15 */}
      <Sequence from={b15Start} durationInFrames={26}>
        <Audio src={staticFile('audio/sm-sfx-record-stop.mp3')} volume={0.62} />
      </Sequence>

      <FriedHudOverlay pills={hudPills} />
      <WordCaptions chunks={CAPTION_CHUNKS} />
    </AbsoluteFill>
  );
};
