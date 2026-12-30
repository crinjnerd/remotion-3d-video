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
import { VapeProp } from '../props';

export interface VapePreviewSceneProps {
  /** Starting battery percentage (0-100) */
  batteryPercent?: number;
  /** Main chassis color */
  bodyColor?: string;
  /** LED glow accent color */
  accentColor?: string;
}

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
 * 6-second (360-frame @ 60fps) dark studio showcase of the stylized 3D VapeProp.
 * Demonstrates:
 * - Ready state (dim LED, crisp OLED % readout)
 * - Two glowing puff cycles with billowing vapor rising from the mouthpiece
 * - Live battery percentage draining slightly across puffs
 */
export const VapePreviewScene: React.FC<VapePreviewSceneProps> = ({
  batteryPercent = 86,
  bodyColor = '#2c3647',
  accentColor = '#38bdf8',
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Puff cycle 1: frames 45..170; Puff cycle 2: frames 215..340
  const puff1 = interpolate(frame, [40, 62, 150, 178], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const puff2 = interpolate(frame, [210, 232, 320, 348], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const puffIntensity = Math.max(puff1, puff2);

  // Subtle realistic battery percentage drain across the two puffs
  const drain = interpolate(frame, [45, 170, 215, 340], [0, 4, 4, 9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const currentBattery = Math.max(0, Math.round(batteryPercent - drain));

  // Gentle hero turntable sway keeping the OLED screen readable
  const rotY = interpolate(frame, [0, 180, 360], [-0.42, 0.36, -0.18], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #1e293b 0%, #090d16 70%, #05070c 100%)',
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 38, position: [0.35, 2.35, 7.6], near: 0.2, far: 60 }}
      >
        <CameraAim target={[0, 1.95, 0]} />

        {/* Dark dramatic studio lighting */}
        <ambientLight intensity={0.45} color="#cbd5e1" />
        <directionalLight
          position={[4.5, 6.5, 5.5]}
          intensity={1.35}
          color="#f8fafc"
          castShadow
        />
        <directionalLight
          position={[-4.5, 3.0, -3.5]}
          intensity={0.9}
          color="#7dd3fc"
        />

        {/* Matte studio pedestal */}
        <mesh position={[0, -0.22, 0]} receiveShadow>
          <cylinderGeometry args={[2.1, 2.3, 0.44, 48]} />
          <meshStandardMaterial
            color="#111827"
            metalness={0.35}
            roughness={0.62}
          />
        </mesh>

        {/* Subtle glowing ring around pedestal top */}
        <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.52, 48]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={0.22 + puffIntensity * 0.55}
          />
        </mesh>

        <VapeProp
          position={[0, 0, 0]}
          rotation={[0, rotY, 0]}
          scale={1.08}
          bodyColor={bodyColor}
          accentColor={accentColor}
          batteryPercent={currentBattery}
          puffIntensity={puffIntensity}
          showSmoke
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
