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
import { JointProp } from '../props';

export interface JointPreviewSceneProps {
  /** Whether the tip is lit and burning red */
  isLit?: boolean;
  /** Initial burn progress (0 fresh cone .. 0.65 smoked down) */
  burnProgress?: number;
  /** Show subtle printed label on the tan filter tip */
  showTipLabel?: boolean;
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
 * 6-second (360-frame @ 60fps) dark studio showcase of the tapered JointProp
 * matching the unbleached cream & tan filter-tip reference cone.
 * Demonstrates:
 * - Warm pulsing red-orange burning ember cherry with charred ash rim
 * - Continuous wispy rising smoke thickening during puff inhales
 * - Subtle turntable rotation showing the printed filter tip & cone silhouette
 */
export const JointPreviewScene: React.FC<JointPreviewSceneProps> = ({
  isLit = true,
  burnProgress = 0,
  showTipLabel = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle idle glow with two brighter inhale bursts (frames 65..160 and 220..315)
  const inhale1 = interpolate(frame, [55, 80, 145, 175], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inhale2 = interpolate(frame, [210, 235, 300, 330], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const emberIntensity = isLit ? Math.max(0.32, inhale1, inhale2) : 0;

  // Very slight progressive burn during the preview
  const liveBurn = isLit
    ? Math.min(0.65, burnProgress + interpolate(frame, [0, 360], [0, 0.06]))
    : burnProgress;

  // Subtle turntable sway keeping the RAW tip label legible
  const rotY = interpolate(frame, [0, 180, 360], [-0.28, 0.28, -0.14], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #242126 0%, #0f0d10 72%, #070608 100%)',
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 38, position: [0.35, 2.8, 7.8], near: 0.2, far: 60 }}
      >
        <CameraAim target={[0, 2.35, 0]} />

        {/* Studio lighting tuned to highlight unbleached cream paper & glowing red tip */}
        <ambientLight intensity={0.5} color="#f5efe6" />
        <directionalLight
          position={[4.5, 6.5, 5.5]}
          intensity={1.2}
          color="#fff8ef"
          castShadow
        />
        <directionalLight
          position={[-4.5, 3.0, -3.5]}
          intensity={0.55}
          color="#d6d3d1"
        />

        {/* Matte dark stone pedestal */}
        <mesh position={[0, -0.18, 0]} receiveShadow>
          <cylinderGeometry args={[1.6, 1.78, 0.36, 48]} />
          <meshStandardMaterial
            color="#181518"
            metalness={0.2}
            roughness={0.78}
          />
        </mesh>

        {/* Upright slightly angled hero cone resting on pedestal */}
        <JointProp
          position={[0, 0, 0]}
          rotation={[0.04, rotY, -0.05]}
          scale={1.0}
          isLit={isLit}
          emberIntensity={emberIntensity}
          burnProgress={liveBurn}
          showSmoke
          showTipLabel={showTipLabel}
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
