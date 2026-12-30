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
import { WeirdAlCharacter } from '../characters';

export interface WeirdAlPreviewSceneProps {
  /** Toggle signature mini red accordion */
  showAccordion?: boolean;
  /** Toggle classic 1980s mustache */
  showMustache?: boolean;
  /** Toggle classic 1980s glasses */
  showGlasses?: boolean;
  /** Tropical Hawaiian shirt base color */
  shirtBaseColor?: string;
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
 * 6-second (360-frame @ 60fps) vibrant studio showcase of WeirdAlCharacter.
 * Features a smooth turntable sway revealing his curly hair mane, Hawaiian
 * floral shirt, and squeezing mini red accordion.
 */
export const WeirdAlPreviewScene: React.FC<WeirdAlPreviewSceneProps> = ({
  showAccordion = true,
  showMustache = false,
  showGlasses = false,
  shirtBaseColor = '#0d7377',
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle showcase turntable turning front -> 3/4 -> side-back -> front
  const rotY = interpolate(frame, [0, 120, 240, 360], [-0.22, 0.45, -0.45, 0.0], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #fff6e5 0%, #f5dfb8 65%, #e6c28f 100%)',
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 40, position: [0.2, 2.3, 6.9], near: 0.2, far: 60 }}
      >
        <CameraAim target={[0, 1.8, 0]} />

        {/* Warm bright vinyl-toy studio lighting */}
        <ambientLight intensity={0.72} color="#fff9f0" />
        <hemisphereLight args={['#fffdf7', '#d8c3a5', 0.5]} />
        <directionalLight
          position={[4.5, 7.5, 6.0]}
          intensity={1.2}
          color="#fff4e0"
          castShadow
        />
        <directionalLight
          position={[-4.5, 3.0, -3.5]}
          intensity={0.55}
          color="#bae6fd"
        />

        {/* Warm wooden turntable disc */}
        <mesh position={[0, -0.14, 0]} receiveShadow>
          <cylinderGeometry args={[1.65, 1.8, 0.28, 48]} />
          <meshStandardMaterial color="#f5e6d3" roughness={0.6} />
        </mesh>

        <WeirdAlCharacter
          position={[0, 0, 0]}
          rotation={[0, rotY, 0]}
          scale={1.0}
          showAccordion={showAccordion}
          showMustache={showMustache}
          showGlasses={showGlasses}
          shirtBaseColor={shirtBaseColor}
          mouthShape="open-oval"
          autoBlink
          blinkSeed={5}
          idleBounce
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
