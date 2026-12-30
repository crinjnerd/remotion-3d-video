import React, { useEffect, useMemo } from 'react';
import { createHardwoodTexture, createPatternedRugTexture, createScreenTexture } from './textures';

/**
 * Stylized PS5 console with white flared side panels, glossy black core,
 * glowing blue LED accent, stand base, and connecting HDMI cable.
 */
const PS5Console: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Circular dark base stand */}
    <mesh position={[0, 0.015, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.15, 0.03, 18]} />
      <meshStandardMaterial color="#1d2026" roughness={0.4} metalness={0.2} />
    </mesh>
    {/* Glossy black curved center spine */}
    <mesh position={[0, 0.25, 0]} castShadow>
      <boxGeometry args={[0.095, 0.44, 0.25]} />
      <meshPhysicalMaterial
        color="#14161c"
        roughness={0.12}
        metalness={0.15}
        clearcoat={0.9}
        clearcoatRoughness={0.08}
      />
    </mesh>
    {/* Left & right crisp white outer fins */}
    {[-0.06, 0.06].map((x) => (
      <mesh
        key={x}
        position={[x, 0.26, 0]}
        rotation={[0, 0, x < 0 ? 0.04 : -0.04]}
        castShadow
      >
        <boxGeometry args={[0.028, 0.47, 0.27]} />
        <meshStandardMaterial color="#f5f7fb" roughness={0.32} metalness={0.04} />
      </mesh>
    ))}
    {/* Subtle PS5 glowing blue LED strip */}
    <mesh position={[0.038, 0.31, 0.128]}>
      <boxGeometry args={[0.01, 0.22, 0.008]} />
      <meshBasicMaterial color="#38bdf8" toneMapped={false} />
    </mesh>
    {/* Black HDMI cord curving cleanly behind the mantle up behind the 75" TV */}
    <mesh position={[0, 0.18, -0.18]} rotation={[0.52, 0, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.28, 8]} />
      <meshStandardMaterial color="#1c1f24" roughness={0.7} />
    </mesh>
    <mesh position={[-0.18, 0.56, -0.32]} rotation={[0, 0, 0.28]}>
      <cylinderGeometry args={[0.011, 0.011, 0.72, 8]} />
      <meshStandardMaterial color="#1c1f24" roughness={0.7} />
    </mesh>
  </group>
);

/**
 * Stylized PS5 DualSense controller resting flat on the mantle shelf.
 */
const PS5Controller: React.FC<{
  position: [number, number, number];
  rotationY?: number;
}> = ({ position, rotationY = 0 }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Main white shell body */}
    <mesh position={[0, 0.038, 0]} scale={[1.15, 0.42, 0.72]} castShadow>
      <sphereGeometry args={[0.14, 16, 12]} />
      <meshStandardMaterial color="#f4f6fa" roughness={0.32} />
    </mesh>
    {/* Black lower center grip section */}
    <mesh position={[0, 0.025, 0.02]} scale={[0.78, 0.36, 0.58]}>
      <sphereGeometry args={[0.13, 14, 10]} />
      <meshStandardMaterial color="#1e222b" roughness={0.45} />
    </mesh>
    {/* Left & right angled white grips */}
    {[-1, 1].map((side) => (
      <mesh
        key={side}
        position={[side * 0.13, 0.028, 0.075]}
        rotation={[0.25, side * -0.42, 0]}
        castShadow
      >
        <capsuleGeometry args={[0.036, 0.1, 8, 12]} />
        <meshStandardMaterial color="#f4f6fa" roughness={0.32} />
      </mesh>
    ))}
    {/* Symmetrical thumbsticks */}
    {[-0.048, 0.048].map((x) => (
      <mesh key={x} position={[x, 0.075, 0.03]}>
        <cylinderGeometry args={[0.022, 0.024, 0.024, 12]} />
        <meshStandardMaterial color="#181b22" roughness={0.55} />
      </mesh>
    ))}
    {/* Subtle glowing touchpad lightbar */}
    <mesh position={[0, 0.074, -0.048]}>
      <boxGeometry args={[0.09, 0.008, 0.012]} />
      <meshBasicMaterial color="#38bdf8" toneMapped={false} />
    </mesh>
  </group>
);

/**
 * Stylized Living Room spanning X: [-8.5, 0.0], Z: [-6.6, 0.0] (56.1 sq units).
 */
export const LivingRoom: React.FC = () => {
  const floorTex = useMemo(() => createHardwoodTexture(undefined, 4, 3), []);
  const rugTex = useMemo(() => createPatternedRugTexture(), []);
  const tvTex = useMemo(() => createScreenTexture('ps5-tv'), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      rugTex.dispose();
      tvTex.dispose();
    };
  }, [floorTex, rugTex, tvTex]);

  return (
    <group>
      {/* Hardwood floor (X: -8.5 to 0, Z: -6.6 to 0) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.25, 0, -3.3]} receiveShadow>
        <planeGeometry args={[8.5, 6.6]} />
        <meshStandardMaterial map={floorTex} roughness={0.72} />
      </mesh>

      {/* Basic patterned rug centered between mantle and black couch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.25, 0.018, -3.65]} receiveShadow>
        <planeGeometry args={[4.6, 3.2]} />
        <meshStandardMaterial map={rugTex} roughness={0.92} />
      </mesh>

      {/* Fireplace + Mantle console on back wall (Z = -6.49) */}
      <group position={[-4.25, 0, -6.12]}>
        {/* Stone hearth base */}
        <mesh position={[0, 0.08, 0.14]} castShadow receiveShadow>
          <boxGeometry args={[3.55, 0.16, 1.05]} />
          <meshStandardMaterial color="#b4aea4" roughness={0.85} />
        </mesh>
        {/* Main surround body */}
        <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.15, 1.12, 0.72]} />
          <meshStandardMaterial color="#dcd5c9" roughness={0.82} />
        </mesh>
        {/* Recessed dark firebox opening */}
        <mesh position={[0, 0.54, 0.34]}>
          <boxGeometry args={[1.65, 0.72, 0.12]} />
          <meshStandardMaterial color="#1a181c" roughness={0.9} />
        </mesh>
        {/* Subtle cozy hearth ember glow */}
        <mesh position={[0, 0.28, 0.36]}>
          <boxGeometry args={[1.15, 0.1, 0.08]} />
          <meshBasicMaterial color="#ff8533" toneMapped={false} />
        </mesh>
        {/* Warm wood mantle shelf */}
        <mesh position={[0, 1.28, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[3.45, 0.12, 0.9]} />
          <meshStandardMaterial color="#9c6639" roughness={0.58} />
        </mesh>

        {/* PS5 standing vertically on right side of mantle */}
        <PS5Console position={[1.15, 1.34, 0.04]} />

        {/* Two PS5 controllers resting cleanly on the mantle shelf */}
        <PS5Controller position={[-0.78, 1.34, 0.14]} rotationY={0.22} />
        <PS5Controller position={[-0.18, 1.34, 0.12]} rotationY={-0.18} />
      </group>

      {/* 75" TV mounted on back wall above the mantle */}
      <group position={[-4.25, 2.38, -6.4]}>
        {/* Thin matte black bezel */}
        <mesh castShadow>
          <boxGeometry args={[2.52, 1.44, 0.08]} />
          <meshStandardMaterial color="#16181f" roughness={0.38} metalness={0.3} />
        </mesh>
        {/* Glowing PS5 TV screen */}
        <mesh position={[0, 0, 0.044]}>
          <planeGeometry args={[2.4, 1.33]} />
          <meshBasicMaterial map={tvTex} toneMapped={false} />
        </mesh>
      </group>

      {/* Plush Black Couch facing the 75" TV (-Z) */}
      <group position={[-4.25, 0, -1.7]}>
        {/* Short dark wood feet */}
        {[
          [-1.38, -0.38],
          [1.38, -0.38],
          [-1.38, 0.38],
          [1.38, 0.38],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.08, z]} castShadow>
            <cylinderGeometry args={[0.055, 0.04, 0.16, 10]} />
            <meshStandardMaterial color="#5c3d24" roughness={0.65} />
          </mesh>
        ))}
        {/* Sofa base frame */}
        <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.15, 0.32, 1.05]} />
          <meshStandardMaterial color="#1e2026" roughness={0.68} />
        </mesh>
        {/* 3 plush seat cushions */}
        {[-0.92, 0, 0.92].map((x) => (
          <mesh key={x} position={[x, 0.54, -0.05]} castShadow receiveShadow>
            <boxGeometry args={[0.88, 0.2, 0.88]} />
            <meshPhysicalMaterial
              color="#252830"
              roughness={0.64}
              clearcoat={0.08}
            />
          </mesh>
        ))}
        {/* Backrest frame (on +Z side so couch faces -Z TV) */}
        <mesh position={[0, 0.78, 0.42]} castShadow receiveShadow>
          <boxGeometry args={[3.15, 0.82, 0.24]} />
          <meshStandardMaterial color="#1c1e24" roughness={0.68} />
        </mesh>
        {/* 3 plush back cushions */}
        {[-0.92, 0, 0.92].map((x) => (
          <mesh
            key={x}
            position={[x, 0.82, 0.27]}
            rotation={[-0.1, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.86, 0.56, 0.2]} />
            <meshStandardMaterial color="#2a2d36" roughness={0.68} />
          </mesh>
        ))}
        {/* Left & right padded armrests */}
        {[-1.52, 1.52].map((x) => (
          <mesh key={x} position={[x, 0.62, 0.02]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 0.56, 1.02]} />
            <meshStandardMaterial color="#22252c" roughness={0.66} />
          </mesh>
        ))}
      </group>

      {/* Rich brown Leather Recliner angled toward the TV */}
      <group position={[-7.05, 0, -3.15]} rotation={[0, -2.15, 0]}>
        {/* Heavy dark swivel/recliner base */}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.28, 1.0]} />
          <meshStandardMaterial color="#2a1b14" roughness={0.7} />
        </mesh>
        {/* Slightly raised leather footrest */}
        <mesh
          position={[0, 0.26, 0.58]}
          rotation={[0.42, 0, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.82, 0.16, 0.42]} />
          <meshPhysicalMaterial
            color="#7a4427"
            roughness={0.38}
            clearcoat={0.28}
            clearcoatRoughness={0.35}
          />
        </mesh>
        {/* Plush seat cushion */}
        <mesh position={[0, 0.44, 0.08]} castShadow receiveShadow>
          <boxGeometry args={[0.86, 0.26, 0.84]} />
          <meshPhysicalMaterial
            color="#844a2a"
            roughness={0.36}
            clearcoat={0.32}
            clearcoatRoughness={0.32}
          />
        </mesh>
        {/* Reclined puffy leather backrest */}
        <mesh
          position={[0, 0.94, -0.36]}
          rotation={[-0.22, 0, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.88, 0.92, 0.34]} />
          <meshPhysicalMaterial
            color="#7b4326"
            roughness={0.36}
            clearcoat={0.32}
            clearcoatRoughness={0.32}
          />
        </mesh>
        {/* Rolled plush leather armrests */}
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.56, 0.02]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 0.5, 0.96]} />
            <meshPhysicalMaterial
              color="#6f3c21"
              roughness={0.38}
              clearcoat={0.28}
              clearcoatRoughness={0.34}
            />
          </mesh>
        ))}
      </group>

      {/* Low warm wooden coffee table accent? Keep floor clean so patterned rug shines! */}
      {/* Potted plant in left-back corner */}
      <group position={[-7.75, 0, -5.8]}>
        <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.52, 14]} />
          <meshStandardMaterial color="#e0d6c7" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.68, 0]} scale={[0.38, 0.44, 0.38]} castShadow>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#4e8c57" roughness={0.72} flatShading />
        </mesh>
      </group>
    </group>
  );
};
