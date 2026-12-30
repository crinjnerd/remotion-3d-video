import React, { useEffect, useMemo } from 'react';
import { createHardwoodTexture, createScreenTexture } from './textures';

/**
 * Stylized Master Bedroom spanning X: [-8.5, -2.0], Z: [0.0, 6.5] (42.25 sq units ≈ 75% of Living Room).
 * Includes white queen bed with purple bedding, nightstand, 55" wall-mounted TV,
 * and dual monitor gaming setup to the side.
 */
export const MasterBedroom: React.FC = () => {
  const floorTex = useMemo(
    () => createHardwoodTexture(['#d2b08c', '#c7a47e', '#dab996', '#cda983'], 3, 3),
    []
  );
  const tvTex = useMemo(() => createScreenTexture('bedroom-tv'), []);
  const gameMainTex = useMemo(() => createScreenTexture('game-main'), []);
  const gameSideTex = useMemo(() => createScreenTexture('game-side'), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      tvTex.dispose();
      gameMainTex.dispose();
      gameSideTex.dispose();
    };
  }, [floorTex, tvTex, gameMainTex, gameSideTex]);

  return (
    <group>
      {/* Warm light oak floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5.25, 0, 3.25]} receiveShadow>
        <planeGeometry args={[6.5, 6.5]} />
        <meshStandardMaterial map={floorTex} roughness={0.74} />
      </mesh>

      {/* Soft lavender area rug under foot of bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6.05, 0.015, 3.6]} receiveShadow>
        <planeGeometry args={[3.4, 3.6]} />
        <meshStandardMaterial color="#e4dcf0" roughness={0.94} />
      </mesh>

      {/* White Queen-Size Bed with Purple Covers, Pillows & Folded Blanket */}
      {/* Headboard against left exterior wall (X = -8.38), bed faces +X toward 55" TV */}
      <group position={[-6.88, 0, 3.55]}>
        {/* White queen bed frame rails */}
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.82, 0.34, 2.28]} />
          <meshStandardMaterial color="#f7f7f9" roughness={0.45} />
        </mesh>
        {/* Crisp white headboard (at -X wall) */}
        <mesh position={[-1.38, 0.88, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.48, 2.34]} />
          <meshStandardMaterial color="#ffffff" roughness={0.42} />
        </mesh>
        {/* Subtle headboard panel inset */}
        <mesh position={[-1.3, 0.96, 0]}>
          <boxGeometry args={[0.04, 0.92, 1.98]} />
          <meshStandardMaterial color="#e9e9f0" roughness={0.5} />
        </mesh>
        {/* Low white footboard (at +X foot of bed) */}
        <mesh position={[1.38, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 0.62, 2.34]} />
          <meshStandardMaterial color="#ffffff" roughness={0.42} />
        </mesh>
        {/* Short corner legs */}
        {[
          [-1.32, -1.06],
          [1.32, -1.06],
          [-1.32, 1.06],
          [1.32, 1.06],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.08, lz]} castShadow>
            <boxGeometry args={[0.14, 0.16, 0.14]} />
            <meshStandardMaterial color="#efeff4" roughness={0.48} />
          </mesh>
        ))}

        {/* Mattress & white fitted sheet edge */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.62, 0.34, 2.12]} />
          <meshStandardMaterial color="#f8f7fc" roughness={0.85} />
        </mesh>

        {/* Rich purple comforter / duvet cover */}
        <mesh position={[0.24, 0.68, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.18, 0.24, 2.2]} />
          <meshStandardMaterial color="#7348b0" roughness={0.86} />
        </mesh>
        {/* Soft draped blanket overhang along front & back edges */}
        {[-1.12, 1.12].map((z) => (
          <mesh key={z} position={[0.24, 0.52, z]} castShadow receiveShadow>
            <boxGeometry args={[2.16, 0.32, 0.1]} />
            <meshStandardMaterial color="#683fa3" roughness={0.88} />
          </mesh>
        ))}
        {/* Folded lighter lavender throw blanket across foot of bed */}
        <mesh position={[0.88, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.14, 2.24]} />
          <meshStandardMaterial color="#a888e0" roughness={0.9} />
        </mesh>

        {/* Two plush purple queen pillows */}
        {[-0.56, 0.56].map((z) => (
          <mesh
            key={z}
            position={[-0.96, 0.86, z]}
            rotation={[0, 0, -0.22]}
            scale={[0.38, 0.2, 0.48]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 20, 16]} />
            <meshStandardMaterial color="#8f68cf" roughness={0.88} />
          </mesh>
        ))}
        {/* Accent soft lilac throw pillow in center */}
        <mesh
          position={[-0.72, 0.9, 0]}
          rotation={[0, 0, -0.35]}
          scale={[0.22, 0.2, 0.36]}
          castShadow
        >
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial color="#d2c1f7" roughness={0.88} />
        </mesh>
      </group>

      {/* White Nightstand beside the bed with warm glowing lamp */}
      <group position={[-7.82, 0, 1.68]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.76, 0.76, 0.74]} />
          <meshStandardMaterial color="#f6f6fa" roughness={0.44} />
        </mesh>
        {/* Drawer seam & brass knob */}
        <mesh position={[0.385, 0.48, 0]}>
          <boxGeometry args={[0.02, 0.26, 0.62]} />
          <meshStandardMaterial color="#e4e4ee" roughness={0.5} />
        </mesh>
        <mesh position={[0.415, 0.48, 0]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color="#d4b06a" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Cozy bedside lamp */}
        <mesh position={[0, 0.84, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.13, 0.16, 14]} />
          <meshStandardMaterial color="#d8c5a8" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.06, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.24, 0.28, 16]} />
          <meshStandardMaterial
            color="#fff6e0"
            emissive="#ffdca2"
            emissiveIntensity={0.8}
            roughness={0.8}
          />
        </mesh>
        <pointLight
          position={[0.15, 1.12, 0.1]}
          color="#ffdca0"
          intensity={0.95}
          distance={4.2}
          decay={2}
        />
      </group>

      {/* 55" TV mounted on the right interior wall facing the queen bed */}
      <group position={[-2.14, 1.98, 3.55]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.86, 1.08, 0.075]} />
          <meshStandardMaterial color="#16181f" roughness={0.38} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.042]}>
          <planeGeometry args={[1.76, 0.99]} />
          <meshBasicMaterial map={tvTex} toneMapped={false} />
        </mesh>
      </group>

      {/* Dual Monitor Gaming Setup along the back interior wall (to the side of bed/TV) */}
      <group position={[-4.55, 0, 0.82]}>
        {/* Matte dark gaming desk */}
        <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.08, 1.0]} />
          <meshStandardMaterial color="#232630" roughness={0.48} />
        </mesh>
        {/* Subtle purple RGB desk edge strip */}
        <mesh position={[0, 0.96, 0.505]}>
          <boxGeometry args={[2.3, 0.02, 0.015]} />
          <meshBasicMaterial color="#a855f7" toneMapped={false} />
        </mesh>
        {/* Steel desk legs */}
        {[
          [-1.04, -0.38],
          [1.04, -0.38],
          [-1.04, 0.38],
          [1.04, 0.38],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.46, lz]} castShadow>
            <boxGeometry args={[0.08, 0.92, 0.08]} />
            <meshStandardMaterial color="#181b22" roughness={0.45} metalness={0.5} />
          </mesh>
        ))}

        {/* Main Center-Left Gaming Monitor */}
        <group position={[-0.44, 1.48, -0.18]} rotation={[0, 0.08, 0]}>
          <mesh position={[0, -0.34, -0.05]}>
            <boxGeometry args={[0.1, 0.32, 0.06]} />
            <meshStandardMaterial color="#1a1d24" roughness={0.4} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.04, 0.62, 0.05]} />
            <meshStandardMaterial color="#15171e" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[0.97, 0.56]} />
            <meshBasicMaterial map={gameMainTex} toneMapped={false} />
          </mesh>
        </group>

        {/* Secondary Right Angled Monitor */}
        <group position={[0.48, 1.48, -0.08]} rotation={[0, -0.32, 0]}>
          <mesh position={[0, -0.34, -0.05]}>
            <boxGeometry args={[0.1, 0.32, 0.06]} />
            <meshStandardMaterial color="#1a1d24" roughness={0.4} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[0.88, 0.58, 0.05]} />
            <meshStandardMaterial color="#15171e" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[0.82, 0.52]} />
            <meshBasicMaterial map={gameSideTex} toneMapped={false} />
          </mesh>
        </group>

        {/* Desk mat, RGB keyboard & gaming mouse */}
        <mesh position={[-0.08, 1.006, 0.22]}>
          <boxGeometry args={[1.1, 0.012, 0.42]} />
          <meshStandardMaterial color="#1b1826" roughness={0.85} />
        </mesh>
        <mesh position={[-0.18, 1.028, 0.2]}>
          <boxGeometry args={[0.56, 0.032, 0.19]} />
          <meshStandardMaterial color="#2b2d3b" roughness={0.45} />
        </mesh>
        <mesh position={[-0.18, 1.046, 0.2]}>
          <boxGeometry args={[0.5, 0.008, 0.14]} />
          <meshBasicMaterial color="#9333ea" toneMapped={false} />
        </mesh>
        <mesh position={[0.3, 1.024, 0.22]} scale={[0.055, 0.028, 0.09]}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color="#252734" roughness={0.35} />
        </mesh>

        {/* Sleek RGB PC Tower resting on right corner of desk */}
        <group position={[0.98, 1.38, -0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.72, 0.62]} />
            <meshStandardMaterial color="#181b24" roughness={0.38} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.14, 0.314]}>
            <ringGeometry args={[0.055, 0.09, 18]} />
            <meshBasicMaterial color="#a855f7" toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.12, 0.314]}>
            <ringGeometry args={[0.055, 0.09, 18]} />
            <meshBasicMaterial color="#38bdf8" toneMapped={false} />
          </mesh>
        </group>

        {/* Gaming Chair pulled out neatly in front of desk */}
        <group position={[-0.08, 0, 0.96]} rotation={[0, Math.PI + 0.18, 0]}>
          {/* Star base & wheels */}
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.28, 10]} />
            <meshStandardMaterial color="#1c1f26" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.05, 5]} />
            <meshStandardMaterial color="#1c1f26" roughness={0.45} metalness={0.5} />
          </mesh>
          {/* Seat */}
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.64, 0.12, 0.6]} />
            <meshStandardMaterial color="#252333" roughness={0.62} />
          </mesh>
          {/* High-back gaming backrest with purple accent */}
          <mesh position={[0, 0.98, -0.26]} rotation={[-0.1, 0, 0]} castShadow>
            <boxGeometry args={[0.58, 0.96, 0.14]} />
            <meshStandardMaterial color="#252333" roughness={0.62} />
          </mesh>
          <mesh position={[0, 1.0, -0.185]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.24, 0.72, 0.02]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.65} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
