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
  GrandmaCharacter,
  SKIN_TONES,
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
 * 5-second (300-frame @ 60fps) classroom showcase featuring GrandmaCharacter
 * (~3.74 world units skull top — about 50% taller than scale 0.84 students at ~2.49)
 * with fluffy white hair updo, round reading glasses, cozy cardigan, pearls, and cane.
 */
export const GrandmaPreviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle push-in mid-clip highlighting glasses, white curls, coiled bun, pearls & cane
  const zoomT = interpolate(frame, [75, 130, 210, 265], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camZ = interpolate(zoomT, [0, 1], [10.4, 7.2]);
  const camY = interpolate(zoomT, [0, 1], [2.45, 2.95]);
  const targetY = interpolate(zoomT, [0, 1], [2.0, 2.55]);

  // Turn gently mid-clip so the coiled white bun, pearl hairpin, glasses arms & cane shine
  const grandmaRotY = interpolate(
    frame,
    [80, 145, 200, 265],
    [-0.06, -0.78, -0.78, -0.06],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Clean blink beat during close-up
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
        camera={{ fov: 42, position: [0, camY, camZ], near: 0.2, far: 45 }}
      >
        <CameraAim target={[0, targetY, 1.5]} />
        <ClassroomSet
          clockTime="09:41"
          dofFocus={camZ - 2.05}
          dofAperture={0.0022}
          dofMaxBlur={0.008}
        />

        {/* Grandma center aisle (~3.74 skull — ~1.5x student height!) */}
        <GrandmaCharacter
          position={[-0.08, 0, 2.55]}
          rotation={[0, grandmaRotY, 0]}
          scale={1.0}
          hairColor="#eef1f5"
          cardiganColor="#8f6d84"
          blouseColor="#faf3e8"
          skirtColor="#4d5563"
          eyeColor={EYE_COLORS.skyBlue}
          skinColor={SKIN_TONES.fair.skin}
          blushColor={SKIN_TONES.fair.blush}
          mouthShape="smile"
          eyelidClose={blinkClose}
          autoBlink={false}
          headTilt={[0, 0, Math.sin(frame / 48) * 0.025]}
          idleBounce
        />

        {/* Left student (scale 0.84 ≈ 2.49) for immediate 50%-taller comparison */}
        <ChibiCharacter
          position={[-1.42, 0, 2.28]}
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

        {/* Right student (scale 0.84 ≈ 2.49) */}
        <GirlCharacter
          position={[1.56, 0, 2.28]}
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
