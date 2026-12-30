import React from 'react';

export interface StudioSetProps {
  backgroundColor?: string;
  floorColor?: string;
}

/**
 * Basic 3D lighting rig and stage floor tuned for vertical 9:16 framing.
 */
export const StudioSet: React.FC<StudioSetProps> = ({
  backgroundColor = '#0f172a',
  floorColor = '#1e293b',
}) => {
  return (
    <group>
      <color attach="background" args={[backgroundColor]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 8, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 3, -3]} intensity={0.6} color="#93c5fd" />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={floorColor} roughness={0.85} metalness={0.05} />
      </mesh>
    </group>
  );
};
