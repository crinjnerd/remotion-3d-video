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
import { BurgerRestaurantExterior } from '../sets';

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
 * 6-second (360-frame @ 60fps) sweeping exterior showcase of the modern
 * McDonald's-inspired BurgerRestaurantExterior featuring the Golden Arches
 * entrance tower & pylon sign, drive-thru lane, parking lot, and our vehicles.
 */
export const BurgerRestaurantExteriorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle sweeping hero establishing shot from right-front (pylon & facade) to left-front (drive-thru)
  const t = interpolate(frame, [0, 360], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camX = interpolate(t, [0, 0.5, 1], [32.0, 2.0, -30.5]);
  const camY = interpolate(t, [0, 0.5, 1], [13.5, 9.8, 12.2]);
  const camZ = interpolate(t, [0, 0.5, 1], [46.5, 48.0, 44.5]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#b2d7f5' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: [camX, camY, camZ], near: 0.4, far: 180 }}
      >
        <CameraAim target={[0, 3.2, 6.0]} />
        <BurgerRestaurantExterior showVehicles />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
