import React from 'react';
import { VehicleWheel, type BaseVehicleProps } from './VehicleParts';

export interface SedanCarProps extends BaseVehicleProps {
  /** Paint color (default: '#7a8796' metallic slate silver) */
  paintColor?: string;
}

const DARK_GLASS = '#182430';
const TIRE_R = 0.34;

/**
 * Stylized compact fastback sedan inspired by a modern Hyundai Elantra.
 * Features wide cascading dark parametric grille, sharp swept headlights,
 * sleek sloped fastback roofline, sculpted side character creases, and
 * connected full-width rear LED light bar. Faces +Z.
 */
export const SedanCar: React.FC<SedanCarProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  paintColor = '#7a8796',
  headlightsOn = true,
  wheelSpin = 0,
}) => {
  const paintMat = {
    color: paintColor,
    roughness: 0.24,
    metalness: 0.42,
    clearcoat: 0.95,
    clearcoatRoughness: 0.12,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four sleek sedan wheels grounded flush at y = 0 */}
      <VehicleWheel
        position={[-0.86, TIRE_R, 1.38]}
        radius={TIRE_R}
        width={0.24}
        rimColor="#aeb6c0"
        side={-1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[0.86, TIRE_R, 1.38]}
        radius={TIRE_R}
        width={0.24}
        rimColor="#aeb6c0"
        side={1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[-0.86, TIRE_R, -1.36]}
        radius={TIRE_R}
        width={0.24}
        rimColor="#aeb6c0"
        side={-1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[0.86, TIRE_R, -1.36]}
        radius={TIRE_R}
        width={0.24}
        rimColor="#aeb6c0"
        side={1}
        spin={wheelSpin}
      />

      {/* Low rocker chassis floor */}
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.66, 0.18, 4.18]} />
        <meshStandardMaterial color="#181b20" roughness={0.85} />
      </mesh>

      {/* Main lower sleek sedan body */}
      <mesh position={[0, 0.59, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.54, 4.38]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Sloping aerodynamic hood toward nose */}
      <mesh position={[0, 0.82, 1.54]} rotation={[0.14, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.76, 0.14, 1.24]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Sleek fastback cabin greenhouse */}
      <mesh position={[0, 1.09, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.54, 0.44, 1.98]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {/* Gently sloped front windshield */}
      <mesh position={[0, 1.04, 1.02]} rotation={[-0.64, 0, 0]}>
        <planeGeometry args={[1.42, 0.62]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} metalness={0.28} clearcoat={1.0} />
      </mesh>
      {/* Dramatic fastback sloped rear glass */}
      <mesh position={[0, 1.03, -1.16]} rotation={[0.78, Math.PI, 0]}>
        <planeGeometry args={[1.38, 0.66]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} metalness={0.28} clearcoat={1.0} />
      </mesh>
      {/* Rear decklid / crisp subtle ducktail spoiler lip */}
      <mesh position={[0, 0.87, -1.9]} rotation={[-0.08, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.72, 0.12, 0.6]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      <mesh position={[0, 0.94, -2.14]} castShadow>
        <boxGeometry args={[1.58, 0.05, 0.14]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Side windows, mirror caps, handles & signature angular Elantra door crease */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.775, 1.07, 0.02]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[1.66, 0.34]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} clearcoat={1.0} />
          </mesh>
          {/* Thin B-pillar divider */}
          <mesh position={[side * 0.778, 1.07, -0.02]}>
            <boxGeometry args={[0.02, 0.36, 0.08]} />
            <meshStandardMaterial color="#1a1e24" roughness={0.6} />
          </mesh>
          {/* Angular side character accent bevel */}
          <mesh position={[side * 0.918, 0.62, -0.05]} rotation={[0, 0, side * 0.06]}>
            <boxGeometry args={[0.03, 0.06, 2.55]} />
            <meshStandardMaterial color="#586474" roughness={0.35} metalness={0.35} />
          </mesh>
          {/* Sleek body-colored side mirrors */}
          <mesh position={[side * 0.98, 0.95, 0.76]} castShadow>
            <boxGeometry args={[0.22, 0.1, 0.12]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          {/* Body-colored door handles */}
          {[0.24, -0.46].map((dz) => (
            <mesh key={dz} position={[side * 0.92, 0.72, dz]}>
              <boxGeometry args={[0.03, 0.04, 0.18]} />
              <meshPhysicalMaterial {...paintMat} />
            </mesh>
          ))}
        </group>
      ))}

      {/* --- SIGNATURE ELANTRA WIDE CASCADING FRONT GRILLE (+Z) --- */}
      <mesh position={[0, 0.48, 2.2]}>
        <boxGeometry args={[1.28, 0.32, 0.08]} />
        <meshStandardMaterial color="#171a20" roughness={0.5} metalness={0.35} />
      </mesh>
      {/* Subtle lower front splitter lip */}
      <mesh position={[0, 0.28, 2.22]}>
        <boxGeometry args={[1.72, 0.07, 0.16]} />
        <meshStandardMaterial color="#181c22" roughness={0.65} />
      </mesh>
      {/* Sharp swept-back angular LED headlights */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * 0.68, 0.66, 2.19]}
          rotation={[0, side * -0.22, side * 0.14]}
        >
          <boxGeometry args={[0.42, 0.11, 0.08]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#fff9eb" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#96a2b0" roughness={0.28} />
          )}
        </mesh>
      ))}

      {/* --- CONNECTED FULL-WIDTH REAR LED LIGHT BAR (-Z) --- */}
      <mesh position={[0, 0.72, -2.18]}>
        <boxGeometry args={[1.7, 0.075, 0.05]} />
        {headlightsOn ? (
          <meshBasicMaterial color="#ef4444" toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#7a1e1e" roughness={0.3} />
        )}
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.76, 0.72, -2.19]}>
          <boxGeometry args={[0.2, 0.16, 0.055]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#ff4d4d" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#6e1a1a" roughness={0.3} />
          )}
        </mesh>
      ))}
      {/* Rear gloss black diffuser strip */}
      <mesh position={[0, 0.34, -2.19]}>
        <boxGeometry args={[1.64, 0.14, 0.08]} />
        <meshStandardMaterial color="#191d24" roughness={0.6} />
      </mesh>
    </group>
  );
};
