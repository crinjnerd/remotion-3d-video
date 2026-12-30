import React, { useEffect, useMemo } from 'react';
import { Bathroom } from './house/Bathroom';
import { Kitchen, type ElectricRangeState } from './house/Kitchen';
import { LivingRoom } from './house/LivingRoom';
import { MasterBedroom } from './house/MasterBedroom';
import { SecondBedroom } from './house/SecondBedroom';
import { createHallRunnerTexture, createHardwoodTexture } from './house/textures';

export interface HouseDeviceStates {
  livingRoomTvOn?: boolean;
  ps5On?: boolean;
  masterTvOn?: boolean;
  pcOn?: boolean;
  secondBedroomLaptopOn?: boolean;
  electricRange?: ElectricRangeState;
}

export interface HouseSetProps {
  /** Dynamic on/off states so characters can interact with TVs, PS5, PCs, and electric range */
  devices?: HouseDeviceStates;
}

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
      <mesh position={[0, height + 0.025, 0]}>
        <boxGeometry args={[length + 0.02, 0.05, WALL_THICKNESS + 0.03]} />
        <meshStandardMaterial color={TRIM_COLOR} roughness={0.78} />
      </mesh>
    </group>
  );
};

/**
 * Complete open-top dollhouse 3D house set (19.0 x 15.4 units) with central hallway:
 * - Back row (Z: -7.0 to -0.6):
 *     - Living Room:     X [-9.5,  0.0]  (9.5 x 6.4 = 60.8 sq units)
 *     - Kitchen:         X [ 0.0,  9.5]  (9.5 x 6.4 = 60.8 sq units)
 * - Hallway (Z: -0.6 to +1.4):
 *     - Central corridor spanning X [-9.5, 9.5] with runner rug & doorways to all rooms
 * - Front row (Z: +1.4 to +8.4):
 *     - Master Bedroom:  X [-9.5, -1.5]  (8.0 x 7.0 = 56.0 sq units — enlarged!)
 *     - Bathroom:        X [-1.5,  3.5]  (5.0 x 7.0 = 35.0 sq units)
 *     - Second Bedroom:  X [ 3.5,  9.5]  (6.0 x 7.0 = 42.0 sq units)
 */
export const HouseSet: React.FC<HouseSetProps> = ({ devices }) => {
  const hallFloorTex = useMemo(() => createHardwoodTexture(undefined, 7, 1), []);
  const hallRunnerTex = useMemo(() => createHallRunnerTexture(), []);

  useEffect(() => {
    return () => {
      hallFloorTex.dispose();
      hallRunnerTex.dispose();
    };
  }, [hallFloorTex, hallRunnerTex]);

  return (
    <group>
      <color attach="background" args={['#e9dfd0']} />
      <fog attach="fog" args={['#e9dfd0', 32, 72]} />

      {/* Warm key + soft ambient fill lighting rig */}
      <hemisphereLight args={['#fff7e8', '#8d755d', 1.05]} />
      <ambientLight color="#fff4e0" intensity={0.32} />
      <directionalLight
        position={[-16, 20, 14]}
        color="#ffe1b3"
        intensity={1.9}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-camera-near={2}
        shadow-camera-far={54}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[15, 12, -12]} color="#d4e6ff" intensity={0.55} />

      {/* Architectural plinth base beneath the entire house */}
      <mesh position={[0, -0.22, 0.7]} receiveShadow>
        <boxGeometry args={[19.8, 0.42, 16.2]} />
        <meshStandardMaterial color="#c9bfb0" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 0]} receiveShadow>
        <planeGeometry args={[110, 110]} />
        <meshStandardMaterial color="#ddd2c2" roughness={0.95} />
      </mesh>

      {/* Central Hallway Floor (Z: -0.6 to +1.4, X: -9.5 to +9.5) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.4]} receiveShadow>
        <planeGeometry args={[19.0, 2.0]} />
        <meshStandardMaterial map={hallFloorTex} roughness={0.72} />
      </mesh>
      {/* Hallway patterned runner rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.2, 0.016, 0.4]} receiveShadow>
        <planeGeometry args={[12.8, 1.08]} />
        <meshStandardMaterial map={hallRunnerTex} roughness={0.92} />
      </mesh>

      {/* Exterior walls */}
      <WallSegment x1={-9.5} z1={-7.0} x2={9.5} z2={-7.0} /> {/* Back wall */}
      <WallSegment x1={-9.5} z1={-7.0} x2={-9.5} z2={8.4} /> {/* Left wall */}
      <WallSegment x1={9.5} z1={-7.0} x2={9.5} z2={8.4} /> {/* Right wall */}
      <WallSegment x1={-9.5} z1={8.4} x2={9.5} z2={8.4} height={0.34} color="#dcd1be" /> {/* Low front cutaway rim */}

      {/* Living Room <-> Kitchen divider (wide open pass-through Z: -4.4 to -1.1) */}
      <WallSegment x1={0} z1={-7.0} x2={0} z2={-4.4} />
      <WallSegment x1={0} z1={-1.1} x2={0} z2={-0.6} />

      {/* North Hallway Wall (Z = -0.6) with open doorways to Living Room & Kitchen */}
      <WallSegment x1={-9.5} z1={-0.6} x2={-5.6} z2={-0.6} />
      {/* Doorway: Living Room <-> Hallway (-5.6 to -3.5) */}
      <WallSegment x1={-3.5} z1={-0.6} x2={1.2} z2={-0.6} />
      {/* Doorway: Kitchen <-> Hallway (1.2 to 3.4) */}
      <WallSegment x1={3.4} z1={-0.6} x2={9.5} z2={-0.6} />

      {/* South Hallway Wall (Z = +1.4) with open doorways to Master Bedroom, Bathroom & 2nd Bedroom */}
      <WallSegment x1={-9.5} z1={1.4} x2={-3.2} z2={1.4} />
      {/* Doorway: Hallway <-> Master Bedroom (-3.2 to -1.6) */}
      <WallSegment x1={-1.6} z1={1.4} x2={0.9} z2={1.4} />
      {/* Doorway: Hallway <-> Bathroom (0.9 to 2.2) */}
      <WallSegment x1={2.2} z1={1.4} x2={3.7} z2={1.4} />
      {/* Doorway: Hallway <-> Second Bedroom (3.7 to 5.1) */}
      <WallSegment x1={5.1} z1={1.4} x2={9.5} z2={1.4} />

      {/* Master Bedroom <-> Bathroom divider (solid wall holding 55" TV) */}
      <WallSegment x1={-1.5} z1={1.4} x2={-1.5} z2={8.4} />

      {/* Bathroom <-> Second Bedroom divider */}
      <WallSegment x1={3.5} z1={1.4} x2={3.5} z2={8.4} />

      {/* Subtle sunlit window on Living Room left wall */}
      <group position={[-9.37, 2.05, -3.85]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[2.3, 1.5]} />
          <meshBasicMaterial color="#fff3d4" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[2.44, 0.08, 0.06]} />
          <meshStandardMaterial color="#b98352" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.08, 1.64, 0.06]} />
          <meshStandardMaterial color="#b98352" roughness={0.6} />
        </mesh>
      </group>

      {/* Rooms with dynamic interactive device props */}
      <LivingRoom tvOn={devices?.livingRoomTvOn} ps5On={devices?.ps5On} />
      <Kitchen electricRange={devices?.electricRange} />
      <MasterBedroom tvOn={devices?.masterTvOn} pcOn={devices?.pcOn} />
      <Bathroom />
      <SecondBedroom laptopOn={devices?.secondBedroomLaptopOn} />
    </group>
  );
};
