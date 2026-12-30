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
import { HouseExterior } from '../sets';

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
 * 6-second (360-frame @ 60fps) establishing exterior tour of the suburban
 * manufactured home showing the full yard, striped grass lawn, white picket fence,
 * front porch/steps, walkway, mailbox, siding, and gable shingle roof.
 */
export const HouseExteriorPreviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle sweeping front-yard establishing pan from right 3/4 to left 3/4 view
  const t = interpolate(frame, [0, 360], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camX = interpolate(t, [0, 0.5, 1], [21.5, 0.5, -20.5]);
  const camY = interpolate(t, [0, 0.5, 1], [10.8, 7.2, 10.2]);
  const camZ = interpolate(t, [0, 0.5, 1], [41.5, 38.5, 40.5]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#b8daf5' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 46, position: [camX, camY, camZ], near: 0.3, far: 160 }}
      >
        <CameraAim target={[-1.0, 2.35, 3.0]} />
        <HouseExterior porchLightOn gateOpen={frame >= 150 && frame <= 270} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
