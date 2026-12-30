import React, { useEffect, useMemo } from 'react';
import {
  createKitchenQuarryTileTexture,
  createWalkInLabelTexture,
} from './textures';

const STEEL = '#cfd6de';
const STEEL_DARK = '#8b949e';
const BUN_COLOR = '#d99643';
const PATTY_COLOR = '#58301d';
const CHEESE_COLOR = '#f5be2c';
const FRY_COLOR = '#f2be35';

/**
 * Back-of-house fast-food kitchen spanning X: [-9.0, 9.0], Z: [-8.0, -0.35].
 * Includes walk-in cooler/fridge & walk-in freezer, commercial flat-top grill
 * with exhaust hood & sizzling patties, twin deep fryer station with fry baskets
 * & golden fries, and a full burger ingredient assembly prep line.
 */
export const KitchenLine: React.FC = () => {
  const floorTex = useMemo(() => createKitchenQuarryTileTexture(7, 4), []);
  const coolerLabel = useMemo(() => createWalkInLabelTexture('WALK-IN COOLER', '#2563eb'), []);
  const freezerLabel = useMemo(() => createWalkInLabelTexture('WALK-IN FREEZER', '#0284c7'), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      coolerLabel.dispose();
      freezerLabel.dispose();
    };
  }, [floorTex, coolerLabel, freezerLabel]);

  return (
    <group>
      {/* Terracotta quarry-tile kitchen floor (Z: -8.0 to -0.35) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4.18]} receiveShadow>
        <planeGeometry args={[18.0, 7.65]} />
        <meshStandardMaterial map={floorTex} roughness={0.68} />
      </mesh>

      {/* --- WALK-IN FRIDGE (COOLER) & WALK-IN FREEZER (back-left corner) --- */}
      <group position={[-6.2, 0, -6.3]}>
        {/* Main brushed stainless steel insulated box (width 5.2, depth 3.2, height 3.55) */}
        <mesh position={[0, 1.775, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 3.55, 3.2]} />
          <meshStandardMaterial color="#cfd5dc" roughness={0.38} metalness={0.55} />
        </mesh>
        {/* Center dividing seam trim */}
        <mesh position={[0, 1.775, 1.62]}>
          <boxGeometry args={[0.1, 3.55, 0.08]} />
          <meshStandardMaterial color={STEEL_DARK} roughness={0.35} metalness={0.65} />
        </mesh>

        {/* Left chamber: WALK-IN COOLER door */}
        <group position={[-1.3, 0, 1.62]}>
          <mesh position={[0, 1.38, 0.03]} castShadow>
            <boxGeometry args={[1.68, 2.74, 0.08]} />
            <meshStandardMaterial color="#d8dee5" roughness={0.32} metalness={0.62} />
          </mesh>
          {/* Heavy chrome latch handle */}
          <mesh position={[0.62, 1.3, 0.12]}>
            <boxGeometry args={[0.12, 0.42, 0.1]} />
            <meshStandardMaterial color="#3c424b" roughness={0.3} metalness={0.8} />
          </mesh>
          {/* Round dial thermometer */}
          <mesh position={[0, 2.38, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.04, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} />
          </mesh>
          {/* Blue Cooler header sign */}
          <mesh position={[0, 3.06, 0.04]}>
            <planeGeometry args={[1.95, 0.48]} />
            <meshBasicMaterial map={coolerLabel} toneMapped={false} />
          </mesh>
        </group>

        {/* Right chamber: WALK-IN FREEZER door */}
        <group position={[1.3, 0, 1.62]}>
          <mesh position={[0, 1.38, 0.03]} castShadow>
            <boxGeometry args={[1.68, 2.74, 0.08]} />
            <meshStandardMaterial color="#cad3dc" roughness={0.32} metalness={0.65} />
          </mesh>
          <mesh position={[0.62, 1.3, 0.12]}>
            <boxGeometry args={[0.12, 0.42, 0.1]} />
            <meshStandardMaterial color="#3c424b" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, 2.38, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.04, 16]} />
            <meshStandardMaterial color="#dbeafe" roughness={0.3} />
          </mesh>
          <mesh position={[0, 3.06, 0.04]}>
            <planeGeometry args={[1.95, 0.48]} />
            <meshBasicMaterial map={freezerLabel} toneMapped={false} />
          </mesh>
        </group>
      </group>

      {/* --- COMMERCIAL FLAT-TOP GRILL & EXHAUST HOOD (center-back) --- */}
      <group position={[-0.4, 0, -6.9]}>
        {/* Stainless cabinet base */}
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.0, 1.08, 1.4]} />
          <meshStandardMaterial color={STEEL} roughness={0.36} metalness={0.62} />
        </mesh>
        {/* Heavy dark-iron flat-top griddle plate */}
        <mesh position={[0, 1.12, 0.04]} castShadow receiveShadow>
          <boxGeometry args={[3.72, 0.09, 1.14]} />
          <meshStandardMaterial color="#36393f" roughness={0.48} metalness={0.6} />
        </mesh>
        {/* Rear stainless backsplash */}
        <mesh position={[0, 1.44, -0.62]}>
          <boxGeometry args={[4.0, 0.62, 0.08]} />
          <meshStandardMaterial color={STEEL} roughness={0.3} metalness={0.72} />
        </mesh>
        {/* Sizzling burger patties (some topped with melting yellow cheddar cheese!) */}
        {[
          { x: -1.3, z: 0.15, cheese: false },
          { x: -0.78, z: -0.18, cheese: true },
          { x: -0.25, z: 0.2, cheese: true },
          { x: 0.3, z: -0.16, cheese: false },
          { x: 0.85, z: 0.18, cheese: true },
          { x: 1.35, z: -0.12, cheese: false },
        ].map((p, idx) => (
          <group key={idx} position={[p.x, 1.185, p.z]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.16, 0.165, 0.055, 16]} />
              <meshStandardMaterial color={PATTY_COLOR} roughness={0.72} />
            </mesh>
            {p.cheese && (
              <mesh position={[0, 0.032, 0]} rotation={[0, idx * 0.4, 0]}>
                <boxGeometry args={[0.24, 0.015, 0.24]} />
                <meshStandardMaterial color={CHEESE_COLOR} roughness={0.45} />
              </mesh>
            )}
          </group>
        ))}
        {/* Metal turner spatula resting on grill corner */}
        <mesh position={[1.6, 1.19, 0.35]} rotation={[0, 0.4, 0]}>
          <boxGeometry args={[0.14, 0.02, 0.24]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.25} metalness={0.85} />
        </mesh>
        {/* Subtle warm grill glow */}
        <pointLight position={[0, 1.6, 0.4]} color="#ff9d42" intensity={0.85} distance={4} decay={2} />
      </group>

      {/* --- DEEP FRYER STATION & GOLDEN FRIES DUMP (right-back) --- */}
      <group position={[4.5, 0, -6.9]}>
        {/* Triple stainless deep-fryer cabinet */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 1.12, 1.4]} />
          <meshStandardMaterial color={STEEL} roughness={0.34} metalness={0.68} />
        </mesh>
        {/* 2 Glowing hot oil fryer vats */}
        {[-0.85, 0.05].map((vx) => (
          <group key={vx} position={[vx, 1.14, 0]}>
            <mesh>
              <boxGeometry args={[0.68, 0.04, 0.92]} />
              <meshBasicMaterial color="#e69d22" toneMapped={false} />
            </mesh>
            {/* Hanging wire fry basket filled with crispy golden fries */}
            <mesh position={[0, 0.14, 0.06]} castShadow>
              <boxGeometry args={[0.52, 0.24, 0.62]} />
              <meshStandardMaterial color="#8f98a2" roughness={0.4} metalness={0.75} wireframe />
            </mesh>
            <mesh position={[0, 0.12, 0.06]}>
              <boxGeometry args={[0.46, 0.16, 0.54]} />
              <meshStandardMaterial color={FRY_COLOR} roughness={0.75} />
            </mesh>
          </group>
        ))}
        {/* Right-side stainless fry dump bin overflowing with golden fries + red fry cartons */}
        <group position={[0.98, 1.14, 0.04]}>
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[0.88, 0.12, 0.92]} />
            <meshStandardMaterial color="#d2d8df" roughness={0.3} metalness={0.72} />
          </mesh>
          {/* Mound of crispy golden french fries */}
          {Array.from({ length: 14 }, (_, i) => (
            <mesh
              key={i}
              position={[
                -0.28 + (i % 5) * 0.14,
                0.15 + (i % 3) * 0.03,
                -0.24 + Math.floor(i / 5) * 0.22,
              ]}
              rotation={[0.2 * (i % 3), i * 0.5, 0.9]}
            >
              <boxGeometry args={[0.04, 0.26, 0.04]} />
              <meshStandardMaterial color={FRY_COLOR} roughness={0.7} />
            </mesh>
          ))}
          {/* 2 standing red fry boxes ready for pickup */}
          {[-0.22, 0.22].map((fx) => (
            <group key={fx} position={[fx, 0.22, 0.34]}>
              <mesh castShadow>
                <boxGeometry args={[0.16, 0.24, 0.1]} />
                <meshStandardMaterial color="#c82026" roughness={0.48} />
              </mesh>
              <mesh position={[0, 0.14, 0]}>
                <sphereGeometry args={[0.075, 8, 8]} />
                <meshStandardMaterial color={FRY_COLOR} roughness={0.7} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* --- OVERHEAD COMMERCIAL STAINLESS EXHAUST HOOD (above grill & fryers) --- */}
      <group position={[1.9, 3.35, -6.9]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[8.8, 0.72, 1.95]} />
          <meshStandardMaterial color="#d6dce3" roughness={0.3} metalness={0.72} />
        </mesh>
        {/* Warm recessed hood task light strip */}
        <mesh position={[0, -0.37, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.8, 0.22]} />
          <meshBasicMaterial color="#fff3d6" toneMapped={false} />
        </mesh>
      </group>

      {/* --- CENTER BURGER ASSEMBLY & INGREDIENTS PREP LINE (Z = -3.3) --- */}
      <group position={[0.4, 0, -3.35]}>
        {/* Stainless steel prep counter */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.8, 1.12, 1.35]} />
          <meshStandardMaterial color={STEEL} roughness={0.36} metalness={0.62} />
        </mesh>
        <mesh position={[0, 1.14, 0]} receiveShadow>
          <boxGeometry args={[6.9, 0.06, 1.42]} />
          <meshStandardMaterial color="#dfe5ec" roughness={0.28} metalness={0.7} />
        </mesh>

        {/* Ingredient hotel pans across the top: buns, patties, cheese, lettuce, tomatoes, pickles */}
        {[
          { x: -2.45, color: BUN_COLOR, label: 'buns' },
          { x: -1.55, color: PATTY_COLOR, label: 'patties' },
          { x: -0.65, color: CHEESE_COLOR, label: 'cheese' },
          { x: 0.25, color: '#4ca64c', label: 'lettuce' },
          { x: 1.15, color: '#dc2626', label: 'tomato' },
          { x: 2.05, color: '#6b8e23', label: 'pickles' },
        ].map((pan) => (
          <group key={pan.label} position={[pan.x, 1.18, -0.18]}>
            {/* Steel hotel pan rim */}
            <mesh>
              <boxGeometry args={[0.78, 0.1, 0.68]} />
              <meshStandardMaterial color="#aeb6c0" roughness={0.32} metalness={0.75} />
            </mesh>
            {/* Pile of fresh ingredient inside pan */}
            <mesh position={[0, 0.065, 0]} castShadow>
              <boxGeometry args={[0.68, 0.08, 0.58]} />
              <meshStandardMaterial color={pan.color} roughness={0.65} />
            </mesh>
          </group>
        ))}

        {/* Assembled finished burgers sitting ready on the cutting board front */}
        {[-1.1, 0.3, 1.7].map((bx) => (
          <group key={bx} position={[bx, 1.175, 0.42]}>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.06, 14]} />
              <meshStandardMaterial color={BUN_COLOR} roughness={0.65} />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.135, 0.135, 0.045, 14]} />
              <meshStandardMaterial color={PATTY_COLOR} roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <boxGeometry args={[0.24, 0.02, 0.24]} />
              <meshStandardMaterial color={CHEESE_COLOR} roughness={0.48} />
            </mesh>
            <mesh position={[0, 0.145, 0]}>
              <cylinderGeometry args={[0.15, 0.14, 0.025, 12]} />
              <meshStandardMaterial color="#4ca64c" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.19, 0]} scale={[1, 0.55, 1]}>
              <sphereGeometry args={[0.145, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color={BUN_COLOR} roughness={0.6} />
            </mesh>
          </group>
        ))}

        {/* Red ketchup & yellow mustard squeeze bottles */}
        <group position={[2.85, 1.175, 0.28]}>
          <mesh position={[-0.12, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.3, 12]} />
            <meshStandardMaterial color="#d62828" roughness={0.42} />
          </mesh>
          <mesh position={[-0.12, 0.34, 0]}>
            <coneGeometry args={[0.04, 0.1, 10]} />
            <meshStandardMaterial color="#d62828" roughness={0.42} />
          </mesh>
          <mesh position={[0.12, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 0.3, 12]} />
            <meshStandardMaterial color={CHEESE_COLOR} roughness={0.42} />
          </mesh>
          <mesh position={[0.12, 0.34, 0]}>
            <coneGeometry args={[0.04, 0.1, 10]} />
            <meshStandardMaterial color={CHEESE_COLOR} roughness={0.42} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
