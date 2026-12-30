import React from 'react';

export interface OverheadStripLightsProps {
  ceilingY?: number;
  fixtureY?: number;
  lightColor?: string;
}

const FIXTURE_POSITIONS: [number, number][] = [
  [-2.1, -4.6],
  [2.1, -4.6],
  [-2.1, -1.2],
  [2.1, -1.2],
  [-2.1, 2.2],
  [2.1, 2.2],
];

/**
 * Suspended rectangular classroom ceiling strip lights with thin hanger rods
 * and warm-white glowing diffuser panels.
 */
export const OverheadStripLights: React.FC<OverheadStripLightsProps> = ({
  ceilingY = 6.2,
  fixtureY = 5.42,
  lightColor = '#fff1d0',
}) => {
  const rodLength = Math.max(0.2, ceilingY - fixtureY);
  const rodCenterY = fixtureY + rodLength / 2;

  return (
    <group>
      {FIXTURE_POSITIONS.map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          {/* Twin hanger rods */}
          {[-0.85, 0.85].map((rx) => (
            <mesh key={rx} position={[rx, rodCenterY, 0]}>
              <cylinderGeometry args={[0.015, 0.015, rodLength, 6]} />
              <meshStandardMaterial color="#8d96a6" roughness={0.4} metalness={0.65} />
            </mesh>
          ))}

          {/* Sleek white/aluminum light fixture housing */}
          <mesh position={[0, fixtureY + 0.04, 0]} castShadow>
            <boxGeometry args={[2.15, 0.1, 0.42]} />
            <meshStandardMaterial color="#ece7dd" roughness={0.45} metalness={0.18} />
          </mesh>

          {/* Glowing warm strip diffuser */}
          <mesh position={[0, fixtureY - 0.016, 0]}>
            <boxGeometry args={[2.0, 0.032, 0.31]} />
            <meshStandardMaterial
              color="#fffaf0"
              emissive={lightColor}
              emissiveIntensity={1.65}
              roughness={0.2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};
