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
import { SupermarketExterior } from '../sets';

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
 * 6-second (360-frame @ 60fps) sweeping hero exterior shot of the Walmart-inspired
 * SupermarketExterior featuring both entrance portals, the blue fascia & yellow
 * spark emblem, pickup awning, pylon sign, parking lot, and parked vehicles.
 */
export const SupermarketExteriorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const t = interpolate(frame, [0, 360], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camX = interpolate(t, [0, 0.5, 1], [38.0, 2.0, -34.0]);
  const camY = interpolate(t, [0, 0.5, 1], [15.0, 11.2, 13.5]);
  const camZ = interpolate(t, [0, 0.5, 1], [54.0, 56.0, 50.0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#b8dcf7' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: [camX, camY, camZ], near: 0.4, far: 220 }}
      >
        <CameraAim target={[0, 3.6, 8.0]} />
        <SupermarketExterior showVehicles />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
