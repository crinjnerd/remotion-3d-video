import React, { useEffect, useLayoutEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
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
} from '../characters';
import { PencilPouchProp } from '../props';
import { ClassroomSet, DESK_HEIGHT, DeskProp } from '../sets';
import {
  CAPTION_CHUNKS,
  CLASSROOM_ALLERGY_CLIPS,
  CLASSROOM_ALLERGY_TIMINGS,
} from './classroomAllergyVoiceover';
import { WordCaptions } from './WordCaptions';

/**
 * Generates a wood plank texture matching ClassroomSet for the rear classroom extension.
 */
function createRearFloorTexture(): CanvasTexture {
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
  return texture;
}

/**
 * Extends the rear of the classroom (z = 9.5 .. 13.5) with matching wood floor,
 * walls, sage wainscoting, ceiling, and rear bulletin board so the back of the room
 * has generous space behind the student rows.
 */
const ClassroomRearExtension: React.FC = () => {
  const floorTex = useMemo(() => createRearFloorTexture(), []);
  useEffect(() => {
    return () => floorTex.dispose();
  }, [floorTex]);

  const extDepth = 4.6;
  const extCenterZ = 9.5 + extDepth / 2; // 11.8
  const rearWallZ = 9.5 + extDepth; // 14.1
  const roomWidth = 13;
  const roomHeight = 6.2;

  return (
    <group>
      {/* Extended wood plank floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, extCenterZ]}
        receiveShadow
      >
        <planeGeometry args={[roomWidth, extDepth]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} metalness={0.02} />
      </mesh>

      {/* Extended ceiling */}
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

      {/* Rear classroom wall (visible behind the hero boy in front-facing close-ups) */}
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

      {/* Cork bulletin board on rear wall so the back of the classroom reads clearly */}
      <group position={[-2.2, 2.75, rearWallZ - 0.06]}>
        <mesh>
          <boxGeometry args={[3.1, 1.65, 0.08]} />
          <meshStandardMaterial color="#a47148" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0, -0.045]}>
          <boxGeometry args={[2.9, 1.45, 0.02]} />
          <meshStandardMaterial color="#c89666" roughness={0.88} />
        </mesh>
        {[
          { pos: [-0.85, 0.22, -0.06] as [number, number, number], c: '#fef08a' },
          { pos: [0.0, 0.18, -0.06] as [number, number, number], c: '#bfdbfe' },
          { pos: [0.85, 0.24, -0.06] as [number, number, number], c: '#bbf7d0' },
          { pos: [-0.42, -0.34, -0.06] as [number, number, number], c: '#fecaca' },
          { pos: [0.52, -0.3, -0.06] as [number, number, number], c: '#f8fafc' },
        ].map((note, idx) => (
          <mesh key={idx} position={note.pos} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.56, 0.42]} />
            <meshStandardMaterial color={note.c} roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Warm fill light in rear area so back-row hero boy is evenly lit */}
      <pointLight
        position={[0, 4.75, 7.6]}
        color="#ffecc7"
        intensity={1.05}
        distance={11}
        decay={2}
      />
    </group>
  );
};

/**
 * Generates a clean glossy whiteboard texture with colorful dry-erase lesson notes.
 */
function createWhiteboardTexture(): CanvasTexture {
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
  return tex;
}

const ClassroomWhiteboard: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const tex = useMemo(() => createWhiteboardTexture(), []);
  useEffect(() => {
    return () => tex.dispose();
  }, [tex]);

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6.55, 2.78, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.068]}>
        <planeGeometry args={[6.28, 2.52]} />
        <meshStandardMaterial map={tex} roughness={0.18} metalness={0.04} />
      </mesh>
      <mesh position={[0, -1.36, 0.16]} castShadow>
        <boxGeometry args={[4.8, 0.09, 0.22]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.3} />
      </mesh>
      {[
        { x: -1.1, c: '#2563eb' },
        { x: -0.75, c: '#dc2626' },
        { x: -0.4, c: '#16a34a' },
        { x: -0.05, c: '#111827' },
      ].map((m) => (
        <mesh
          key={m.x}
          position={[m.x, -1.29, 0.18]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.025, 0.025, 0.24, 10]} />
          <meshStandardMaterial color={m.c} roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0.65, -1.28, 0.18]}>
        <boxGeometry args={[0.26, 0.08, 0.11]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>
    </group>
  );
};

interface Shot {
  pos: [number, number, number];
  target: [number, number, number];
}

// Hero boy sits in the center of Row 3 (where the dark-haired ponytail girl in green hoodie sat),
// with all classmates spread out wider across the classroom in 3 rows.
// Row 1 (front): desk z = -4.45 | Row 2 (mid): desk z = -1.65 | Row 3 (back): desk z = 1.15
const HERO_DESK_Z = 1.15;
const HERO_BOY_Z = 1.88;
const HERO_POUCH_Z = 1.18;

function getCameraShot(frame: number): Shot {
  const { shot1End, shot2End, totalFrames } = CLASSROOM_ALLERGY_TIMINGS;

  // Shot 1 (0..shot1End): Wide elevated rear view showing the hero boy centered in Row 3
  // with spread-out classmates to his sides and two full rows ahead facing the Teacher & whiteboard.
  if (frame < shot1End) {
    const t = interpolate(frame, [0, shot1End], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      pos: [
        interpolate(t, [0, 1], [0.85, 0.45]),
        interpolate(t, [0, 1], [5.0, 4.6]),
        interpolate(t, [0, 1], [11.8, 11.0]),
      ],
      target: [0.0, 1.25, -1.55],
    };
  }

  // Shot 2 (shot1End..shot2End): Wider medium shot facing the hero boy in Row 3 center (positioned back in the open
  // aisle between Row 2 center and right, clear of all heads), showing his full desk, pouch, light brown
  // skin, hazel allergy eyes, messy hair, and the rear wall & bulletin board behind him.
  if (frame < shot2End) {
    const t = interpolate(frame, [shot1End, shot2End], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      pos: [
        interpolate(t, [0, 1], [1.65, 1.25]),
        interpolate(t, [0, 1], [2.65, 2.42]),
        interpolate(t, [0, 1], [-1.55, -1.15]),
      ],
      target: [0.0, 1.48, HERO_BOY_Z - 0.3],
    };
  }

  // Shot 3 (shot2End..totalFrames): Overhead close-up framing the open pencil pouch with glowing vape on the hero boy's desk
  const t = interpolate(frame, [shot2End, totalFrames - 1], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return {
    pos: [
      interpolate(t, [0, 1], [0.68, 0.48]),
      interpolate(t, [0, 1], [2.25, 1.98]),
      interpolate(t, [0, 1], [-0.15, 0.18]),
    ],
    target: [0.28, DESK_HEIGHT + 0.1, HERO_POUCH_Z],
  };
}

const DynamicCamera: React.FC<{ shot: Shot }> = ({ shot }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(shot.pos[0], shot.pos[1], shot.pos[2]);
    camera.lookAt(shot.target[0], shot.target[1], shot.target[2]);
    camera.updateProjectionMatrix();
  }, [camera, shot]);
  return null;
};

/**
 * 8-second (480-frame @ 60fps) classroom render featuring:
 * - 3 spread-out rows of students (8 classmates + hero boy = 9 total).
 * - Hero boy in the center of Row 3 (where the ponytail girl in green hoodie was):
 *   light brown skin, hazel allergy eyes (bloodshot + squinted), boy-messy hair,
 *   with a glowing vape tucked inside his open pencil pouch on the desk.
 * - Teacher standing at the glossy whiteboard at the front.
 */
export const ClassroomAllergyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const shot = getCameraShot(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: '#eadbc2' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 58, position: shot.pos, near: 0.15, far: 60 }}
      >
        <DynamicCamera shot={shot} />
        <ClassroomSet enableDof={false} clockTime="10:15" showDesks={false} />
        <ClassroomRearExtension />

        {/* Glossy Whiteboard mounted cleanly over the front wall board */}
        <ClassroomWhiteboard position={[0, 2.58, -7.36]} />

        {/* Teacher standing at the whiteboard at the front of the room */}
        <TeacherCharacter
          position={[1.38, 0, -6.12]}
          rotation={[0, -0.28, 0]}
          scale={0.86}
          mouthShape="smile"
          autoBlink
          blinkSeed={1}
          idleBounce
        />

        {/* --- HERO BOY: isolated far at the back of the classroom behind all 3 student rows --- */}
        <DeskProp
          position={[0.0, 0, HERO_DESK_Z]}
          rotation={[0, 0, 0]}
          supplyVariant={0}
          pencilColor="#f4b942"
        />
        <ChibiCharacter
          position={[0.0, 0, HERO_BOY_Z]}
          rotation={[0, Math.PI, 0]}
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
          mouthShape="wide-thin-smile"
          headTilt={[0.08, 0.06, -0.05]}
          autoBlink
          blinkSeed={2}
          idleBounce
        />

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

        {/* --- ROW 1 (Front row, desk z = -4.45, student z = -3.72, spread x = ±2.85) --- */}
        <DeskProp position={[-2.85, 0, -4.45]} rotation={[0, -0.03, 0]} supplyVariant={1} pencilColor="#6bbf8a" />
        <GirlCharacter
          position={[-2.85, 0, -3.72]}
          rotation={[0, Math.PI - 0.06, 0]}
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
        <DeskProp position={[0.0, 0, -4.45]} rotation={[0, 0.01, 0]} supplyVariant={2} pencilColor="#f4b942" />
        <ChibiCharacter
          position={[0.0, 0, -3.72]}
          rotation={[0, Math.PI, 0]}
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
        <DeskProp position={[2.85, 0, -4.45]} rotation={[0, 0.02, 0]} supplyVariant={0} pencilColor="#5c9de6" />
        <ChibiCharacter
          position={[2.85, 0, -3.72]}
          rotation={[0, Math.PI + 0.06, 0]}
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

        {/* --- ROW 2 (Middle row, desk z = -1.65, student z = -0.92, spread x = ±2.85) --- */}
        <DeskProp position={[-2.85, 0, -1.65]} rotation={[0, 0.02, 0]} supplyVariant={2} pencilColor="#f4b942" />
        <GirlCharacter
          position={[-2.85, 0, -0.92]}
          rotation={[0, Math.PI - 0.05, 0]}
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
        <DeskProp position={[0.0, 0, -1.65]} rotation={[0, -0.02, 0]} supplyVariant={0} pencilColor="#f08a6b" />
        <ChibiCharacter
          position={[0.0, 0, -0.92]}
          rotation={[0, Math.PI, 0]}
          scale={0.83}
          skinColor={SKIN_TONES.brown.skin}
          blushColor={SKIN_TONES.brown.blush}
          eyeColor={EYE_COLORS.amber}
          hairStyle="boy-bowl"
          hairColor="#241914"
          hoodieColor="#81b29a"
          pantsColor="#2b303a"
          mouthShape="smile"
          autoBlink
          blinkSeed={11}
          idleBounce
        />
        <DeskProp position={[2.85, 0, -1.65]} rotation={[0, 0.03, 0]} supplyVariant={1} pencilColor="#f4b942" />
        <GirlCharacter
          position={[2.85, 0, -0.92]}
          rotation={[0, Math.PI + 0.04, 0]}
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

        {/* --- ROW 3 (Back row, desk z = 1.15, student z = 1.88, hero boy sits in the center) --- */}
        <DeskProp position={[-2.65, 0, 1.15]} rotation={[0, 0.05, 0]} supplyVariant={0} pencilColor="#f4b942" />
        <GirlCharacter
          position={[-2.65, 0, 1.88]}
          rotation={[0, Math.PI - 0.05, 0]}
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
        <DeskProp position={[2.65, 0, 1.15]} rotation={[0, -0.06, 0]} supplyVariant={1} pencilColor="#6bbf8a" />
        <ChibiCharacter
          position={[2.65, 0, 1.88]}
          rotation={[0, Math.PI + 0.08, 0]}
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
      </ThreeCanvas>

      {CLASSROOM_ALLERGY_CLIPS.map((clip) => (
        <Sequence
          key={clip.fileName}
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
