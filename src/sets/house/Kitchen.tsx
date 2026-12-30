import React, { useEffect, useMemo } from 'react';
import { createKitchenTileTexture } from './textures';

/**
 * Stylized Kitchen spanning X: [0.0, 8.5], Z: [-6.6, 0.0] (56.1 sq units).
 * Features double-basin sink, island countertop, fridge/freezer combo,
 * electric range, and ample upper & lower cabinets.
 */
export const Kitchen: React.FC = () => {
  const tileTex = useMemo(() => createKitchenTileTexture(4, 3), []);

  useEffect(() => {
    return () => tileTex.dispose();
  }, [tileTex]);

  const cabColor = '#e8dfd1';
  const cabTrim = '#c9bda9';
  const counterColor = '#f4f2ee';
  const steelColor = '#c5ccd4';

  return (
    <group>
      {/* Stone-tile kitchen floor (X: 0 to 8.5, Z: -6.6 to 0) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.25, 0, -3.3]} receiveShadow>
        <planeGeometry args={[8.5, 6.6]} />
        <meshStandardMaterial map={tileTex} roughness={0.55} />
      </mesh>

      {/* Refrigerator / Freezer combo unit (French top + lower freezer drawer) */}
      <group position={[1.02, 0, -5.92]}>
        {/* Main stainless chassis */}
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 2.6, 1.05]} />
          <meshStandardMaterial color={steelColor} roughness={0.32} metalness={0.58} />
        </mesh>
        {/* Subtle top-freezer horizontal divider seam */}
        <mesh position={[0, 1.72, 0.532]}>
          <boxGeometry args={[1.32, 0.03, 0.02]} />
          <meshStandardMaterial color="#58616c" roughness={0.5} />
        </mesh>
        {/* Center vertical seam on French doors */}
        <mesh position={[0, 2.15, 0.532]}>
          <boxGeometry args={[0.025, 0.84, 0.02]} />
          <meshStandardMaterial color="#58616c" roughness={0.5} />
        </mesh>
        {/* Ice/water dispenser recess */}
        <mesh position={[-0.36, 1.98, 0.534]}>
          <boxGeometry args={[0.26, 0.34, 0.02]} />
          <meshStandardMaterial color="#1f242c" roughness={0.35} />
        </mesh>
        {/* Stainless vertical handles */}
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} position={[x, 2.12, 0.575]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.46, 10]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.22} metalness={0.8} />
          </mesh>
        ))}
        {/* Horizontal freezer drawer handle */}
        <mesh position={[0, 1.54, 0.575]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.82, 10]} />
          <meshStandardMaterial color="#e6ebf0" roughness={0.22} metalness={0.8} />
        </mesh>
        {/* Cabinet right above fridge */}
        <mesh position={[0, 2.95, -0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 0.64, 0.92]} />
          <meshStandardMaterial color={cabColor} roughness={0.58} />
        </mesh>
      </group>

      {/* Back wall counter run & lower cabinets (left of range) */}
      <group position={[2.22, 0, -5.98]}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.96, 1.2, 0.92]} />
          <meshStandardMaterial color={cabColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, 1.24, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.08, 0.98]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.9, 0.475]}>
          <boxGeometry args={[0.84, 0.025, 0.02]} />
          <meshStandardMaterial color={cabTrim} roughness={0.6} />
        </mesh>
        <mesh position={[0.3, 0.72, 0.48]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
          <meshStandardMaterial color="#5e6670" roughness={0.3} metalness={0.75} />
        </mesh>
      </group>

      {/* Electric Range (glass cooktop, 4 electric radiant rings, oven, knobs) */}
      <group position={[3.35, 0, -5.98]}>
        {/* Oven body */}
        <mesh position={[0, 0.61, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.26, 1.22, 0.94]} />
          <meshStandardMaterial color="#2a2f38" roughness={0.38} metalness={0.45} />
        </mesh>
        {/* Smooth glass electric cooktop */}
        <mesh position={[0, 1.24, 0]}>
          <boxGeometry args={[1.26, 0.04, 0.92]} />
          <meshPhysicalMaterial
            color="#111318"
            roughness={0.08}
            metalness={0.1}
            clearcoat={0.9}
          />
        </mesh>
        {/* 4 electric radiant burner rings */}
        {[
          [-0.33, -0.18, 0.16],
          [0.33, -0.18, 0.14],
          [-0.33, 0.2, 0.13],
          [0.33, 0.2, 0.17],
        ].map(([bx, bz, r], idx) => (
          <mesh key={idx} position={[bx, 1.264, bz]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r * 0.55, r, 24]} />
            <meshBasicMaterial color={idx === 0 ? '#ff6a3d' : '#4a4f5a'} toneMapped={false} />
          </mesh>
        ))}
        {/* Oven glass door window */}
        <mesh position={[0, 0.64, 0.478]}>
          <boxGeometry args={[0.92, 0.54, 0.02]} />
          <meshPhysicalMaterial color="#14171e" roughness={0.08} clearcoat={0.95} />
        </mesh>
        {/* Stainless oven handle */}
        <mesh position={[0, 0.98, 0.525]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.96, 10]} />
          <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.82} />
        </mesh>
        {/* Back control backsplash panel with dial knobs */}
        <mesh position={[0, 1.44, -0.4]} castShadow>
          <boxGeometry args={[1.26, 0.42, 0.14]} />
          <meshStandardMaterial color={steelColor} roughness={0.3} metalness={0.55} />
        </mesh>
        {[-0.44, -0.22, 0, 0.22, 0.44].map((kx) => (
          <mesh key={kx} position={[kx, 1.44, -0.31]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.05, 12]} />
            <meshStandardMaterial color="#1b1f26" roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Back wall counter run & Double-Basin Sink (X: 4.0 to 8.3) */}
      <group position={[6.15, 0, -5.98]}>
        {/* Long lower base cabinets */}
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.3, 1.2, 0.92]} />
          <meshStandardMaterial color={cabColor} roughness={0.58} />
        </mesh>
        {/* Countertop split around sink recess */}
        <mesh position={[0, 1.24, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[4.34, 0.08, 0.98]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        {/* Cabinet door seams & metallic bar pulls */}
        {[-1.55, -0.78, 0, 0.78, 1.55].map((cx) => (
          <group key={cx} position={[cx, 0.6, 0.47]}>
            <mesh>
              <boxGeometry args={[0.02, 0.98, 0.02]} />
              <meshStandardMaterial color={cabTrim} roughness={0.65} />
            </mesh>
            <mesh position={[0.14, 0.28, 0.025]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.013, 0.013, 0.16, 8]} />
              <meshStandardMaterial color="#5e6670" roughness={0.3} metalness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Double-Basin Stainless Steel Sink (centered locally at x = -0.35 -> world x = 5.8) */}
        <group position={[-0.35, 1.285, 0.02]}>
          {/* Outer stainless rim */}
          <mesh receiveShadow>
            <boxGeometry args={[1.38, 0.03, 0.7]} />
            <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.78} />
          </mesh>
          {/* Left basin recessed bowl */}
          <mesh position={[-0.32, 0.008, 0.02]}>
            <boxGeometry args={[0.56, 0.026, 0.52]} />
            <meshStandardMaterial color="#6e7782" roughness={0.25} metalness={0.7} />
          </mesh>
          {/* Right basin recessed bowl */}
          <mesh position={[0.32, 0.008, 0.02]}>
            <boxGeometry args={[0.56, 0.026, 0.52]} />
            <meshStandardMaterial color="#6e7782" roughness={0.25} metalness={0.7} />
          </mesh>
          {/* Center stainless basin divider bar */}
          <mesh position={[0, 0.015, 0.02]}>
            <boxGeometry args={[0.07, 0.03, 0.56]} />
            <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.8} />
          </mesh>
          {/* Two dark basin drains */}
          {[-0.32, 0.32].map((dx) => (
            <mesh key={dx} position={[dx, 0.022, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.055, 14]} />
              <meshStandardMaterial color="#20252d" roughness={0.5} />
            </mesh>
          ))}
          {/* Arched chrome gooseneck faucet */}
          <mesh position={[0, 0.22, -0.26]} castShadow>
            <cylinderGeometry args={[0.026, 0.032, 0.42, 12]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.18} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0.42, -0.14]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.12, 0.022, 10, 18, Math.PI]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.18} metalness={0.9} />
          </mesh>
        </group>
      </group>

      {/* Ample Upper Wall Cabinets spanning above counter & sink */}
      <group position={[5.15, 2.55, -6.16]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.4, 1.15, 0.62]} />
          <meshStandardMaterial color={cabColor} roughness={0.56} />
        </mesh>
        {/* Cabinet doors & vertical pulls */}
        {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((cx) => (
          <group key={cx} position={[cx, 0, 0.315]}>
            <mesh>
              <boxGeometry args={[0.022, 1.05, 0.02]} />
              <meshStandardMaterial color={cabTrim} roughness={0.62} />
            </mesh>
            <mesh position={[0.16, -0.3, 0.022]}>
              <cylinderGeometry args={[0.013, 0.013, 0.18, 8]} />
              <meshStandardMaterial color="#5e6670" roughness={0.3} metalness={0.75} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Right-wall Return L-Counter & extra upper/lower cabinets */}
      <group position={[7.86, 0, -3.55]}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 1.2, 3.8]} />
          <meshStandardMaterial color={cabColor} roughness={0.58} />
        </mesh>
        <mesh position={[-0.02, 1.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.98, 0.08, 3.84]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        <mesh position={[0.14, 2.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 1.15, 3.4]} />
          <meshStandardMaterial color={cabColor} roughness={0.56} />
        </mesh>
      </group>

      {/* Center Kitchen Island Countertop with base storage & 2 barstools */}
      <group position={[4.15, 0, -3.15]}>
        {/* Island base cabinetry */}
        <mesh position={[0, 0.59, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.35, 1.18, 1.2]} />
          <meshStandardMaterial color="#6e8680" roughness={0.58} />
        </mesh>
        {/* Cabinet seams */}
        {[-0.84, 0, 0.84].map((x) => (
          <mesh key={x} position={[x, 0.6, -0.608]}>
            <boxGeometry args={[0.022, 1.0, 0.02]} />
            <meshStandardMaterial color="#526661" roughness={0.62} />
          </mesh>
        ))}
        {/* Overhanging quartz countertop */}
        <mesh position={[0, 1.23, 0.14]} castShadow receiveShadow>
          <boxGeometry args={[3.65, 0.1, 1.62]} />
          <meshStandardMaterial color={counterColor} roughness={0.3} />
        </mesh>
        {/* Little fruit bowl accent on island */}
        <mesh position={[-0.9, 1.36, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#d8a878" roughness={0.62} />
        </mesh>
        <mesh position={[-0.94, 1.44, 0.02]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#e05c5c" roughness={0.45} />
        </mesh>
        <mesh position={[-0.82, 1.45, -0.05]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color="#8ec957" roughness={0.45} />
        </mesh>

        {/* Two cozy wooden barstools tucked along front overhang (+Z) */}
        {[-0.85, 0.85].map((sx) => (
          <group key={sx} position={[sx, 0, 0.92]}>
            <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.26, 0.24, 0.08, 16]} />
              <meshStandardMaterial color="#b9834e" roughness={0.58} />
            </mesh>
            {[
              [-0.14, -0.14],
              [0.14, -0.14],
              [-0.14, 0.14],
              [0.14, 0.14],
            ].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.4, lz]} castShadow>
                <cylinderGeometry args={[0.026, 0.022, 0.8, 8]} />
                <meshStandardMaterial color="#343942" roughness={0.45} metalness={0.5} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
};
