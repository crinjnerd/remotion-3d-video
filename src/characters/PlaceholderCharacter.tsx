import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface PlaceholderCharacterProps {
  position?: [number, number, number];
  color?: string;
}

/**
 * Starter 3D character driven strictly by Remotion frame state
 * (avoiding useFrame so video renders stay deterministic).
 */
export const PlaceholderCharacter: React.FC<PlaceholderCharacterProps> = ({
  position = [0, 0, 0],
  color = '#4f8ef7',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const floatY = Math.sin((frame / fps) * Math.PI * 1.5) * 0.12;
  const rotationY = interpolate(frame, [0, fps * 5], [0, Math.PI * 2]);

  return (
    <group
      position={[position[0], position[1] + floatY, position[2]]}
      rotation={[0, rotationY, 0]}
      scale={entrance}
    >
      {/* Torso */}
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.45, 0.9, 12, 24]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshStandardMaterial color="#f5d0b5" roughness={0.5} />
      </mesh>
    </group>
  );
};
