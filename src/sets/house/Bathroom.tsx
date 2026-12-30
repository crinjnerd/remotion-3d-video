import React, { useEffect, useMemo } from 'react';
import { createWhiteTileTexture } from './textures';

/**
 * Stylized Bathroom spanning X: [-2.0, 2.5], Z: [0.0, 6.5] (29.25 sq units).
 * Features simple crisp white tiling on walls, floor, and walk-in shower,
 * plus a white vanity sink and white porcelain toilet.
 */
export const Bathroom: React.FC = () => {
  const floorTileTex = useMemo(() => createWhiteTileTexture(6, 6, 3, 4), []);
  const wallTileTex = useMemo(() => createWhiteTileTexture(6, 4, 3, 2), []);
  const showerTileTex = useMemo(() => createWhiteTileTexture(5, 5, 2, 2), []);

  useEffect(() => {
    return () => {
      floorTileTex.dispose();
      wallTileTex.dispose();
      showerTileTex.dispose();
    };
  }, [floorTileTex, wallTileTex, showerTileTex]);

  return (
    <group>
      {/* White tiled bathroom floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.25, 0, 3.25]} receiveShadow>
        <planeGeometry args={[4.5, 6.5]} />
        <meshStandardMaterial map={floorTileTex} roughness={0.28} metalness={0.04} />
      </mesh>

      {/* Simple white ceramic tiled interior wall linings */}
      {/* Back wall (Z = +0.12) */}
      <mesh position={[0.25, 1.8, 0.13]} receiveShadow>
        <planeGeometry args={[4.4, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>
      {/* Left wall (X = -1.88) */}
      <mesh position={[-1.87, 1.8, 3.25]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.4, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>
      {/* Right wall (X = +2.38) */}
      <mesh position={[2.37, 1.8, 3.25]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.4, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>

      {/* Walk-in White-Tiled Shower (back-left corner: X -1.85 to +0.25, Z 0.15 to 2.45) */}
      <group position={[-0.8, 0, 1.3]}>
        {/* Raised white-tiled shower floor pan */}
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <boxGeometry args={[2.1, 0.12, 2.3]} />
          <meshStandardMaterial map={showerTileTex} roughness={0.24} metalness={0.04} />
        </mesh>
        {/* White-tiled front curb */}
        <mesh position={[0, 0.14, 1.1]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.16, 0.16]} />
          <meshStandardMaterial map={showerTileTex} roughness={0.24} />
        </mesh>
        {/* White-tiled side curb */}
        <mesh position={[1.0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.16, 2.3]} />
          <meshStandardMaterial map={showerTileTex} roughness={0.24} />
        </mesh>
        {/* Shower floor drain */}
        <mesh position={[0, 0.124, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.09, 14]} />
          <meshStandardMaterial color="#6e7782" roughness={0.35} metalness={0.7} />
        </mesh>
        {/* Clear glass divider wall & sleek chrome frame */}
        <mesh position={[1.0, 1.48, -0.18]}>
          <boxGeometry args={[0.04, 2.55, 1.85]} />
          <meshPhysicalMaterial
            color="#eef7ff"
            transparent
            opacity={0.28}
            roughness={0.06}
            metalness={0.05}
            reflectivity={0.9}
          />
        </mesh>
        {/* Chrome top frame rail */}
        <mesh position={[1.0, 2.76, -0.18]}>
          <boxGeometry args={[0.06, 0.05, 1.9]} />
          <meshStandardMaterial color="#d8dfe6" roughness={0.2} metalness={0.85} />
        </mesh>
        {/* Chrome shower arm & rainfall showerhead */}
        <mesh position={[-0.9, 2.52, -0.15]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.024, 0.024, 0.42, 10]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        <mesh position={[-0.68, 2.42, -0.15]}>
          <cylinderGeometry args={[0.14, 0.18, 0.05, 16]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        {/* Chrome mixer valve handle */}
        <mesh position={[-0.98, 1.42, -0.15]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.06, 14]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.2} metalness={0.9} />
        </mesh>
      </group>

      {/* White Porcelain Vanity Sink + Mirror (along back-right wall) */}
      <group position={[1.38, 0, 0.62]}>
        {/* Clean white vanity cabinet */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.32, 1.12, 0.78]} />
          <meshStandardMaterial color="#f9fafc" roughness={0.35} />
        </mesh>
        {/* Smooth white porcelain countertop */}
        <mesh position={[0, 1.15, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.08, 0.84]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        {/* Recessed sink basin */}
        <mesh position={[0, 1.195, 0.04]} scale={[0.4, 0.05, 0.28]}>
          <cylinderGeometry args={[1, 1, 1, 20]} />
          <meshStandardMaterial color="#dde3ea" roughness={0.18} />
        </mesh>
        {/* Drain */}
        <mesh position={[0, 1.224, 0.04]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.048, 12]} />
          <meshStandardMaterial color="#5c6470" roughness={0.35} metalness={0.7} />
        </mesh>
        {/* Chrome faucet */}
        <mesh position={[0, 1.32, -0.22]} castShadow>
          <cylinderGeometry args={[0.024, 0.028, 0.28, 10]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        <mesh position={[0, 1.44, -0.13]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.09, 0.02, 8, 14, Math.PI]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        {/* Bathroom mirror & subtle white light bar */}
        <mesh position={[0, 2.08, -0.44]}>
          <boxGeometry args={[1.08, 1.18, 0.04]} />
          <meshPhysicalMaterial
            color="#d8e6f0"
            roughness={0.05}
            metalness={0.75}
            reflectivity={1}
          />
        </mesh>
        <mesh position={[0, 2.8, -0.38]}>
          <boxGeometry args={[0.92, 0.1, 0.12]} />
          <meshStandardMaterial
            color="#fffdf8"
            emissive="#fff6e6"
            emissiveIntensity={1.1}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* White Porcelain Toilet (along right tiled wall, facing -X) */}
      <group position={[1.76, 0, 3.0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Pedestal base */}
        <mesh position={[0, 0.24, 0.08]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.28, 0.48, 18]} />
          <meshStandardMaterial color="#fcfdff" roughness={0.18} />
        </mesh>
        {/* Rounded porcelain bowl */}
        <mesh position={[0, 0.5, 0.12]} scale={[0.3, 0.22, 0.4]} castShadow receiveShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.16} />
        </mesh>
        {/* Closed seat / lid */}
        <mesh position={[0, 0.62, 0.12]} scale={[0.31, 0.045, 0.4]}>
          <cylinderGeometry args={[1, 1, 1, 20]} />
          <meshStandardMaterial color="#f5f7fa" roughness={0.22} />
        </mesh>
        {/* Back tank */}
        <mesh position={[0, 0.88, -0.32]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.62, 0.3]} />
          <meshStandardMaterial color="#fcfdff" roughness={0.18} />
        </mesh>
        {/* Tank lid */}
        <mesh position={[0, 1.21, -0.32]} castShadow>
          <boxGeometry args={[0.6, 0.07, 0.34]} />
          <meshStandardMaterial color="#ffffff" roughness={0.18} />
        </mesh>
        {/* Chrome flush lever */}
        <mesh position={[-0.22, 1.04, -0.155]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
          <meshStandardMaterial color="#d8dfe6" roughness={0.18} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
};
