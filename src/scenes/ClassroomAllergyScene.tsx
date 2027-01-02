import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree, type Camera } from '@react-three/fiber';
import {
  CanvasTexture,
  CylinderGeometry,
  Group,
  PlaneGeometry,
  RepeatWrapping,
  SphereGeometry,
  SRGBColorSpace,
} from 'three';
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
  GirlCharacter,
  SKIN_TONES,
  TeacherCharacter,
  type MouthShape,
} from '../characters';
import {
  getStandardMat,
  getTransparentStandardMat,
} from '../characters/sharedResources';
import { PencilPouchProp, VapeProp } from '../props';
import { ClassroomSet, DESK_HEIGHT, DeskProp } from '../sets';
import {
  BEAT_TIMINGS,
  CAPTION_CHUNKS,
  CLASSROOM_ALLERGY_CLIPS,
} from './classroomAllergyVoiceover';
import { WordCaptions } from './WordCaptions';

let cachedRearFloorTex: CanvasTexture | null = null;
let cachedWhiteboardTex: CanvasTexture | null = null;

/**
 * Generates (and caches) a wood plank texture matching ClassroomSet for the rear classroom extension.
 */
function getRearFloorTexture(): CanvasTexture {
  if (cachedRearFloorTex) {
    return cachedRearFloorTex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#c89b6d';
    ctx.fillRect(0, 0, 512, 512);
    const rows = 8;
    const rowH = 512 / rows;
    const palette = ['#c99a6a', '#be8e5f', '#d1a475', '#c29263'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * 128;
      for (let c = -1; c < 3; c++) {
        ctx.fillStyle = palette[(r * 3 + c + 4) % palette.length];
        ctx.fillRect(c * 256 + offset, r * rowH, 256, rowH);
        ctx.strokeStyle = 'rgba(98, 63, 34, 0.25)';
        ctx.lineWidth = 3;
        ctx.strokeRect(c * 256 + offset, r * rowH, 256, rowH);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(6, 2);
  texture.needsUpdate = true;
  cachedRearFloorTex = texture;
  return texture;
}

const BULLETIN_NOTES: ReadonlyArray<{
  pos: [number, number, number];
  c: string;
}> = [
  { pos: [-0.85, 0.22, -0.06], c: '#fef08a' },
  { pos: [0.0, 0.18, -0.06], c: '#bfdbfe' },
  { pos: [0.85, 0.24, -0.06], c: '#bbf7d0' },
  { pos: [-0.42, -0.34, -0.06], c: '#fecaca' },
  { pos: [0.52, -0.3, -0.06], c: '#f8fafc' },
];

const NOTE_GEO = new PlaneGeometry(0.56, 0.42);

/**
 * Extends the rear of the classroom (z = 9.5 .. 14.1) with matching wood floor,
 * walls, sage wainscoting, ceiling, and rear bulletin board.
 */
const ClassroomRearExtension: React.FC = React.memo(() => {
  const floorTex = useMemo(() => getRearFloorTexture(), []);

  const extDepth = 4.6;
  const extCenterZ = 9.5 + extDepth / 2; // 11.8
  const rearWallZ = 9.5 + extDepth; // 14.1
  const roomWidth = 13;
  const roomHeight = 6.2;

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, extCenterZ]}
        receiveShadow
      >
        <planeGeometry args={[roomWidth, extDepth]} />
        <meshStandardMaterial
          map={floorTex}
          roughness={0.78}
          metalness={0.02}
        />
      </mesh>

      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, roomHeight, extCenterZ]}
      >
        <planeGeometry args={[roomWidth, extDepth]} />
        <meshStandardMaterial color="#f5ede0" roughness={0.9} />
      </mesh>

      {/* Extended left wall */}
      <mesh
        position={[-roomWidth / 2, roomHeight / 2, extCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[extDepth, roomHeight]} />
        <meshStandardMaterial color="#f0e3cc" roughness={0.88} />
      </mesh>
      <mesh
        position={[-roomWidth / 2 + 0.01, 0.8, extCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <planeGeometry args={[extDepth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      <mesh position={[-roomWidth / 2 + 0.035, 1.6, extCenterZ]}>
        <boxGeometry args={[0.07, 0.09, extDepth]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>

      {/* Extended right wall */}
      <mesh
        position={[roomWidth / 2, roomHeight / 2, extCenterZ]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[extDepth, roomHeight]} />
        <meshStandardMaterial color="#efe0c8" roughness={0.88} />
      </mesh>
      <mesh
        position={[roomWidth / 2 - 0.01, 0.8, extCenterZ]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[extDepth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      <mesh position={[roomWidth / 2 - 0.035, 1.6, extCenterZ]}>
        <boxGeometry args={[0.07, 0.09, extDepth]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>

      {/* Rear classroom wall */}
      <mesh
        position={[0, roomHeight / 2, rearWallZ]}
        rotation={[0, Math.PI, 0]}
        receiveShadow
      >
        <planeGeometry args={[roomWidth, roomHeight]} />
        <meshStandardMaterial color="#f2e6cf" roughness={0.88} />
      </mesh>
      <mesh
        position={[0, 0.8, rearWallZ - 0.01]}
        rotation={[0, Math.PI, 0]}
      >
        <planeGeometry args={[roomWidth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.6, rearWallZ - 0.035]}>
        <boxGeometry args={[roomWidth, 0.09, 0.07]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.09, rearWallZ - 0.035]}>
        <boxGeometry args={[roomWidth, 0.18, 0.07]} />
        <meshStandardMaterial color="#9a683e" roughness={0.7} />
      </mesh>

      {/* Cork bulletin board on rear wall */}
      <group position={[-2.2, 2.75, rearWallZ - 0.06]}>
        <mesh>
          <boxGeometry args={[3.1, 1.65, 0.08]} />
          <meshStandardMaterial color="#a47148" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0, -0.045]}>
          <boxGeometry args={[2.9, 1.45, 0.02]} />
          <meshStandardMaterial color="#c89666" roughness={0.88} />
        </mesh>
        {BULLETIN_NOTES.map((note, idx) => (
          <mesh
            key={idx}
            position={note.pos}
            rotation={[0, Math.PI, 0]}
            geometry={NOTE_GEO}
            material={getStandardMat(note.c, 0.85, 0.01)}
          />
        ))}
      </group>

      {/* Warm fill light in rear area */}
      <pointLight
        position={[0, 4.75, 7.6]}
        color="#ffecc7"
        intensity={1.05}
        distance={11}
        decay={2}
      />
    </group>
  );
});

/**
 * Generates (and caches) a clean glossy whiteboard texture with colorful dry-erase lesson notes.
 */
function getWhiteboardTexture(): CanvasTexture {
  if (cachedWhiteboardTex) {
    return cachedWhiteboardTex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.fillRect(80, 60, 420, 120);

    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 58px system-ui, sans-serif';
    ctx.fillText('ALGEBRA REVIEW', 72, 108);

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(72, 126, 540, 8);

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillText('•  Linear equations: solve for x', 84, 212);
    ctx.fillText('•  2x + 4 = 12   →   x = 4', 84, 290);
    ctx.fillText('•  Chapter 5 Quiz: Friday', 84, 368);

    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(855, 290, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(855, 294, 36, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(832, 272, 8, 0, Math.PI * 2);
    ctx.arc(878, 272, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  cachedWhiteboardTex = tex;
  return tex;
}

const MARKER_GEO = new CylinderGeometry(0.025, 0.025, 0.24, 8);
const MARKERS: ReadonlyArray<{ x: number; c: string }> = [
  { x: -1.1, c: '#2563eb' },
  { x: -0.75, c: '#dc2626' },
  { x: -0.4, c: '#16a34a' },
  { x: -0.05, c: '#111827' },
];

const ClassroomWhiteboard: React.FC<{ position: [number, number, number] }> =
  React.memo(({ position }) => {
    const tex = useMemo(() => getWhiteboardTexture(), []);

    return (
      <group position={position}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.55, 2.78, 0.12]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.7}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[6.28, 2.52]} />
          <meshStandardMaterial map={tex} roughness={0.18} metalness={0.04} />
        </mesh>
        <mesh position={[0, -1.36, 0.16]}>
          <boxGeometry args={[4.8, 0.09, 0.22]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        {MARKERS.map((m) => (
          <mesh
            key={m.x}
            position={[m.x, -1.29, 0.18]}
            rotation={[0, 0, Math.PI / 2]}
            geometry={MARKER_GEO}
            material={getStandardMat(m.c, 0.35, 0.02)}
          />
        ))}
        <mesh position={[0.65, -1.28, 0.18]}>
          <boxGeometry args={[0.26, 0.08, 0.11]} />
          <meshStandardMaterial color="#334155" roughness={0.85} />
        </mesh>
      </group>
    );
  });

// Hero boy sits in the center of Row 3, with all classmates spread out wider across 3 rows.
const HERO_DESK_Z = 1.15;
const HERO_BOY_Z = 1.88;
const HERO_POUCH_Z = 1.18;

const CUBIC_IN_OUT = Easing.inOut(Easing.cubic);
const CLAMP_OPTS = {
  easing: CUBIC_IN_OUT,
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const INITIAL_CAMERA_POS: [number, number, number] = [0.85, 5.0, 11.8];
const GL_CONFIG = { powerPreference: 'high-performance' as const };
const CAMERA_CONFIG = {
  fov: 58,
  position: INITIAL_CAMERA_POS,
  near: 0.15,
  far: 60,
};
const BG_STYLE: React.CSSProperties = { backgroundColor: '#eadbc2' };

type Vec3 = [number, number, number];

function lerpVec(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function getBeat(frame: number): { beat: number; t: number } {
  for (let b = 1; b <= 26; b++) {
    const r = BEAT_TIMINGS[b];
    if (r && frame < r.end) {
      const t = interpolate(frame, [r.start, r.end], [0, 1], CLAMP_OPTS);
      return { beat: b, t };
    }
  }
  return { beat: 26, t: 1 };
}

const SMOKE_GEO = new SphereGeometry(0.065, 10, 10);

function applyCameraForFrame(camera: Camera, frame: number): void {
  const { beat, t } = getBeat(frame);

  let pos: Vec3;
  let look: Vec3;

  switch (beat) {
    case 1:
      // Wide classroom establishing shot
      pos = lerpVec([0.95, 5.2, 12.6], [0.55, 4.85, 11.8], t);
      look = [0.0, 1.25, -1.55];
      break;
    case 2:
      // Hero close-up: forward of Row 2, generous headroom
      pos = lerpVec([1.72, 2.85, -0.35], [1.45, 2.7, -0.12], t);
      look = [0.0, 1.48, HERO_BOY_Z - 0.1];
      break;
    case 3:
      // Pencil pouch close-up with 64% glowing vape (clear of Row 2)
      pos = lerpVec([0.82, 2.38, -0.2], [0.58, 2.15, 0.08], t);
      look = [0.28, DESK_HEIGHT + 0.14, HERO_POUCH_Z];
      break;
    case 4:
      // Digital wall clock insert (10:15) — forward of Row 1
      pos = lerpVec([0.35, 4.5, -3.95], [0.1, 4.45, -4.55], t);
      look = [0.0, 4.42, -7.35];
      break;
    case 5:
      // Whiteboard close-up on the green smiley face — clean, clear of teacher
      pos = lerpVec([2.55, 2.5, -4.85], [2.45, 2.45, -5.25], t);
      look = [2.25, 2.42, -7.32];
      break;
    case 6:
      // Hero tries to look normal ("Act casual.") — forward of Row 2 left
      pos = lerpVec([-1.68, 2.82, -0.32], [-1.38, 2.68, -0.1], t);
      look = [0.0, 1.5, HERO_BOY_Z - 0.08];
      break;
    case 7:
      // Hero raises hand nervously ("Bad move.") — forward of Row 2 right
      pos = lerpVec([1.68, 2.82, -0.32], [1.38, 2.68, -0.1], t);
      look = [0.0, 1.55, HERO_BOY_Z - 0.08];
      break;
    case 8:
      // Teacher locks eyes ("Ooh, a volunteer!") — open right aisle gap between Row 1 desks
      pos = lerpVec([1.28, 3.18, -2.55], [1.35, 3.05, -2.95], t);
      look = [1.38, 2.68, -6.12];
      break;
    case 9:
      // Hero panic zoom ("Oh, fuck. She wants you to solve it.") — forward of Row 2
      pos = lerpVec([1.42, 2.7, -0.28], [1.12, 2.55, -0.02], t);
      look = [0.0, 1.52, HERO_BOY_Z - 0.08];
      break;
    case 10:
      // Hero leans toward middle-row kid — wide right-aisle two-shot showing both cleanly inside frame
      pos = lerpVec([4.35, 2.95, 0.72], [4.05, 2.85, 0.6], t);
      look = [0.0, 1.45, 0.32];
      break;
    case 11:
      // Middle-row kid deadpans ("It's on the board.") — zoomed out cleanly, forward of Row 3 left student
      pos = lerpVec([-2.45, 2.82, 1.32], [-2.2, 2.72, 1.05], t);
      look = [0.0, 1.42, -0.92];
      break;
    case 12:
      // Snap back to whiteboard equation (2x + 4 = 12 → x = 4) — clear view above Row 1 gap
      pos = lerpVec([-1.42, 3.38, -2.25], [-1.32, 3.22, -2.65], t);
      look = [-0.55, 2.52, -7.32];
      break;
    case 13:
      // Wide shot: hero walks up aisle like a surgeon
      pos = lerpVec([-2.2, 4.15, 6.4], [-1.85, 3.65, 2.8], t);
      look = [0.1, 1.7, -2.5];
      break;
    case 14:
      // Wide 3/4 front-profile shot: Hero faces the whiteboard (-X, -Z), full head + marker + board visible!
      pos = lerpVec([-3.38, 2.42, -4.95], [-3.08, 2.34, -5.12], t);
      look = [-0.32, 1.9, -6.58];
      break;
    case 15:
      // Silent wide room ("Nothing. Nobody moves.")
      pos = lerpVec([0.55, 5.15, 11.4], [0.25, 4.95, 10.9], t);
      look = [0.0, 1.7, -3.5];
      break;
    case 16:
      // Teacher turns and stares at x = 4 on the whiteboard — full body + board in open right aisle
      pos = lerpVec([1.92, 3.25, -2.35], [1.82, 3.12, -2.75], t);
      look = [0.75, 2.6, -6.55];
      break;
    case 17:
      // Hero tight nervous shot at the board — generous headroom, zero obstruction
      pos = lerpVec([-1.85, 2.38, -3.75], [-1.58, 2.28, -4.05], t);
      look = [-0.45, 1.85, -6.25];
      break;
    case 18:
      // Teacher turns back toward class ("No, seriously… how did you get that?") — open right aisle
      pos = lerpVec([1.48, 3.18, -2.5], [1.45, 3.05, -2.9], t);
      look = [1.32, 2.68, -6.12];
      break;
    case 19:
      // Pencil pouch lights up on hero's empty desk (forward of Row 2)
      pos = lerpVec([0.92, 2.42, -0.25], [0.7, 2.22, 0.05], t);
      look = [0.28, DESK_HEIGHT + 0.14, HERO_POUCH_Z];
      break;
    case 20:
      // Tight zoom on self-firing 64% vape + smoke puff
      pos = lerpVec([0.65, 2.15, 0.08], [0.5, 2.02, 0.28], t);
      look = [0.28, DESK_HEIGHT + 0.22, HERO_POUCH_Z];
      break;
    case 21:
      // High wide shot: every head snaps around toward the back row
      pos = lerpVec([-0.45, 5.25, -5.25], [-0.2, 4.85, -4.3], t);
      look = [0.0, 1.25, 1.15];
      break;
    case 22:
      // Hero back at his desk ("It's an allergy.") — forward of Row 2
      pos = lerpVec([1.62, 2.75, -0.32], [1.35, 2.62, -0.05], t);
      look = [0.0, 1.5, HERO_BOY_Z - 0.1];
      break;
    case 23:
      // Teacher doesn't even blink ("Mint or mango?") — open right aisle
      pos = lerpVec([1.3, 3.16, -2.52], [1.35, 3.04, -2.92], t);
      look = [1.38, 2.68, -6.12];
      break;
    case 24:
      // Hero blink beat ("...What?") — forward of Row 2
      pos = lerpVec([1.35, 2.68, -0.25], [1.1, 2.55, 0.0], t);
      look = [0.0, 1.52, HERO_BOY_Z - 0.1];
      break;
    case 25:
      // Teacher pulls matching glowing vape out of blazer + bloodshot eyes revealed! — open right aisle
      pos = lerpVec([1.18, 3.12, -2.55], [1.26, 2.98, -2.92], t);
      look = [1.28, 2.55, -6.08];
      break;
    case 26:
    default:
      // Final wide shot showing both hero's pouch vape & teacher's blazer vape glowing
      pos = lerpVec([0.8, 5.05, 10.6], [0.45, 4.65, 9.4], t);
      look = [0.35, 1.75, -2.5];
      break;
  }

  camera.position.set(
    Math.max(-5.8, Math.min(5.8, pos[0])),
    Math.max(0.8, Math.min(5.65, pos[1])),
    Math.max(-7.15, Math.min(13.4, pos[2]))
  );
  camera.lookAt(look[0], look[1], look[2]);
  camera.updateProjectionMatrix();
}

type SpeakingRole = 'hero' | 'kid' | 'teacher';

const SPEAKING_WORD_RANGES: Record<SpeakingRole, Array<[number, number]>> = (() => {
  const ranges: Record<SpeakingRole, Array<[number, number]>> = {
    hero: [],
    kid: [],
    teacher: [],
  };
  const activeClips = CLASSROOM_ALLERGY_CLIPS.filter(
    (c): c is typeof c & { role: SpeakingRole } =>
      c.role === 'hero' || c.role === 'kid' || c.role === 'teacher'
  );
  for (const chunk of CAPTION_CHUNKS) {
    for (const w of chunk.words) {
      const owner = activeClips.find(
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

/**
 * Deterministic syllable-paced lip sync: opens/closes character mouth inside each spoken word
 * range while keeping the character's natural resting expression outside dialogue.
 */
function getSpeakingMouth(
  frame: number,
  role: SpeakingRole,
  restShape: MouthShape
): MouthShape {
  const words = SPEAKING_WORD_RANGES[role];
  for (let i = 0; i < words.length; i++) {
    const [s, e] = words[i];
    if (frame >= s && frame <= e) {
      const local = frame - s;
      // Open-close cadence ~7 Hz (5 frames open, 4 frames closed/flat)
      return Math.floor(local / 5) % 2 === 0 ? 'open-oval' : 'flat';
    }
  }
  return restShape;
}

/**
 * Zero-reconciliation leaf camera controller: subscribes to useCurrentFrame()
 * internally so ClassroomAllergyScene never re-renders its 3D JSX tree per frame.
 */
const DynamicCamera: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  useLayoutEffect(() => {
    applyCameraForFrame(camera, frame);
  }, [camera, frame]);

  return null;
};

/**
 * Ref-driven Hero wrapper: moves hero up the aisle to the whiteboard during Beats 13–18
 * and snaps back behind his desk from Beat 19 onward. Also raises a quick marker during Beat 14.
 */
const HeroActor: React.FC = React.memo(() => {
  const groupRef = useRef<Group>(null);
  const markerRef = useRef<Group>(null);
  const frame = useCurrentFrame();
  const mouthShape = getSpeakingMouth(frame, 'hero', 'wide-thin-smile');

  useLayoutEffect(() => {
    const g = groupRef.current;
    const m = markerRef.current;
    if (!g) return;

    const b13 = BEAT_TIMINGS[13];
    const b14 = BEAT_TIMINGS[14];
    const b19 = BEAT_TIMINGS[19];
    const b10 = BEAT_TIMINGS[10];
    const b11 = BEAT_TIMINGS[11];

    let x = 0;
    let y = 0;
    let z = HERO_BOY_Z;
    let rotY = Math.PI;
    let rotX = 0;

    if (b10 && b11 && frame >= b10.start && frame < b11.end) {
      // Lean forward whispering to the kid in front
      z = HERO_BOY_Z - 0.35;
      rotX = 0.14;
    } else if (b13 && b19 && frame >= b13.start && frame < b19.start) {
      const walkT = interpolate(frame, [b13.start, b13.end], [0, 1], CLAMP_OPTS);
      x = -0.45 * walkT;
      z = HERO_BOY_Z + (-6.25 - HERO_BOY_Z) * walkT;
      // Face the whiteboard at a 3/4 angle during Beat 14 so the front-left camera sees his face + marker + board
      if (b14 && frame >= b14.start && frame < b14.end) {
        rotY = Math.PI * 1.28;
      } else if (b14 && frame >= b14.end) {
        rotY = -0.35;
      }
      // Subtle walking bob
      if (frame < b13.end) {
        y = Math.abs(Math.sin(walkT * Math.PI * 4)) * 0.12;
      }
    }

    g.position.set(x, y, z);
    g.rotation.set(rotX, rotY, 0);

    if (m) {
      const showMarker = Boolean(b14 && frame >= b14.start && frame < b14.end);
      m.visible = showMarker;
      if (showMarker && b14) {
        const mt = interpolate(frame, [b14.start, b14.end], [0, 1], CLAMP_OPTS);
        // Local +Z is forward in ChibiCharacter space (toward the whiteboard during Beat 14)
        m.position.set(
          -0.36 + Math.sin(mt * Math.PI * 3) * 0.1,
          1.45 + Math.cos(mt * Math.PI * 4) * 0.08,
          0.78
        );
      }
    }
  }, [frame]);

  return (
    <group ref={groupRef} position={[0, 0, HERO_BOY_Z]} rotation={[0, Math.PI, 0]}>
      <ChibiCharacter
        scale={0.84}
        skinColor={SKIN_TONES.tan.skin}
        blushColor={SKIN_TONES.tan.blush}
        eyeColor={EYE_COLORS.hazel}
        hairStyle="boy-messy"
        hairColor="#3a2618"
        hoodieColor="#4a6fa5"
        accentColor="#f8fafc"
        pantsColor="#283448"
        bloodshot={0.95}
        bloodshotSeed={13}
        squint={0.58}
        mouthShape={mouthShape}
        headTilt={[0.08, 0.06, -0.05]}
        autoBlink
        blinkSeed={2}
        idleBounce
      />
      <group ref={markerRef} visible={false}>
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          geometry={MARKER_GEO}
          material={getStandardMat('#2563eb', 0.35, 0.05)}
        />
      </group>
    </group>
  );
});

/**
 * Classmate head-turn wrapper: smoothly snaps students toward the back row at Beat 21
 * ("Every head in the room turns around") and holds through the ending.
 */
const ClassmateTurn: React.FC<{
  position: [number, number, number];
  baseRotY: number;
  turnRotY: number;
  turnAtBeat?: number;
  turnEndBeat?: number;
  children: React.ReactNode;
}> = React.memo(
  ({
    position,
    baseRotY,
    turnRotY,
    turnAtBeat = 21,
    turnEndBeat = 27,
    children,
  }) => {
    const ref = useRef<Group>(null);
    const frame = useCurrentFrame();

    useLayoutEffect(() => {
      const g = ref.current;
      if (!g) return;
      const startBeat = BEAT_TIMINGS[turnAtBeat];
      const endBeat = BEAT_TIMINGS[turnEndBeat];
      let target = baseRotY;
      if (startBeat && frame >= startBeat.start) {
        const snapT = interpolate(
          frame,
          [startBeat.start, startBeat.start + 14],
          [0, 1],
          CLAMP_OPTS
        );
        target = baseRotY + (turnRotY - baseRotY) * snapT;
      }
      if (endBeat && frame >= endBeat.end) {
        const backT = interpolate(
          frame,
          [endBeat.end, endBeat.end + 14],
          [0, 1],
          CLAMP_OPTS
        );
        target = turnRotY + (baseRotY - turnRotY) * backT;
      }
      g.rotation.y = target;
    }, [baseRotY, frame, turnAtBeat, turnEndBeat, turnRotY]);

    return (
      <group ref={ref} position={position} rotation={[0, baseRotY, 0]}>
        {children}
      </group>
    );
  }
);

/**
 * Ref-driven Teacher wrapper: toggles bloodshot eyes + pulls out matching glowing vape at Beat 25!
 * Uses boolean threshold so React re-renders only ONCE across all 4,497 frames.
 */
const TeacherReveal: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const revealed = frame >= (BEAT_TIMINGS[25]?.start ?? 99999);
  const mouthShape = getSpeakingMouth(
    frame,
    'teacher',
    revealed ? 'wide-thin-smile' : 'smile'
  );
  const groupRef = useRef<Group>(null);
  const vapeRef = useRef<Group>(null);

  useLayoutEffect(() => {
    const g = groupRef.current;
    if (g) {
      const b16 = BEAT_TIMINGS[16];
      const b18 = BEAT_TIMINGS[18];
      let rotY = -0.28;
      // Turn to face the whiteboard equation ("x = 4") during Beat 16 ("She stares at it for six seconds.")
      if (b16 && b18 && frame >= b16.start && frame < b18.start) {
        rotY = Math.PI * 1.29;
      }
      g.rotation.y = rotY;
    }
    const v = vapeRef.current;
    if (!v) return;
    v.visible = revealed;
    if (revealed && BEAT_TIMINGS[25]) {
      const pt = interpolate(
        frame,
        [BEAT_TIMINGS[25].start, BEAT_TIMINGS[25].start + 22],
        [0, 1],
        CLAMP_OPTS
      );
      v.position.set(-0.56, 1.48 + pt * 0.22, 0.3 + pt * 0.14);
    }
  }, [frame, revealed]);

  return (
    <group ref={groupRef} position={[1.38, 0, -6.12]} rotation={[0, -0.28, 0]}>
      <TeacherCharacter
        scale={0.86}
        mouthShape={mouthShape}
        bloodshot={revealed ? 0.95 : false}
        squint={revealed ? 0.55 : 0}
        autoBlink
        blinkSeed={1}
        idleBounce
      />
      <group ref={vapeRef} visible={false}>
        <VapeProp
          scale={0.28}
          rotation={[0.25, -0.2, 0.15]}
          batteryPercent={64}
          puffIntensity={0.75}
          showSmoke={false}
        />
      </group>
    </group>
  );
});

const MiddleKidActor: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const mouthShape = getSpeakingMouth(frame, 'kid', 'smile');
  return (
    <ChibiCharacter
      scale={0.83}
      skinColor={SKIN_TONES.brown.skin}
      blushColor={SKIN_TONES.brown.blush}
      eyeColor={EYE_COLORS.amber}
      hairStyle="boy-bowl"
      hairColor="#241914"
      hoodieColor="#81b29a"
      pantsColor="#2b303a"
      mouthShape={mouthShape}
      autoBlink
      blinkSeed={11}
      idleBounce
    />
  );
});

/**
 * Subtle smoke puffs rising from the self-firing pencil pouch vape during Beats 20–22.
 */
const BlinkerSmoke: React.FC = React.memo(() => {
  const frame = useCurrentFrame();
  const gRef = useRef<Group>(null);
  const s1 = useRef<Group>(null);
  const s2 = useRef<Group>(null);
  const s3 = useRef<Group>(null);

  useLayoutEffect(() => {
    const b20 = BEAT_TIMINGS[20];
    const b22 = BEAT_TIMINGS[22];
    const active = Boolean(b20 && b22 && frame >= b20.start && frame < b22.end);
    if (gRef.current) gRef.current.visible = active;
    if (!active || !b20) return;

    const puffs = [s1.current, s2.current, s3.current];
    puffs.forEach((p, idx) => {
      if (!p) return;
      const phase = ((frame - b20.start + idx * 18) % 54) / 54;
      p.position.set(
        -0.06 + Math.sin(phase * Math.PI * 2 + idx) * 0.05,
        phase * 0.62,
        Math.cos(phase * Math.PI * 2 + idx) * 0.04
      );
      const sc = 0.65 + phase * 1.1;
      p.scale.set(sc, sc, sc);
    });
  }, [frame]);

  const smokeMat = useMemo(
    () => getTransparentStandardMat('#f1f5f9', 0.95, 0.34),
    []
  );

  return (
    <group
      ref={gRef}
      visible={false}
      position={[0.24, DESK_HEIGHT + 0.38, HERO_POUCH_Z - 0.1]}
    >
      <group ref={s1}>
        <mesh geometry={SMOKE_GEO} material={smokeMat} />
      </group>
      <group ref={s2}>
        <mesh geometry={SMOKE_GEO} material={smokeMat} />
      </group>
      <group ref={s3}>
        <mesh geometry={SMOKE_GEO} material={smokeMat} />
      </group>
    </group>
  );
});

/**
 * ClassroomAllergy composition featuring the full 26-beat story:
 * - 3 spread-out rows of students (8 classmates + hero boy = 9 total).
 * - Hero boy in Row 3 center (bloodshot + squinted + wide thin smile + 64% vape in pouch).
 * - Teacher at whiteboard (reveals bloodshot eyes + matching glowing vape at Beat 25).
 * - Multi-voice ElevenLabs cast (Eric narrator, Liam hero, Will kid, Matilda teacher) + synced captions.
 */
export const ClassroomAllergyScene: React.FC = () => {
  const { width, height } = useVideoConfig();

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
        <ClassroomSet
          enableDof={false}
          clockTime="10:15"
          showDesks={false}
          showChalkboard={false}
        />
        <ClassroomRearExtension />

        {/* Glossy Whiteboard mounted cleanly over the front wall */}
        <ClassroomWhiteboard position={[0, 2.58, -7.36]} />

        {/* Teacher standing at the whiteboard at the front of the room (reveals bloodshot + vape at Beat 25) */}
        <TeacherReveal />

        {/* --- HERO BOY (center of Row 3; walks up aisle Beats 13–18) --- */}
        <DeskProp
          position={[0.0, 0, HERO_DESK_Z]}
          rotation={[0, 0, 0]}
          supplyVariant={0}
          pencilColor="#f4b942"
        />
        <HeroActor />

        {/* Open zippered pencil pouch on hero boy's desk with glowing vape stored inside */}
        <PencilPouchProp
          position={[0.28, DESK_HEIGHT, HERO_POUCH_Z]}
          rotation={[0, -0.22, 0]}
          scale={1.08}
          pouchColor="#334e68"
          showVape
          vapeBatteryPercent={64}
          vapeLit
        />
        <BlinkerSmoke />

        {/* --- ROW 1 (Front row, desk z = -4.45, student z = -3.72, spread x = ±2.85) --- */}
        <DeskProp
          position={[-2.85, 0, -4.45]}
          rotation={[0, -0.03, 0]}
          supplyVariant={1}
          pencilColor="#6bbf8a"
        />
        <ClassmateTurn position={[-2.85, 0, -3.72]} baseRotY={Math.PI - 0.06} turnRotY={0.42}>
          <GirlCharacter
            scale={0.8}
            skinColor={SKIN_TONES.fair.skin}
            blushColor={SKIN_TONES.fair.blush}
            eyeColor={EYE_COLORS.green}
            hairStyle="girl-twintails"
            hairColor="#b5652d"
            hoodieColor="#6c8ebf"
            pantsColor="#3d405b"
            mouthShape="smile"
            autoBlink
            blinkSeed={17}
            idleBounce
          />
        </ClassmateTurn>
        <DeskProp
          position={[0.0, 0, -4.45]}
          rotation={[0, 0.01, 0]}
          supplyVariant={2}
          pencilColor="#f4b942"
        />
        <ClassmateTurn position={[0.0, 0, -3.72]} baseRotY={Math.PI} turnRotY={0.0}>
          <ChibiCharacter
            scale={0.8}
            skinColor={SKIN_TONES.fair.skin}
            blushColor={SKIN_TONES.fair.blush}
            eyeColor={EYE_COLORS.blue}
            hairStyle="boy-swept"
            hairColor="#c8a165"
            hoodieColor="#ef4444"
            pantsColor="#2b303a"
            mouthShape="smile"
            autoBlink
            blinkSeed={26}
            idleBounce
          />
        </ClassmateTurn>
        <DeskProp
          position={[2.85, 0, -4.45]}
          rotation={[0, 0.02, 0]}
          supplyVariant={0}
          pencilColor="#5c9de6"
        />
        <ClassmateTurn position={[2.85, 0, -3.72]} baseRotY={Math.PI + 0.06} turnRotY={-0.42}>
          <ChibiCharacter
            scale={0.82}
            skinColor={SKIN_TONES.tan.skin}
            blushColor={SKIN_TONES.tan.blush}
            eyeColor={EYE_COLORS.hazel}
            hairStyle="boy-swept"
            hairColor="#2a1f18"
            hoodieColor="#f4a261"
            pantsColor="#2b303a"
            mouthShape="smile"
            autoBlink
            blinkSeed={20}
            idleBounce
          />
        </ClassmateTurn>

        {/* --- ROW 2 (Middle row, desk z = -1.65, student z = -0.92, spread x = ±2.85) --- */}
        <DeskProp
          position={[-2.85, 0, -1.65]}
          rotation={[0, 0.02, 0]}
          supplyVariant={2}
          pencilColor="#f4b942"
        />
        <ClassmateTurn position={[-2.85, 0, -0.92]} baseRotY={Math.PI - 0.05} turnRotY={0.78}>
          <GirlCharacter
            scale={0.82}
            skinColor={SKIN_TONES.eastAsian.skin}
            blushColor={SKIN_TONES.eastAsian.blush}
            eyeColor={EYE_COLORS.brown}
            hairStyle="girl-bob"
            hairColor="#2b1f1a"
            hoodieColor="#f2cc8f"
            pantsColor="#3d405b"
            mouthShape="smile"
            autoBlink
            blinkSeed={8}
            idleBounce
          />
        </ClassmateTurn>
        <DeskProp
          position={[0.0, 0, -1.65]}
          rotation={[0, -0.02, 0]}
          supplyVariant={0}
          pencilColor="#f08a6b"
        />
        <ClassmateTurn
          position={[0.0, 0, -0.92]}
          baseRotY={Math.PI}
          turnRotY={0.0}
          turnAtBeat={10}
          turnEndBeat={11}
        >
          <MiddleKidActor />
        </ClassmateTurn>
        <DeskProp
          position={[2.85, 0, -1.65]}
          rotation={[0, 0.03, 0]}
          supplyVariant={1}
          pencilColor="#f4b942"
        />
        <ClassmateTurn position={[2.85, 0, -0.92]} baseRotY={Math.PI + 0.04} turnRotY={-0.78}>
          <GirlCharacter
            scale={0.82}
            skinColor={SKIN_TONES.light.skin}
            blushColor={SKIN_TONES.light.blush}
            eyeColor={EYE_COLORS.blue}
            hairStyle="girl-ponytail"
            hairColor="#8c5a32"
            hoodieColor="#c08497"
            pantsColor="#33415c"
            mouthShape="smile"
            autoBlink
            blinkSeed={14}
            idleBounce
          />
        </ClassmateTurn>

        {/* --- ROW 3 (Back row, desk z = 1.15, student z = 1.88, hero boy sits in the center) --- */}
        <DeskProp
          position={[-2.65, 0, 1.15]}
          rotation={[0, 0.05, 0]}
          supplyVariant={0}
          pencilColor="#f4b942"
        />
        <ClassmateTurn position={[-2.65, 0, 1.88]} baseRotY={Math.PI - 0.05} turnRotY={Math.PI * 0.52}>
          <GirlCharacter
            scale={0.82}
            skinColor={SKIN_TONES.light.skin}
            blushColor={SKIN_TONES.light.blush}
            eyeColor={EYE_COLORS.teal}
            hairStyle="girl-shoulder"
            hairColor="#5c3a21"
            hoodieColor="#a78bfa"
            pantsColor="#33415c"
            mouthShape="smile"
            autoBlink
            blinkSeed={3}
            idleBounce
          />
        </ClassmateTurn>
        <DeskProp
          position={[2.65, 0, 1.15]}
          rotation={[0, -0.06, 0]}
          supplyVariant={1}
          pencilColor="#6bbf8a"
        />
        <ClassmateTurn position={[2.65, 0, 1.88]} baseRotY={Math.PI + 0.08} turnRotY={Math.PI * 1.48}>
          <ChibiCharacter
            scale={0.82}
            skinColor={SKIN_TONES.deep.skin}
            blushColor={SKIN_TONES.deep.blush}
            eyeColor={EYE_COLORS.brown}
            hairStyle="boy-spiky"
            hairColor="#1c1816"
            hoodieColor="#e07a5f"
            pantsColor="#2f3640"
            mouthShape="smile"
            autoBlink
            blinkSeed={5}
            idleBounce
          />
        </ClassmateTurn>
      </ThreeCanvas>

      {CLASSROOM_ALLERGY_CLIPS.map((clip) => (
        <Sequence
          key={`${clip.fileName}-${clip.startFrame}`}
          from={clip.startFrame}
          durationInFrames={clip.durationFrames}
        >
          <Audio
            src={staticFile(`audio/${clip.fileName}`)}
            startFrom={clip.startFrom ?? 0}
            volume={clip.volume ?? 1}
            playbackRate={clip.playbackRate ?? 1}
          />
        </Sequence>
      ))}

      <WordCaptions chunks={CAPTION_CHUNKS} />
    </AbsoluteFill>
  );
};
