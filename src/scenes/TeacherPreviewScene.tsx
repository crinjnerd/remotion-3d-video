import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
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
import { ClassroomSet } from '../sets';

const CameraAim: React.FC<{ target: [number, number, number] }> = ({
  target: [x, y, z],
}) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.lookAt(x, y, z);
    camera.updateProjectionMatrix();
  }, [camera, x, y, z]);
  return null;
};

/**
 * 5-second (300-frame @ 60fps) classroom showcase featuring the new adult-chibi
 * TeacherCharacter (brown messy bun, office-casual navy blazer/cream blouse/slacks/loafers)
 * standing beside two students to clearly show her ~2x height ratio, plus a gentle
 * turn showing the messy bun silhouette from a 3/4 view.
 */
export const TeacherPreviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle camera push-in to highlight messy bun & office casual details mid-clip
  const zoomT = interpolate(frame, [75, 130, 210, 265], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camZ = interpolate(zoomT, [0, 1], [11.6, 7.6]);
  const camY = interpolate(zoomT, [0, 1], [2.85, 3.85]);
  const targetY = interpolate(zoomT, [0, 1], [2.55, 3.65]);

  // Turn teacher slightly mid-clip so the messy bun, scrunchie, and side tendrils shine
  const teacherRotY = interpolate(
    frame,
    [80, 145, 200, 265],
    [-0.08, -0.78, -0.78, -0.08],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Clean blink beat during the close-up
  const blinkClose = interpolate(frame, [156, 165, 175], [0, 1, 0], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#eadbc2' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 44, position: [0, camY, camZ], near: 0.2, far: 45 }}
      >
        <CameraAim target={[0, targetY, 1.5]} />
        <ClassroomSet
          clockTime="09:41"
          dofFocus={camZ - 2.05}
          dofAperture={0.0022}
          dofMaxBlur={0.008}
        />

        {/* Teacher standing center aisle (~5.12 skull / ~5.5 bun — ~2x student height!) */}
        <TeacherCharacter
          position={[0, 0, 2.05]}
          rotation={[0, teacherRotY, 0]}
          scale={1.0}
          hairColor="#5a3825"
          scrunchieColor="#e6cfb1"
          blazerColor="#2e3e58"
          blouseColor="#f8f1e6"
          pantsColor="#4a4e58"
          eyeColor={EYE_COLORS.green}
          skinColor={SKIN_TONES.light.skin}
          blushColor={SKIN_TONES.light.blush}
          mouthShape="smile"
          eyelidClose={blinkClose}
          autoBlink={false}
          headTilt={[0, 0, Math.sin(frame / 45) * 0.03]}
          idleBounce
        />

        {/* Left student hero (scale 0.84 ≈ 2.5 tall) for immediate 2x height comparison */}
        <ChibiCharacter
          position={[-1.24, 0, 2.42]}
          rotation={[0, 0.22, 0]}
          scale={0.84}
          skinColor={SKIN_TONES.light.skin}
          blushColor={SKIN_TONES.light.blush}
          hairStyle="boy-swept"
          hairColor="#4a3122"
          eyeColor={EYE_COLORS.blue}
          hoodieColor="#ff6b6b"
          pantsColor="#33415c"
          mouthShape="smile"
          autoBlink
          blinkSeed={2}
          idleBounce
        />

        {/* Right student hero (scale 0.84 ≈ 2.5 tall) */}
        <GirlCharacter
          position={[1.24, 0, 2.42]}
          rotation={[0, -0.22, 0]}
          scale={0.84}
          skinColor={SKIN_TONES.brown.skin}
          blushColor={SKIN_TONES.brown.blush}
          hairStyle="girl-shoulder"
          hairColor="#241917"
          hairAccentColor="#ffd166"
          eyeColor={EYE_COLORS.amber}
          hoodieColor="#8b7ce8"
          pantsColor="#3d4760"
          mouthShape="smile"
          autoBlink
          blinkSeed={5}
          idleBounce
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
