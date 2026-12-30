import React, { useEffect, useLayoutEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { CanvasTexture, SRGBColorSpace } from 'three';
import {
  AbsoluteFill,
  Easing,
  interpolate,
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

/**
 * Generates a clean glossy whiteboard texture with colorful dry-erase lesson notes.
 */
function createWhiteboardTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Glossy off-white dry-erase surface
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle faint marker smudges
    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.fillRect(80, 60, 420, 120);

    // Title
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 58px system-ui, sans-serif';
    ctx.fillText('ALGEBRA REVIEW', 72, 108);

    // Underline
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(72, 126, 540, 8);

    // Bullet points
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillText('•  Linear equations: solve for x', 84, 212);
    ctx.fillText('•  2x + 4 = 12   →   x = 4', 84, 290);
    ctx.fillText('•  Chapter 5 Quiz: Friday', 84, 368);

    // Cute green smiley / leaf doodle on right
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
      {/* Aluminum outer frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6.55, 2.78, 0.12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Glossy dry-erase board face */}
      <mesh position={[0, 0, 0.068]}>
        <planeGeometry args={[6.28, 2.52]} />
        <meshStandardMaterial map={tex} roughness={0.18} metalness={0.04} />
      </mesh>
      {/* Marker tray */}
      <mesh position={[0, -1.36, 0.16]} castShadow>
        <boxGeometry args={[4.8, 0.09, 0.22]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.3} />
      </mesh>
      {/* Colorful dry-erase markers resting on tray */}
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
      {/* Felt whiteboard eraser */}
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

function getCameraShot(frame: number): Shot {
  // Shot 1 (0..150): High wide rear view showing hero boy alone in the back row behind 3 full rows of students & Teacher at whiteboard
  if (frame < 150) {
    const t = interpolate(frame, [0, 150], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      pos: [
        interpolate(t, [0, 1], [-0.45, 0.35]),
        interpolate(t, [0, 1], [5.15, 4.65]),
        interpolate(t, [0, 1], [8.85, 7.95]),
      ],
      target: [0.0, 1.55, -2.5],
    };
  }

  // Shot 2 (150..320): Medium close-up facing hero boy showing his light brown skin, hazel allergy eyes, messy hair & desk pouch
  if (frame < 320) {
    const t = interpolate(frame, [150, 320], [0, 1], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      pos: [
        interpolate(t, [0, 1], [0.55, 0.32]),
        interpolate(t, [0, 1], [2.32, 2.15]),
        interpolate(t, [0, 1], [1.45, 1.82]),
      ],
      target: [0.05, 1.72, 4.6],
    };
  }

  // Shot 3 (320..480): Overhead close-up framing the open pencil pouch with glowing vape on the hero boy's desk
  const t = interpolate(frame, [320, 479], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return {
    pos: [
      interpolate(t, [0, 1], [0.68, 0.48]),
      interpolate(t, [0, 1], [2.25, 1.98]),
      interpolate(t, [0, 1], [2.85, 3.18]),
    ],
    target: [0.28, DESK_HEIGHT + 0.1, 4.18],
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
 * - Hero boy in the back row: light brown skin, hazel allergy eyes (bloodshot + squinted),
 *   boy-messy hair, with a glowing vape tucked inside his open pencil pouch on the desk.
 * - Diverse random classmates filling the room.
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
        camera={{ fov: 54, position: shot.pos, near: 0.15, far: 60 }}
      >
        <DynamicCamera shot={shot} />
        <ClassroomSet enableDof={false} clockTime="10:15" />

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

        {/* --- HERO BOY (dedicated 4th row alone in the back, behind all 3 rows of students) --- */}
        <DeskProp
          position={[0.0, 0, 4.15]}
          rotation={[0, 0, 0]}
          supplyVariant={0}
          pencilColor="#f4b942"
        />
        <ChibiCharacter
          position={[0.0, 0, 4.88]}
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
          squint={0.42}
          mouthShape="flat"
          headTilt={[0.08, 0.06, -0.05]}
          autoBlink
          blinkSeed={2}
          idleBounce
        />

        {/* Open zippered pencil pouch on hero boy's desk with glowing vape stored inside */}
        <PencilPouchProp
          position={[0.28, DESK_HEIGHT, 4.18]}
          rotation={[0, -0.22, 0]}
          scale={1.08}
          pouchColor="#334e68"
          showVape
          vapeBatteryPercent={64}
          vapeLit
        />

        {/* --- 3 ROWS OF RANDOM CLASSMATES IN FRONT OF HIM --- */}
        {/* Row 3 left desk */}
        <GirlCharacter
          position={[-1.52, 0, 1.88]}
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
        {/* Row 3 right desk */}
        <ChibiCharacter
          position={[1.58, 0, 1.78]}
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
        {/* Mid-left desk */}
        <GirlCharacter
          position={[-2.15, 0, -1.02]}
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
        {/* Mid-center desk */}
        <ChibiCharacter
          position={[0.0, 0, -1.02]}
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
        {/* Mid-right desk */}
        <GirlCharacter
          position={[2.15, 0, -1.02]}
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
        {/* Front-left desk */}
        <GirlCharacter
          position={[-2.15, 0, -3.52]}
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
        {/* Front-right desk */}
        <ChibiCharacter
          position={[2.15, 0, -3.52]}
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
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
