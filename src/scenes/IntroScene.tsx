import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AudioTrack } from '../audio';
import {
  ChibiCharacter,
  EYE_COLORS,
  GirlCharacter,
  SKIN_TONES,
  type MouthShape,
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

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Demo expression beats across the 5-second (300-frame) composition:
  // 0–1.6s: friendly smile | 1.6–3.4s: shocked wide-eyed | 3.4–5s: deadpan flat
  let mouthShape: MouthShape = 'smile';
  let eyeScale = 1.0;
  let boyTilt: [number, number, number] = [0, 0.14, -0.04];
  let girlTilt: [number, number, number] = [0, -0.14, 0.04];

  if (frame >= fps * 1.6 && frame < fps * 3.4) {
    const shockProgress = spring({
      frame: frame - Math.round(fps * 1.6),
      fps,
      config: { damping: 10, stiffness: 200 },
    });
    mouthShape = 'open-oval';
    eyeScale = interpolate(shockProgress, [0, 1], [1.0, 1.24]);
    boyTilt = [
      interpolate(shockProgress, [0, 1], [0, -0.06]),
      0.14,
      interpolate(shockProgress, [0, 1], [-0.04, 0.1]),
    ];
    girlTilt = [
      interpolate(shockProgress, [0, 1], [0, -0.06]),
      -0.14,
      interpolate(shockProgress, [0, 1], [0.04, -0.1]),
    ];
  } else if (frame >= fps * 3.4) {
    const flatProgress = spring({
      frame: frame - Math.round(fps * 3.4),
      fps,
      config: { damping: 16, stiffness: 140 },
    });
    mouthShape = 'flat';
    eyeScale = interpolate(flatProgress, [0, 1], [1.24, 0.96]);
    boyTilt = [0, 0.14, interpolate(flatProgress, [0, 1], [0.1, 0.0])];
    girlTilt = [0, -0.14, interpolate(flatProgress, [0, 1], [-0.1, 0.0])];
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#eadbc2' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 42, position: [0, 2.58, 10.9], near: 0.2, far: 45 }}
      >
        <CameraAim target={[0, 1.9, -2.5]} />
        <ClassroomSet
          clockTime="09:41"
          dofFocus={8.65}
          dofAperture={0.0029}
          dofMaxBlur={0.01}
        />

        {/* Foreground boy hero (fair/light skin, blue eyes with larger pupils, swept chestnut hair) */}
        <ChibiCharacter
          position={[-0.92, 0, 2.25]}
          rotation={[0, 0.12, 0]}
          scale={0.84}
          eyeScale={eyeScale}
          mouthShape={mouthShape}
          headTilt={boyTilt}
          skinColor={SKIN_TONES.light.skin}
          blushColor={SKIN_TONES.light.blush}
          hairStyle="boy-swept"
          hairColor="#4a3122"
          eyeColor={EYE_COLORS.blue}
          pantsColor="#33415c"
          idleBounce
        />

        {/* Foreground girl hero (warm brown skin, amber eyes, shoulder-length espresso hair, eyelashes, clean shirt) */}
        <GirlCharacter
          position={[0.92, 0, 2.25]}
          rotation={[0, -0.12, 0]}
          scale={0.84}
          eyeScale={eyeScale}
          mouthShape={mouthShape}
          headTilt={girlTilt}
          hoodieColor="#8b7ce8"
          skinColor={SKIN_TONES.brown.skin}
          blushColor={SKIN_TONES.brown.blush}
          hairStyle="girl-shoulder"
          hairColor="#241917"
          hairAccentColor="#ffd166"
          eyeColor={EYE_COLORS.amber}
          pantsColor="#3d4760"
          bounceSpeed={1.06}
          idleBounce
        />

        {/* Diverse background classmates (varied skin tones, eye colors, and hairstyles) */}
        <ChibiCharacter
          position={[-2.2, 0, -2.75]}
          rotation={[0, 0.22, 0]}
          scale={0.86}
          hoodieColor="#5d8aa8"
          skinColor={SKIN_TONES.tan.skin}
          blushColor={SKIN_TONES.tan.blush}
          hairStyle="boy-spiky"
          hairColor="#1e1817"
          eyeColor={EYE_COLORS.green}
          pantsColor="#2d3648"
          mouthShape="flat"
          headTilt={0.05}
          bounceSpeed={0.86}
          idleBounce
        />
        <GirlCharacter
          position={[0, 0, -3.55]}
          rotation={[0, 0, 0]}
          scale={0.84}
          hoodieColor="#5ec4a8"
          skinColor={SKIN_TONES.eastAsian.skin}
          blushColor={SKIN_TONES.eastAsian.blush}
          hairStyle="girl-twintails"
          hairColor="#1f1c24"
          hairAccentColor="#ff7eb6"
          eyeColor={EYE_COLORS.brown}
          pantsColor="#35485c"
          mouthShape="smile"
          headTilt={-0.04}
          bounceSpeed={0.94}
          idleBounce
        />
        <ChibiCharacter
          position={[2.2, 0, -2.95]}
          rotation={[0, -0.24, 0]}
          scale={0.86}
          hoodieColor="#e8ae48"
          skinColor={SKIN_TONES.deep.skin}
          blushColor={SKIN_TONES.deep.blush}
          hairStyle="boy-messy"
          hairColor="#1a1412"
          eyeColor={EYE_COLORS.hazel}
          pantsColor="#3d3a4b"
          mouthShape="smile"
          headTilt={-0.06}
          bounceSpeed={0.9}
          idleBounce
        />
      </ThreeCanvas>

      {/* Place audio assets in public/audio/ and pass fileName, e.g. "theme.mp3" */}
      <AudioTrack />
    </AbsoluteFill>
  );
};
