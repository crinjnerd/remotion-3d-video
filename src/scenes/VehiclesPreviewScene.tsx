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
import { PickupTruck, SedanCar, SportsCar } from '../vehicles';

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
 * 6-second (360-frame @ 60fps) vehicle showcase featuring:
 * - Ford F-150 inspired crew-cab pickup truck (Atlas blue)
 * - Hyundai Elantra inspired fastback sedan (metallic slate silver)
 * - Corvette C8 inspired mid-engine sports car (Torch Red)
 * Rotates smoothly from front 3/4 to rear 3/4 so front grilles, DRLs,
 * open truck bed, connected sedan light bar, and Corvette wing/V8 hatch all show clearly.
 */
export const VehiclesPreviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Smooth slow 180-degree turntable swing around the trio
  const p = interpolate(frame, [0, 360], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const angle = interpolate(p, [0, 1], [0.65, 2.48]);
  const radius = 20.5;
  const camX = Math.cos(angle) * radius;
  const camZ = Math.sin(angle) * radius;
  const camY = interpolate(p, [0, 0.5, 1], [7.8, 8.4, 7.6]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#c9def0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 48, position: [camX, camY, camZ], near: 0.3, far: 140 }}
      >
        <color attach="background" args={['#c9def0']} />
        <fog attach="fog" args={['#d8e7f4', 28, 70]} />
        <CameraAim target={[0, 0.85, 0]} />

        {/* Bright sunny daylight studio rig */}
        <hemisphereLight args={['#eef6ff', '#5d636e', 1.15]} />
        <ambientLight color="#fff6ea" intensity={0.28} />
        <directionalLight
          position={[-14, 18, 16]}
          color="#ffe9c8"
          intensity={1.9}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-camera-near={2}
          shadow-camera-far={50}
          shadow-bias={-0.0004}
          shadow-normalBias={0.03}
        />
        <directionalLight position={[14, 10, -14]} color="#cce2ff" intensity={0.6} />

        {/* Clean suburban asphalt lot with parking stall lines between vehicles */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[90, 90]} />
          <meshStandardMaterial color="#4c5159" roughness={0.92} />
        </mesh>
        {[-1.85, 1.85].map((lz) => (
          <mesh key={lz} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, lz]}>
            <planeGeometry args={[7.8, 0.14]} />
            <meshStandardMaterial color="#e6e1d3" roughness={0.8} />
          </mesh>
        ))}

        {/* Pickup Truck (Ford F-150 style) */}
        <PickupTruck position={[0, 0, -3.65]} rotation={[0, Math.PI / 2, 0]} headlightsOn />

        {/* Sedan (Hyundai Elantra style) */}
        <SedanCar position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} headlightsOn />

        {/* Sports Car (Corvette C8 style) */}
        <SportsCar position={[0, 0, 3.65]} rotation={[0, Math.PI / 2, 0]} headlightsOn />
      </ThreeCanvas>

      {/* Clean floating legend pill */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          fontSize: 32,
          color: '#1f242c',
          background: 'rgba(255, 255, 255, 0.9)',
          border: '2px solid rgba(31, 36, 44, 0.14)',
          borderRadius: 999,
          padding: '10px 28px',
          whiteSpace: 'nowrap',
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        }}
      >
        Pickup Truck • Sedan • Sports Car
      </div>
    </AbsoluteFill>
  );
};
