import React from 'react';
import { Bathroom } from './house/Bathroom';
import { Kitchen } from './house/Kitchen';
import { LivingRoom } from './house/LivingRoom';
import { MasterBedroom } from './house/MasterBedroom';
import { SecondBedroom } from './house/SecondBedroom';

const WALL_HEIGHT = 3.6;
const WALL_THICKNESS = 0.22;
const WALL_COLOR = '#f2eadb';
const TRIM_COLOR = '#dfd4c0';

interface WallSegmentProps {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  height?: number;
  color?: string;
}

const WallSegment: React.FC<WallSegmentProps> = ({
  x1,
  z1,
  x2,
  z2,
  height = WALL_HEIGHT,
  color = WALL_COLOR,
}) => {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const length = Math.hypot(dx, dz);
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const angle = -Math.atan2(dz, dx);

  return (
    <group position={[cx, 0, cz]} rotation={[0, angle, 0]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, height, WALL_THICKNESS]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      {/* Subtle architectural top cap */}
      <mesh position={[0, height + 0.025, 0]}>
        <boxGeometry args={[length + 0.02, 0.05, WALL_THICKNESS + 0.03]} />
        <meshStandardMaterial color={TRIM_COLOR} roughness={0.78} />
      </mesh>
    </group>
  );
};

/**
 * Complete open-top dollhouse 3D house set (17.0 x 13.1 units):
 * - Back row (Z: -6.6 to 0.0):
 *     - Living Room:     X [-8.5, 0.0]  (8.5 x 6.6 = 56.1 sq units)
 *     - Kitchen:         X [ 0.0, 8.5]  (8.5 x 6.6 = 56.1 sq units)
 * - Front row (Z: 0.0 to 6.5):
 *     - Master Bedroom:  X [-8.5,-2.0]  (6.5 x 6.5 = 42.25 sq units ≈ 75% of Living Room)
 *     - Bathroom:        X [-2.0, 2.5]  (4.5 x 6.5 = 29.25 sq units)
 *     - Second Bedroom:  X [ 2.5, 8.5]  (6.0 x 6.5 = 39.0 sq units)
 */
export const HouseSet: React.FC = () => {
  return (
    <group>
      {/* Soft warm daylight background & atmospheric studio floor */}
      <color attach="background" args={['#e9dfd0']} />
      <fog attach="fog" args={['#e9dfd0', 28, 62]} />

      {/* Warm key + soft ambient fill lighting rig */}
      <hemisphereLight args={['#fff7e8', '#8d755d', 1.05]} />
      <ambientLight color="#fff4e0" intensity={0.32} />
      <directionalLight
        position={[-14, 18, 12]}
        color="#ffe1b3"
        intensity={1.9}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
        shadow-camera-near={2}
        shadow-camera-far={48}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      {/* Gentle cool fill from opposite corner for crisp architectural depth */}
      <directionalLight position={[14, 11, -10]} color="#d4e6ff" intensity={0.55} />

      {/* Architectural plinth base beneath the entire house */}
      <mesh position={[0, -0.22, -0.05]} receiveShadow>
        <boxGeometry args={[17.8, 0.42, 13.9]} />
        <meshStandardMaterial color="#c9bfb0" roughness={0.85} />
      </mesh>
      {/* Soft outer ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#ddd2c2" roughness={0.95} />
      </mesh>

      {/* Exterior walls */}
      <WallSegment x1={-8.5} z1={-6.6} x2={8.5} z2={-6.6} /> {/* Back wall */}
      <WallSegment x1={-8.5} z1={-6.6} x2={-8.5} z2={6.5} /> {/* Left wall */}
      <WallSegment x1={8.5} z1={-6.6} x2={8.5} z2={6.5} /> {/* Right wall */}
      <WallSegment x1={-8.5} z1={6.5} x2={8.5} z2={6.5} height={0.34} color="#dcd1be" /> {/* Low front cutaway rim */}

      {/* Interior room divider walls */}
      {/* Living Room <-> Kitchen (wide open pass-through Z: -4.1 to -0.8) */}
      <WallSegment x1={0} z1={-6.6} x2={0} z2={-4.1} />
      <WallSegment x1={0} z1={-0.8} x2={0} z2={0} />

      {/* Back row <-> Front row (Z = 0.0) with doorway gaps */}
      <WallSegment x1={-8.5} z1={0} x2={-3.2} z2={0} /> {/* Behind Master gaming desk */}
      {/* Doorway: Master Bedroom (-3.2 to -2.0) */}
      <WallSegment x1={-2.0} z1={0} x2={2.5} z2={0} /> {/* Solid wall behind Bathroom shower & vanity */}
      {/* Doorway: Second Bedroom (2.5 to 3.6) */}
      <WallSegment x1={3.6} z1={0} x2={8.5} z2={0} />

      {/* Master Bedroom <-> Bathroom (solid wall holding 55" TV) */}
      <WallSegment x1={-2.0} z1={0} x2={-2.0} z2={6.5} />

      {/* Bathroom <-> Second Bedroom */}
      <WallSegment x1={2.5} z1={0} x2={2.5} z2={6.5} />

      {/* Glowing sunlit windows on exterior left wall (Living Room) & right wall */}
      <group position={[-8.37, 2.05, -3.55]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[2.2, 1.5]} />
          <meshBasicMaterial color="#fff3d4" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[2.34, 0.08, 0.06]} />
          <meshStandardMaterial color="#b98352" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.08, 1.64, 0.06]} />
          <meshStandardMaterial color="#b98352" roughness={0.6} />
        </mesh>
      </group>

      {/* Five Rooms */}
      <LivingRoom />
      <Kitchen />
      <MasterBedroom />
      <Bathroom />
      <SecondBedroom />
    </group>
  );
};
