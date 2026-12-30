import React from 'react';
import { DiningArea } from './burger/DiningArea';
import { KitchenLine } from './burger/KitchenLine';
import { OrderCounter } from './burger/OrderCounter';

const BRAND_RED = '#c82026';
const BRAND_GOLD = '#f5be2c';
const WALL_CREAM = '#f3ece0';
const WALL_H = 4.5;

/**
 * Full stylized fast-food burger restaurant set inspired by McDonald's / Burger King.
 * Footprint: X [-9.0, 9.0], Z [-8.0, 8.6].
 * - Front dining area (Z: 0.0 to 8.6): 2 self-order kiosks, 3 round 2-chair tables,
 *   2 large 6-seat red vinyl booths, and a self-serve soda fountain.
 * - Center order counter (Z: -0.35): 3 POS registers, pickup trays/bags, overhead menu boards.
 * - Back kitchen line (Z: -8.0 to -0.35): quarry-tile floor, walk-in cooler & freezer,
 *   flat-top grill with exhaust hood & sizzling burgers, twin deep fryers & fries station,
 *   and full burger ingredient prep assembly line.
 */
export const BurgerRestaurantSet: React.FC = () => {
  return (
    <group>
      <color attach="background" args={['#e8dfd2']} />
      <fog attach="fog" args={['#e8dfd2', 36, 80]} />

      {/* Bright cheerful fast-food interior lighting rig */}
      <hemisphereLight args={['#fffaf0', '#8d7562', 1.15]} />
      <ambientLight color="#fff6ea" intensity={0.32} />
      <directionalLight
        position={[-14, 22, 16]}
        color="#ffe8c8"
        intensity={1.75}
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
      <directionalLight position={[14, 14, -14]} color="#d4e6ff" intensity={0.55} />

      {/* Architectural plinth base beneath entire restaurant */}
      <mesh position={[0, -0.22, 0.3]} receiveShadow>
        <boxGeometry args={[18.8, 0.42, 17.4]} />
        <meshStandardMaterial color="#b9b2a8" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#d8d0c4" roughness={0.95} />
      </mesh>

      {/* --- EXTERIOR / PERIMETER CUTAWAY WALLS --- */}
      {/* Back kitchen wall (Z = -8.0) */}
      <mesh position={[0, WALL_H / 2, -8.0]} receiveShadow>
        <boxGeometry args={[18.4, WALL_H, 0.24]} />
        <meshStandardMaterial color="#e6eaef" roughness={0.75} />
      </mesh>
      {/* Left perimeter wall (X = -9.0) */}
      <mesh position={[-9.0, WALL_H / 2, 0.3]} receiveShadow>
        <boxGeometry args={[0.24, WALL_H, 16.8]} />
        <meshStandardMaterial color={WALL_CREAM} roughness={0.85} />
      </mesh>
      {/* Right perimeter wall (X = +9.0) */}
      <mesh position={[9.0, WALL_H / 2, 0.3]} receiveShadow>
        <boxGeometry args={[0.24, WALL_H, 16.8]} />
        <meshStandardMaterial color={WALL_CREAM} roughness={0.85} />
      </mesh>
      {/* Classic fast-food red & gold brand accent stripes along dining walls */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh position={[side * 8.84, 1.55, 4.3]}>
            <boxGeometry args={[0.06, 0.28, 8.6]} />
            <meshStandardMaterial color={BRAND_RED} roughness={0.45} />
          </mesh>
          <mesh position={[side * 8.84, 1.32, 4.3]}>
            <boxGeometry args={[0.06, 0.14, 8.6]} />
            <meshStandardMaterial color={BRAND_GOLD} roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* Low front entrance cutaway rim (Z = 8.6) with glass door hint */}
      <mesh position={[0, 0.2, 8.6]} receiveShadow>
        <boxGeometry args={[18.4, 0.4, 0.24]} />
        <meshStandardMaterial color="#d2c9bc" roughness={0.8} />
      </mesh>

      {/* --- SUB-AREAS --- */}
      <DiningArea />
      <OrderCounter />
      <KitchenLine />
    </group>
  );
};
