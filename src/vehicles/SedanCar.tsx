import React, { useEffect, useMemo } from 'react';
import {
  createSmoothProfileGeometry,
  VehicleWheel,
  type BaseVehicleProps,
} from './VehicleParts';

export interface SedanCarProps extends BaseVehicleProps {
  /** Paint color (default: '#7a8796' metallic slate silver) */
  paintColor?: string;
}

const DARK_GLASS = '#172330';
const TIRE_R = 0.34;

/**
 * Smoothly sculpted compact fastback sedan inspired by the 2023 Hyundai Elantra.
 * Features rounded continuous beveled body silhouette, flowing fastback roofline,
 * wide cascading dark parametric grille, sleek swooping swept-back LED headlights
 * with upward-tapering DRL brows, and connected full-width rear LED light bar.
 * Faces +Z.
 */
export const SedanCar: React.FC<SedanCarProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  paintColor = '#7a8796',
  headlightsOn = true,
  wheelSpin = 0,
}) => {
  // Smooth continuous fastback sedan lower body profile
  const lowerBodyGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-2.06, 0.3);
          s.lineTo(2.04, 0.3);
          // Rounded low nose bumper sweeping up into sloping hood
          s.quadraticCurveTo(2.26, 0.3, 2.26, 0.5);
          s.quadraticCurveTo(2.24, 0.72, 1.98, 0.8);
          s.quadraticCurveTo(1.5, 0.9, 1.0, 0.92);
          s.lineTo(-1.82, 0.92);
          // Subtle rear fastback ducktail kick
          s.lineTo(-2.14, 0.96);
          s.quadraticCurveTo(-2.22, 0.96, -2.2, 0.8);
          s.lineTo(-2.2, 0.44);
          s.quadraticCurveTo(-2.18, 0.3, -2.06, 0.3);
        },
        1.82,
        0.1,
        5,
        18
      ),
    []
  );

  // Smooth arched fastback greenhouse tapering cleanly into the trunk
  const cabinGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-1.46, 0.88);
          s.lineTo(1.16, 0.88);
          // Low raked windshield curve
          s.quadraticCurveTo(0.84, 1.18, 0.48, 1.33);
          // Sleek arched fastback roof flowing straight into C-pillar
          s.bezierCurveTo(0.0, 1.44, -0.55, 1.42, -1.46, 0.88);
        },
        1.52,
        0.09,
        5,
        18
      ),
    []
  );

  useEffect(() => {
    return () => {
      lowerBodyGeo.dispose();
      cabinGeo.dispose();
    };
  }, [lowerBodyGeo, cabinGeo]);

  const paintMat = {
    color: paintColor,
    roughness: 0.22,
    metalness: 0.42,
    clearcoat: 0.96,
    clearcoatRoughness: 0.1,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four sleek sedan wheels grounded flush at y = 0 */}
      <VehicleWheel position={[-0.86, TIRE_R, 1.38]} radius={TIRE_R} width={0.24} rimColor="#b6bec8" side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.86, TIRE_R, 1.38]} radius={TIRE_R} width={0.24} rimColor="#b6bec8" side={1} spin={wheelSpin} />
      <VehicleWheel position={[-0.86, TIRE_R, -1.36]} radius={TIRE_R} width={0.24} rimColor="#b6bec8" side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.86, TIRE_R, -1.36]} radius={TIRE_R} width={0.24} rimColor="#b6bec8" side={1} spin={wheelSpin} />

      {/* Low rocker chassis tray */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.64, 0.14, 4.02]} />
        <meshStandardMaterial color="#181b20" roughness={0.85} />
      </mesh>

      {/* Smooth beveled lower body */}
      <mesh geometry={lowerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Smooth arched fastback cabin greenhouse */}
      <mesh geometry={cabinGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Curved sloped front windshield */}
      <mesh position={[0, 1.2, 0.92]} rotation={[-0.96, 0, 0]}>
        <planeGeometry args={[1.38, 0.7]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.05} metalness={0.32} clearcoat={1.0} />
      </mesh>

      {/* Dramatic fastback rear glass */}
      <mesh position={[0, 1.22, -0.96]} rotation={[1.05, Math.PI, 0]}>
        <planeGeometry args={[1.34, 0.88]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.05} metalness={0.32} clearcoat={1.0} />
      </mesh>

      {/* Sleek side glass, soft mirrors & rounded door handles */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.77, 1.12, -0.02]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[1.42, 0.28]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} clearcoat={1.0} />
          </mesh>
          {/* Thin glossy black B-pillar */}
          <mesh position={[side * 0.774, 1.12, 0.02]}>
            <boxGeometry args={[0.02, 0.28, 0.07]} />
            <meshStandardMaterial color="#1a1e24" roughness={0.4} />
          </mesh>
          {/* Subtle sculpted door crease line */}
          <mesh position={[side * 0.916, 0.64, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <capsuleGeometry args={[0.016, 2.35, 6, 10]} />
            <meshStandardMaterial color="#586474" roughness={0.32} metalness={0.4} />
          </mesh>
          {/* Rounded aerodynamic side mirrors */}
          <mesh position={[side * 0.96, 0.96, 0.78]} scale={[0.13, 0.065, 0.095]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          {/* Rounded body-colored door handles */}
          {[0.24, -0.46].map((dz) => (
            <mesh key={dz} position={[side * 0.92, 0.74, dz]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.018, 0.14, 6, 10]} />
              <meshPhysicalMaterial {...paintMat} />
            </mesh>
          ))}
        </group>
      ))}

      {/* --- 2023 HYUNDAI ELANTRA SIGNATURE FRONT FASCIA (+Z, clears 0.1m bevel) --- */}
      {/* Wide dark cascading parametric grille */}
      <mesh position={[0, 0.48, 2.34]}>
        <boxGeometry args={[1.38, 0.28, 0.08]} />
        <meshStandardMaterial color="#171a20" roughness={0.46} metalness={0.4} />
      </mesh>
      {/* Subtle lower front splitter lip */}
      <mesh position={[0, 0.27, 2.31]}>
        <boxGeometry args={[1.66, 0.06, 0.16]} />
        <meshStandardMaterial color="#181c22" roughness={0.62} />
      </mesh>
      {/* Swooping 2023 Elantra LED headlights curving smoothly backward onto front fenders */}
      {([-1, 1] as const).map((side) => (
        <group
          key={side}
          position={[side * 0.64, 0.67, 2.24]}
          rotation={[0.04, side * -0.44, side * 0.14]}
        >
          {/* Sleek angular main headlight blade */}
          <mesh>
            <boxGeometry args={[0.46, 0.095, 0.055]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#fff9eb" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#96a2b0" roughness={0.28} />
            )}
          </mesh>
          {/* Upper swooping DRL eyebrow hugging smoothly back along the rounded fender */}
          <mesh
            position={[side * 0.25, 0.048, -0.14]}
            rotation={[0.02, side * -1.12, side * 0.14]}
          >
            <boxGeometry args={[0.32, 0.042, 0.042]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#b2bcc6" roughness={0.35} />
            )}
          </mesh>
        </group>
      ))}

      {/* --- CONNECTED FULL-WIDTH REAR LED LIGHT BAR (-Z, clears 0.1m bevel) --- */}
      <mesh position={[0, 0.72, -2.31]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.036, 1.54, 6, 12]} />
        {headlightsOn ? (
          <meshBasicMaterial color="#ef4444" toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#7a1e1e" roughness={0.3} />
        )}
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.75, 0.72, -2.31]}>
          <boxGeometry args={[0.2, 0.14, 0.055]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#ff4d4d" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#6e1a1a" roughness={0.3} />
          )}
        </mesh>
      ))}
      {/* Rear gloss black diffuser strip */}
      <mesh position={[0, 0.35, -2.3]}>
        <boxGeometry args={[1.58, 0.13, 0.08]} />
        <meshStandardMaterial color="#191d24" roughness={0.58} />
      </mesh>
    </group>
  );
};
