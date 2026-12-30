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
import { CatCharacter, DogCharacter } from '../characters';
import { HouseSet } from '../sets';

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
 * 5-second (300-frame @ 60fps) Living Room showcase rendering the medium-large
 * golden DogCharacter and orange tabby CatCharacter on the patterned living room
 * rug in front of the 75" TV, PS5 mantle, black couch, and leather recliner.
 */
export const LivingRoomPetsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle push-in mid-clip to admire both pets clearly
  const zoomT = interpolate(frame, [65, 130, 220, 275], [0, 1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const camX = interpolate(zoomT, [0, 1], [-4.15, -4.35]);
  const camY = interpolate(zoomT, [0, 1], [3.55, 2.35]);
  const camZ = interpolate(zoomT, [0, 1], [0.25, -0.95]);
  const targetX = interpolate(zoomT, [0, 1], [-4.75, -4.72]);
  const targetY = interpolate(zoomT, [0, 1], [0.95, 0.7]);
  const targetZ = interpolate(zoomT, [0, 1], [-4.65, -4.15]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#e9dfd0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 44, position: [camX, camY, camZ], near: 0.2, far: 120 }}
      >
        <CameraAim target={[targetX, targetY, targetZ]} />
        <HouseSet
          devices={{
            livingRoomTvOn: true,
            ps5On: true,
          }}
        />

        {/* Medium-large golden dog resting squarely on the left-center of the patterned rug */}
        <DogCharacter
          position={[-5.48, 0.018, -4.18]}
          rotation={[0, 0.58, 0]}
          scale={1.0}
          wagTail
          autoBlink
          blinkSeed={4}
          headTilt={[0, 0.14, Math.sin(frame / 42) * 0.04]}
        />

        {/* Orange tabby cat lounging beside the dog on the right-center of the rug */}
        <CatCharacter
          position={[-3.95, 0.018, -3.98]}
          rotation={[0, -0.52, 0]}
          scale={1.0}
          swayTail
          autoBlink
          blinkSeed={12}
          headTilt={[0, -0.1, Math.sin(frame / 50 + 1) * 0.04]}
        />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
