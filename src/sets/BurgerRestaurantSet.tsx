import React from 'react';
import { DiningArea } from './burger/DiningArea';
import { KitchenLine } from './burger/KitchenLine';
import { OrderCounter } from './burger/OrderCounter';

const BRAND_RED = '#c82026';
const BRAND_GOLD = '#f5be2c';
const WALL_CREAM = '#f3ece0';
const WALL_H = 4.6;

/**
 * Full stylized fast-food burger restaurant set inspired by McDonald's / Burger King.
 * Footprint: X [-9.0, 9.0], Z [-10.0, 17.2].
 * - Doubled Dining Area (Z: 0.0 to 17.2): 3 self-order kiosks, 6 round 2-chair tables,
 *   4 large 6-seat red vinyl booths, soda fountain bar, and trash/tray return station.
 * - Order Counter (Z: -0.35): 3 POS registers, pickup trays/bags, overhead menu boards.
 * - Dividing Partition Wall (Z: -2.2): separates front-of-house from back-of-house kitchen
 *   with a central staff pass-through doorway.
 * - Kitchen Line (Z: -10.0 to -2.2): quarry-tile floor, walk-in cooler & freezer,
 *   flat-top grill with exhaust hood & sizzling burgers, twin deep fryers & fries station,
 *   and full burger ingredient prep assembly line.
 */
export const BurgerRestaurantSet: React.FC = () => {
  return (
    <group>
      <color attach="background" args={['#e8dfd2']} />
      <fog attach="fog" args={['#e8dfd2', 44, 98]} />

      {/* Bright cheerful fast-food interior lighting rig */}
      <hemisphereLight args={['#fffaf0', '#8d7562', 1.15]} />
      <ambientLight color="#fff6ea" intensity={0.32} />
      <directionalLight
        position={[-16, 26, 22]}
        color="#ffe8c8"
        intensity={1.75}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={20}
        shadow-camera-bottom={-18}
        shadow-camera-near={2}
        shadow-camera-far={68}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[14, 16, -16]} color="#d4e6ff" intensity={0.55} />

      {/* Architectural plinth base beneath entire restaurant */}
      <mesh position={[0, -0.22, 3.6]} receiveShadow>
        <boxGeometry args={[18.8, 0.42, 28.0]} />
        <meshStandardMaterial color="#b9b2a8" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 2.0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color="#d8d0c4" roughness={0.95} />
      </mesh>

      {/* --- EXTERIOR / PERIMETER CUTAWAY WALLS --- */}
      {/* Back kitchen wall (Z = -10.0) */}
      <mesh position={[0, WALL_H / 2, -10.0]} receiveShadow>
        <boxGeometry args={[18.4, WALL_H, 0.24]} />
        <meshStandardMaterial color="#e6eaef" roughness={0.75} />
      </mesh>
      {/* Left perimeter wall (X = -9.0) */}
      <mesh position={[-9.0, WALL_H / 2, 3.6]} receiveShadow>
        <boxGeometry args={[0.24, WALL_H, 27.4]} />
        <meshStandardMaterial color={WALL_CREAM} roughness={0.85} />
      </mesh>
      {/* Right perimeter wall (X = +9.0) */}
      <mesh position={[9.0, WALL_H / 2, 3.6]} receiveShadow>
        <boxGeometry args={[0.24, WALL_H, 27.4]} />
        <meshStandardMaterial color={WALL_CREAM} roughness={0.85} />
      </mesh>
      {/* Classic fast-food red & gold brand accent stripes along doubled dining walls */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh position={[side * 8.84, 1.55, 8.6]}>
            <boxGeometry args={[0.06, 0.28, 17.2]} />
            <meshStandardMaterial color={BRAND_RED} roughness={0.45} />
          </mesh>
          <mesh position={[side * 8.84, 1.32, 8.6]}>
            <boxGeometry args={[0.06, 0.14, 17.2]} />
            <meshStandardMaterial color={BRAND_GOLD} roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* Low front entrance cutaway rim (Z = 17.2) */}
      <mesh position={[0, 0.2, 17.2]} receiveShadow>
        <boxGeometry args={[18.4, 0.4, 0.24]} />
        <meshStandardMaterial color="#d2c9bc" roughness={0.8} />
      </mesh>

      {/* --- PARTITION WALL SEPARATING FRONT (DINING/COUNTER) & BACK (KITCHEN) AT Z = -2.2 --- */}
      <group position={[0, 0, -2.2]}>
        {/* Left solid wall segment (X: -9.0 to -2.1) */}
        <mesh position={[-5.55, WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.9, WALL_H, 0.26]} />
          <meshStandardMaterial color="#ece5d8" roughness={0.8} />
        </mesh>
        {/* Right solid wall segment (X: +2.1 to +9.0) */}
        <mesh position={[5.55, WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.9, WALL_H, 0.26]} />
          <meshStandardMaterial color="#ece5d8" roughness={0.8} />
        </mesh>
        {/* Doorway transom header above central pass-through (X: -2.1 to +2.1) */}
        <mesh position={[0, 3.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 1.5, 0.26]} />
          <meshStandardMaterial color="#ece5d8" roughness={0.8} />
        </mesh>
        {/* Clean stainless steel doorway trim casing */}
        {[-2.1, 2.1].map((dx) => (
          <mesh key={dx} position={[dx, 1.55, 0]}>
            <boxGeometry args={[0.12, 3.1, 0.3]} />
            <meshStandardMaterial color="#8f98a2" roughness={0.35} metalness={0.65} />
          </mesh>
        ))}
        {/* Brand red & gold trim stripes facing the dining room / counter */}
        {[-5.55, 5.55].map((wx) => (
          <group key={wx}>
            <mesh position={[wx, 2.1, 0.145]}>
              <boxGeometry args={[6.9, 0.24, 0.04]} />
              <meshStandardMaterial color={BRAND_RED} roughness={0.45} />
            </mesh>
            <mesh position={[wx, 1.9, 0.145]}>
              <boxGeometry args={[6.9, 0.12, 0.04]} />
              <meshStandardMaterial color={BRAND_GOLD} roughness={0.4} />
            </mesh>
          </group>
        ))}
        {/* Filler quarry-tile strip bridging counter rear walkway (Z: -2.2 to 0.0) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 1.1]} receiveShadow>
          <planeGeometry args={[18.0, 2.2]} />
          <meshStandardMaterial color="#8f4537" roughness={0.72} />
        </mesh>
      </group>

      {/* --- SUB-AREAS --- */}
      <DiningArea />
      <OrderCounter />
      {/* Back-of-house kitchen shifted cleanly behind the dividing wall (Z: -10.0 to -2.35) */}
      <group position={[0, 0, -2.0]}>
        <KitchenLine />
      </group>
    </group>
  );
};
