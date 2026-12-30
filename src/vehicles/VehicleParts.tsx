import React from 'react';
import { ExtrudeGeometry, Shape } from 'three';

export interface BaseVehicleProps {
  /** World-space position of the vehicle's ground center (y = 0) */
  position?: [number, number, number];
  /** World-space rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1) */
  scale?: number;
  /** Primary body paint color */
  paintColor?: string;
  /** Toggle glowing headlights & DRLs / taillights (default: true) */
  headlightsOn?: boolean;
  /** Wheel rotation angle in radians for driving animations (default: 0) */
  wheelSpin?: number;
}

/**
 * Builds a smooth beveled automotive silhouette geometry from a 2D side profile
 * drawn in (z, y) coordinates where +z is front and +y is up.
 * Result is centered symmetrically along X with total width ≈ width + 2 * bevel.
 */
export function createSmoothProfileGeometry(
  buildShape: (s: Shape) => void,
  width: number,
  bevel = 0.08,
  bevelSegments = 5,
  curveSegments = 16
): ExtrudeGeometry {
  const shape = new Shape();
  buildShape(shape);
  const innerDepth = Math.max(0.02, width - bevel * 2);
  const geo = new ExtrudeGeometry(shape, {
    depth: innerDepth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments,
    curveSegments,
  });
  // Center extrusion depth on local Z, then rotate -90° around Y so local +X -> world +Z (front)
  geo.translate(0, 0, -innerDepth / 2);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export interface VehicleWheelProps {
  position: [number, number, number];
  radius?: number;
  width?: number;
  rimColor?: string;
  caliperColor?: string;
  spin?: number;
  side: -1 | 1;
}

/**
 * Reusable stylized rubber tire + alloy rim wheel assembly.
 * Always center its Y position at `radius` so the bottom of the tire sits flush at y = 0.
 */
export const VehicleWheel: React.FC<VehicleWheelProps> = ({
  position,
  radius = 0.36,
  width = 0.28,
  rimColor = '#c9d0d8',
  caliperColor,
  spin = 0,
  side,
}) => {
  const rimR = radius * 0.62;
  const spokeLen = rimR * 1.72;

  return (
    <group position={position}>
      {/* Optional brake caliper tucked inside wheel rim */}
      {caliperColor && (
        <mesh position={[side * (width * 0.16), radius * 0.12, radius * 0.24]}>
          <boxGeometry args={[0.06, radius * 0.28, radius * 0.22]} />
          <meshStandardMaterial color={caliperColor} roughness={0.35} metalness={0.3} />
        </mesh>
      )}

      {/* Spinning tire + alloy rim */}
      <group rotation={[spin, 0, 0]}>
        {/* Tire tread cylinder */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[radius, radius, width, 28]} />
          <meshStandardMaterial color="#1f2228" roughness={0.86} metalness={0.04} />
        </mesh>

        {/* Subtle sidewall inner recess ring (tucked behind spokes) */}
        <mesh position={[side * (width / 2 - 0.036), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[rimR * 1.02, rimR * 1.02, 0.025, 22]} />
          <meshStandardMaterial color="#14171c" roughness={0.75} />
        </mesh>

        {/* Outer metallic rim barrel */}
        <mesh position={[side * (width / 2 - 0.002), 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[rimR, 0.028, 10, 24]} />
          <meshStandardMaterial color={rimColor} roughness={0.28} metalness={0.82} />
        </mesh>

        {/* 5-spoke alloy pattern clearly visible on wheel face */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[side * (width / 2 + 0.008), 0, 0]}
            rotation={[i * ((Math.PI * 2) / 5), 0, 0]}
          >
            <boxGeometry args={[0.026, spokeLen * 0.54, 0.056]} />
            <meshStandardMaterial color={rimColor} roughness={0.24} metalness={0.86} />
          </mesh>
        ))}

        {/* Center hub cap */}
        <mesh position={[side * (width / 2 + 0.01), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.16, radius * 0.16, 0.036, 14]} />
          <meshStandardMaterial color="#2c323b" roughness={0.35} metalness={0.7} />
        </mesh>
      </group>
    </group>
  );
};
