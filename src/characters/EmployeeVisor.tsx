import React from 'react';

export interface EmployeeVisorProps {
  /** Local position relative to the character's feet origin */
  position?: [number, number, number];
  /** Local head radius (0.82 for Chibi/Girl, 0.72 for Teacher) */
  headRadius?: number;
  /** Visor fabric color (default: '#d62027' classic fast-food red) */
  color?: string;
  /** Optional thin gold trim accent along brim edge */
  trimColor?: string;
}

/**
 * Reusable stylized fast-food red sun visor that sits cleanly above the eyes
 * and wraps snugly around the forehead of ChibiCharacter, GirlCharacter, or TeacherCharacter.
 */
export const EmployeeVisor: React.FC<EmployeeVisorProps> = ({
  position = [0, 2.48, 0.08],
  headRadius = 0.82,
  color = '#d62027',
  trimColor = '#f5be2c',
}) => {
  const bandR = headRadius + 0.055;

  return (
    <group position={position} rotation={[-0.14, 0, 0]}>
      {/* Red wraparound forehead band */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[bandR, 0.095, 12, 32]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      {/* Curved forward-projecting red sun visor brim joined flush to headband */}
      <mesh
        position={[0, -0.055, bandR * 0.62]}
        rotation={[0.2, 0, 0]}
        scale={[bandR * 0.94, 0.06, 0.68]}
        castShadow
      >
        <cylinderGeometry args={[0.92, 1.0, 1.0, 26, 1, false, -Math.PI * 0.48, Math.PI * 0.96]} />
        <meshStandardMaterial color={color} roughness={0.52} />
      </mesh>
      {/* Subtle golden logo strip across front of visor */}
      <mesh position={[0, 0.015, bandR + 0.088]}>
        <boxGeometry args={[0.22, 0.075, 0.032]} />
        <meshStandardMaterial color={trimColor} roughness={0.38} />
      </mesh>
    </group>
  );
};
