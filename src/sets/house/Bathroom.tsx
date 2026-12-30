import React, { useEffect, useMemo } from 'react';
import { createWhiteTileTexture } from './textures';

/**
 * Stylized Bathroom spanning X: [-1.5, 3.5], Z: [1.4, 8.4] (35.0 sq units).
 * Simple crisp white ceramic tiling on walls and floor, white-tiled shower/tub combo
 * with a pleated blue shower curtain, plus a white porcelain sink and toilet.
 */
export const Bathroom: React.FC = () => {
  const floorTileTex = useMemo(() => createWhiteTileTexture(6, 6, 3, 4), []);
  const wallTileTex = useMemo(() => createWhiteTileTexture(6, 4, 3, 2), []);

  useEffect(() => {
    return () => {
      floorTileTex.dispose();
      wallTileTex.dispose();
    };
  }, [floorTileTex, wallTileTex]);

  // Pleat offsets for the gathered blue shower curtain along Z
  const curtainPleats = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <group>
      {/* White tiled bathroom floor (X: -1.5 to 3.5, Z: 1.4 to 8.4) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.0, 0, 4.9]} receiveShadow>
        <planeGeometry args={[5.0, 7.0]} />
        <meshStandardMaterial map={floorTileTex} roughness={0.28} metalness={0.04} />
      </mesh>

      {/* Simple white ceramic tiled wall linings */}
      {/* Left interior wall (X = -1.38) */}
      <mesh position={[-1.37, 1.8, 4.9]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.9, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>
      {/* Right interior wall (X = +3.38) */}
      <mesh position={[3.37, 1.8, 4.9]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.9, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>
      {/* Back wall segments flanking the hallway doorway (doorway X: 0.9 to 2.2) */}
      <mesh position={[-0.25, 1.8, 1.53]} receiveShadow>
        <planeGeometry args={[2.3, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>
      <mesh position={[2.82, 1.8, 1.53]} receiveShadow>
        <planeGeometry args={[1.15, 3.55]} />
        <meshStandardMaterial map={wallTileTex} roughness={0.22} metalness={0.04} />
      </mesh>

      {/* White-Tiled Shower / Tub Combo with Blue Shower Curtain (left side: X -1.38 to +0.52, Z 1.6 to 5.0) */}
      <group position={[-0.43, 0, 3.3]}>
        {/* Hollow white bathtub: solid base slab + 4 rim walls (inner recess: 1.46 x 2.94, depth 0.56) */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 0.28, 3.4]} />
          <meshStandardMaterial color="#f9fbfe" roughness={0.18} metalness={0.03} />
        </mesh>
        {/* Left & right rim walls */}
        <mesh position={[-0.84, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 0.56, 3.4]} />
          <meshStandardMaterial color="#f9fbfe" roughness={0.18} metalness={0.03} />
        </mesh>
        <mesh position={[0.84, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 0.56, 3.4]} />
          <meshStandardMaterial color="#f9fbfe" roughness={0.18} metalness={0.03} />
        </mesh>
        {/* Back (plumbing) & front end walls */}
        <mesh position={[0, 0.56, -1.585]} castShadow receiveShadow>
          <boxGeometry args={[1.46, 0.56, 0.23]} />
          <meshStandardMaterial color="#f9fbfe" roughness={0.18} metalness={0.03} />
        </mesh>
        <mesh position={[0, 0.56, 1.585]} castShadow receiveShadow>
          <boxGeometry args={[1.46, 0.56, 0.23]} />
          <meshStandardMaterial color="#f9fbfe" roughness={0.18} metalness={0.03} />
        </mesh>
        {/* Glossy recessed tub floor inside basin */}
        <mesh position={[0, 0.285, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.46, 2.94]} />
          <meshPhysicalMaterial
            color="#e2ecf5"
            roughness={0.12}
            clearcoat={0.85}
          />
        </mesh>
        {/* Tub floor drain */}
        <mesh position={[0, 0.292, -1.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.075, 16]} />
          <meshStandardMaterial color="#5d6772" roughness={0.32} metalness={0.8} />
        </mesh>
        {/* Chrome drain ring rim */}
        <mesh position={[0, 0.294, -1.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.068, 0.092, 18]} />
          <meshStandardMaterial color="#d4dce4" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Chrome tub spout & overflow plate on back wall */}
        <mesh position={[0, 1.02, -1.52]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.036, 0.28, 12]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        {/* Chrome shower mixer valve handle */}
        <mesh position={[0, 1.48, -1.62]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.068, 0.068, 0.06, 14]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Chrome shower arm & rainfall showerhead */}
        <mesh position={[0, 2.58, -1.48]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.42, 10]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        <mesh position={[0, 2.48, -1.26]}>
          <cylinderGeometry args={[0.14, 0.18, 0.055, 16]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>

        {/* Chrome shower curtain rod */}
        <mesh position={[0.92, 2.74, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 3.4, 12]} />
          <meshStandardMaterial color="#dfe5ec" roughness={0.18} metalness={0.9} />
        </mesh>

        {/* Pleated Blue Shower Curtain pulled ~58% across (so both curtain & tub clearly show!) */}
        <group position={[0.92, 0, 0.65]}>
          {curtainPleats.map((idx) => {
            const z = -0.95 + idx * 0.24;
            const waveX = (idx % 2 === 0 ? 1 : -1) * 0.045;
            return (
              <group key={idx} position={[waveX, 0, z]}>
                {/* Soft pleated fabric fold */}
                <mesh position={[0, 1.56, 0]} scale={[0.072, 1, 0.145]} castShadow receiveShadow>
                  <cylinderGeometry args={[1, 1.06, 2.34, 12]} />
                  <meshStandardMaterial
                    color={idx % 2 === 0 ? '#3b82d6' : '#2f72c4'}
                    roughness={0.82}
                  />
                </mesh>
                {/* Chrome curtain ring on rod */}
                <mesh position={[-waveX, 2.74, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <torusGeometry args={[0.044, 0.01, 8, 12]} />
                  <meshStandardMaterial color="#d8dfe6" roughness={0.2} metalness={0.88} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>

      {/* White Porcelain Vanity Sink + Mirror (along right tiled wall) */}
      <group position={[2.86, 0, 3.15]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 1.12, 0.78]} />
          <meshStandardMaterial color="#f9fafc" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.15, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.44, 0.08, 0.84]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.195, 0.04]} scale={[0.42, 0.05, 0.28]}>
          <cylinderGeometry args={[1, 1, 1, 20]} />
          <meshStandardMaterial color="#dde3ea" roughness={0.18} />
        </mesh>
        <mesh position={[0, 1.224, 0.04]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.048, 12]} />
          <meshStandardMaterial color="#5c6470" roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.32, -0.22]} castShadow>
          <cylinderGeometry args={[0.024, 0.028, 0.28, 10]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        <mesh position={[0, 1.44, -0.13]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.09, 0.02, 8, 14, Math.PI]} />
          <meshStandardMaterial color="#e0e6ec" roughness={0.18} metalness={0.9} />
        </mesh>
        {/* Mirror & soft white vanity light bar */}
        <mesh position={[0, 2.08, -0.44]}>
          <boxGeometry args={[1.1, 1.18, 0.04]} />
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
      <group position={[2.76, 0, 5.45]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0.24, 0.08]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.28, 0.48, 18]} />
          <meshStandardMaterial color="#fcfdff" roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.5, 0.12]} scale={[0.3, 0.22, 0.4]} castShadow receiveShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.16} />
        </mesh>
        <mesh position={[0, 0.62, 0.12]} scale={[0.31, 0.045, 0.4]}>
          <cylinderGeometry args={[1, 1, 1, 20]} />
          <meshStandardMaterial color="#f5f7fa" roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.88, -0.32]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.62, 0.3]} />
          <meshStandardMaterial color="#fcfdff" roughness={0.18} />
        </mesh>
        <mesh position={[0, 1.21, -0.32]} castShadow>
          <boxGeometry args={[0.6, 0.07, 0.34]} />
          <meshStandardMaterial color="#ffffff" roughness={0.18} />
        </mesh>
        <mesh position={[-0.22, 1.04, -0.155]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
          <meshStandardMaterial color="#d8dfe6" roughness={0.18} metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
};
