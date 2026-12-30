import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ChibiCharacter, EYE_COLORS, GirlCharacter, SKIN_TONES } from '../characters';
import { HouseSet, type HouseDeviceStates } from '../sets';

type Vec3 = [number, number, number];

interface CameraKeyframe {
  frame: number;
  pos: Vec3;
  target: Vec3;
  label: string;
}

const KEYFRAMES: CameraKeyframe[] = [
  // Overview dollhouse shot showing all 5 rooms + central hallway
  { frame: 0, pos: [0, 30.5, 33.0], target: [0, 0.1, 0.4], label: 'House Overview' },
  { frame: 80, pos: [0, 30.5, 33.0], target: [0, 0.1, 0.4], label: 'House Overview' },
  // Living Room: 75" TV & PS5 dynamically toggle ON mid-shot
  { frame: 135, pos: [-4.75, 6.2, -0.75], target: [-5.3, 0.95, -5.0], label: 'Living Room' },
  { frame: 245, pos: [-3.4, 5.9, -0.75], target: [-5.4, 1.0, -4.9], label: 'Living Room' },
  // Kitchen: wood cabinets & dynamic electric range burners/oven turn ON sequentially
  { frame: 300, pos: [2.5, 6.1, -0.7], target: [4.2, 1.0, -5.3], label: 'Kitchen' },
  { frame: 410, pos: [6.8, 5.6, -0.75], target: [4.1, 1.0, -5.3], label: 'Kitchen' },
  // Hallway leading straight into Master Bedroom, Bathroom & Second Bedroom
  { frame: 465, pos: [-7.4, 4.4, 0.45], target: [4.0, 0.9, 0.4], label: 'Hallway' },
  { frame: 525, pos: [-1.0, 4.5, 0.45], target: [-5.8, 0.9, 0.4], label: 'Hallway' },
  // Master Bedroom: enlarged layout, multicolor rug, dynamic 55" TV & dual monitor PC toggle ON
  { frame: 575, pos: [-5.6, 8.2, 13.4], target: [-5.6, 0.85, 4.3], label: 'Master Bedroom' },
  { frame: 665, pos: [-7.2, 5.2, 9.8], target: [-2.0, 1.75, 4.9], label: 'Master Bedroom' },
  // Bathroom: white tiling + white-tiled shower/tub combo with blue shower curtain
  { frame: 715, pos: [1.0, 6.8, 12.2], target: [1.0, 0.9, 3.8], label: 'Bathroom' },
  { frame: 790, pos: [1.3, 6.4, 11.8], target: [1.0, 0.9, 3.7], label: 'Bathroom' },
  // Second Bedroom: multicolor round rug + laptop
  { frame: 830, pos: [6.5, 7.6, 12.6], target: [6.5, 0.85, 4.4], label: 'Second Bedroom' },
  { frame: 885, pos: [0, 30.5, 33.0], target: [0, 0.1, 0.4], label: 'House Overview' },
  { frame: 900, pos: [0, 30.5, 33.0], target: [0, 0.1, 0.4], label: 'House Overview' },
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function sampleCamera(frame: number): { pos: Vec3; target: Vec3; label: string } {
  if (frame <= KEYFRAMES[0].frame) return KEYFRAMES[0];
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        pos: lerpVec3(a.pos, b.pos, t),
        target: lerpVec3(a.target, b.target, t),
        label: t < 0.5 ? a.label : b.label,
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1];
}

const DynamicCamera: React.FC<{ pos: Vec3; target: Vec3 }> = ({ pos, target }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(target[0], target[1], target[2]);
    camera.updateProjectionMatrix();
  }, [camera, pos[0], pos[1], pos[2], target[0], target[1], target[2]]);
  return null;
};

/**
 * 15-second (900-frame @ 60fps) architectural camera tour demonstrating
 * hallway navigation and live dynamic on/off states for TVs, PS5, PCs, and electric range.
 */
export const HouseTourScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { pos, target, label } = sampleCamera(frame);

  // Live deterministic demo interactions showing devices turning ON/OFF
  const devices: HouseDeviceStates = {
    ps5On: frame < 145 || frame >= 180,
    livingRoomTvOn: frame < 145 || frame >= 195,
    electricRange: {
      backLeft: frame >= 320,
      frontRight: frame >= 350,
      ovenOn: frame >= 375,
    },
    pcOn: frame < 555 || frame >= 595,
    masterTvOn: frame < 555 || frame >= 625,
    secondBedroomLaptopOn: true,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#e9dfd0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: pos, near: 0.2, far: 140 }}
      >
        <DynamicCamera pos={pos} target={target} />
        <HouseSet devices={devices} />

        {/* Characters placed for scale and room interaction */}
        <ChibiCharacter
          position={[-2.4, 0, -3.1]}
          rotation={[0, -2.4, 0]}
          scale={0.72}
          skinColor={SKIN_TONES.light.skin}
          blushColor={SKIN_TONES.light.blush}
          eyeColor={EYE_COLORS.blue}
          hairStyle="boy-swept"
          hairColor="#4a3122"
          hoodieColor="#ff6b6b"
          mouthShape="smile"
          idleBounce
        />
        <GirlCharacter
          position={[-4.85, 0, 6.2]}
          rotation={[0, 0.35, 0]}
          scale={0.72}
          skinColor={SKIN_TONES.brown.skin}
          blushColor={SKIN_TONES.brown.blush}
          eyeColor={EYE_COLORS.amber}
          hairStyle="girl-shoulder"
          hairColor="#241917"
          hairAccentColor="#ffd166"
          hoodieColor="#8b7ce8"
          mouthShape="smile"
          idleBounce
        />
      </ThreeCanvas>

      {/* Clean floating room title pill */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 38,
          color: '#2b221c',
          background: 'rgba(255, 251, 245, 0.9)',
          border: '2px solid rgba(74, 49, 34, 0.14)',
          borderRadius: 999,
          padding: '10px 30px',
          letterSpacing: -0.5,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};
