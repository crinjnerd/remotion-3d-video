import React, { useEffect, useMemo } from 'react';
import { createHardwoodTexture, createSecondBedroomRugTexture } from './textures';

export interface SecondBedroomProps {
  /** Whether the desk laptop screen is powered on (default: true) */
  laptopOn?: boolean;
}

/**
 * Cozy Second Bedroom spanning X: [3.5, 9.5], Z: [1.4, 8.4] (42.0 sq units).
 * Includes multicolor concentric patterned round rug.
 */
export const SecondBedroom: React.FC<SecondBedroomProps> = ({ laptopOn = true }) => {
  const floorTex = useMemo(
    () => createHardwoodTexture(['#d0ad88', '#c5a17b', '#d8b792', '#cba882'], 3, 3),
    []
  );
  const rugTex = useMemo(() => createSecondBedroomRugTexture(), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      rugTex.dispose();
    };
  }, [floorTex, rugTex]);

  return (
    <group>
      {/* Warm oak floor (X: 3.5 to 9.5, Z: 1.4 to 8.4) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6.5, 0, 4.9]} receiveShadow>
        <planeGeometry args={[6.0, 7.0]} />
        <meshStandardMaterial map={floorTex} roughness={0.74} />
      </mesh>

      {/* Multicolor concentric-ring round rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.65, 0.016, 5.2]} receiveShadow>
        <circleGeometry args={[1.85, 36]} />
        <meshStandardMaterial map={rugTex} roughness={0.93} />
      </mesh>

      {/* Full/Twin Bed against right wall (X = 9.38) */}
      <group position={[7.92, 0, 5.25]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.55, 0.34, 1.82]} />
          <meshStandardMaterial color="#d2a87e" roughness={0.62} />
        </mesh>
        <mesh position={[1.25, 0.84, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.38, 1.88]} />
          <meshStandardMaterial color="#c6986c" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.42, 0.3, 1.7]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.86} />
        </mesh>
        <mesh position={[-0.24, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.22, 1.78]} />
          <meshStandardMaterial color="#4ca69e" roughness={0.86} />
        </mesh>
        <mesh position={[-0.86, 0.74, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.12, 1.82]} />
          <meshStandardMaterial color="#eb7d6a" roughness={0.9} />
        </mesh>
        {[-0.42, 0.42].map((z) => (
          <mesh
            key={z}
            position={[0.88, 0.82, z]}
            rotation={[0, 0, 0.22]}
            scale={[0.34, 0.18, 0.4]}
            castShadow
          >
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color="#f5efe6" roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* Nightstand & lamp beside bed */}
      <group position={[8.76, 0, 3.55]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.72, 0.7]} />
          <meshStandardMaterial color="#c6986c" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.82, 0]}>
          <cylinderGeometry args={[0.07, 0.11, 0.18, 12]} />
          <meshStandardMaterial color="#e6dfd3" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.02, 0]}>
          <cylinderGeometry args={[0.13, 0.22, 0.26, 14]} />
          <meshStandardMaterial
            color="#fff6e0"
            emissive="#ffdba0"
            emissiveIntensity={0.65}
            roughness={0.8}
          />
        </mesh>
      </group>

      {/* Compact Study Desk & Chair along hallway wall */}
      <group position={[6.35, 0, 2.26]}>
        <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.08, 0.86]} />
          <meshStandardMaterial color="#d2a87e" roughness={0.6} />
        </mesh>
        {[
          [-0.72, -0.34],
          [0.72, -0.34],
          [-0.72, 0.34],
          [0.72, 0.34],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.46, lz]} castShadow>
            <cylinderGeometry args={[0.032, 0.028, 0.92, 8]} />
            <meshStandardMaterial color="#3a3f4a" roughness={0.5} metalness={0.45} />
          </mesh>
        ))}
        {/* Open dynamic laptop */}
        <mesh position={[0, 1.0, 0.06]}>
          <boxGeometry args={[0.52, 0.028, 0.36]} />
          <meshStandardMaterial color="#aeb6c0" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 1.18, -0.14]} rotation={[-0.22, 0, 0]}>
          <boxGeometry args={[0.52, 0.34, 0.022]} />
          <meshStandardMaterial color="#20252d" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.18, -0.126]} rotation={[-0.22, 0, 0]}>
          <planeGeometry args={[0.46, 0.28]} />
          {laptopOn ? (
            <meshBasicMaterial color="#60a5fa" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#0e1118" roughness={0.2} />
          )}
        </mesh>
        <group position={[0, 0, 0.72]}>
          <mesh position={[0, 0.52, 0]} castShadow>
            <boxGeometry args={[0.56, 0.07, 0.52]} />
            <meshStandardMaterial color="#4ca69e" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.86, 0.22]} castShadow>
            <boxGeometry args={[0.56, 0.36, 0.07]} />
            <meshStandardMaterial color="#4ca69e" roughness={0.68} />
          </mesh>
          {[
            [-0.22, -0.2],
            [0.22, -0.2],
            [-0.22, 0.2],
            [0.22, 0.2],
          ].map(([cx, cz], i) => (
            <mesh key={i} position={[cx, 0.26, cz]} castShadow>
              <cylinderGeometry args={[0.024, 0.022, 0.52, 8]} />
              <meshStandardMaterial color="#3a3f4a" roughness={0.5} metalness={0.45} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};
