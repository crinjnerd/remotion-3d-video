import React, { useEffect, useMemo } from 'react';
import {
  createSmoothProfileGeometry,
  VehicleWheel,
  type BaseVehicleProps,
} from './VehicleParts';

export interface SportsCarProps extends BaseVehicleProps {
  /** Paint color (default: '#d62828' iconic Torch Red) */
  paintColor?: string;
}

const DARK_GLASS = '#141d28';
const CARBON = '#1b1f26';

/**
 * Smoothly sculpted low-slung mid-engine exotic sports car inspired by a C8 Corvette.
 * Features rounded beveled wedge bodywork, a larger prominent raked windshield
 * wrapping into the forward teardrop canopy, smooth flying buttresses framing the
 * clear rear V8 engine hatch, sleek boomerang side intakes, pedestal rear wing,
 * twin-blade taillights, quad exhaust tips, and staggered performance wheels.
 * Faces +Z.
 */
export const SportsCar: React.FC<SportsCarProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  paintColor = '#d62828',
  headlightsOn = true,
  wheelSpin = 0,
}) => {
  // Smooth low exotic wedge body tub
  const lowerBodyGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-2.1, 0.24);
          s.lineTo(2.04, 0.24);
          // Razor-low rounded wedge nose sweeping back into hood & fenders
          s.quadraticCurveTo(2.26, 0.24, 2.26, 0.38);
          s.quadraticCurveTo(2.18, 0.56, 1.72, 0.68);
          s.quadraticCurveTo(1.22, 0.78, 0.85, 0.8);
          // Subtle sculpted rear haunch rise over the mid-engine bay
          s.lineTo(-0.4, 0.8);
          s.quadraticCurveTo(-1.15, 0.88, -1.78, 0.86);
          s.quadraticCurveTo(-2.18, 0.86, -2.2, 0.68);
          s.lineTo(-2.2, 0.36);
          s.quadraticCurveTo(-2.18, 0.24, -2.1, 0.24);
        },
        1.94,
        0.1,
        5,
        18
      ),
    []
  );

  // Smooth forward-shifted teardrop cockpit canopy with long generous windshield slope
  const canopyGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-0.56, 0.74);
          s.lineTo(1.22, 0.74);
          // Long, large dramatic windshield sweep up to peak roof arch
          s.quadraticCurveTo(0.84, 1.12, 0.34, 1.24);
          s.bezierCurveTo(-0.08, 1.32, -0.44, 1.14, -0.56, 0.74);
        },
        1.56,
        0.09,
        5,
        18
      ),
    []
  );

  // Smooth sleek rear deck flying buttress fin
  const buttressGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-1.92, 0.8);
          s.lineTo(-0.45, 0.8);
          s.lineTo(-0.45, 1.06);
          s.quadraticCurveTo(-0.95, 1.02, -1.92, 0.86);
          s.closePath();
        },
        0.24,
        0.04,
        3,
        12
      ),
    []
  );

  useEffect(() => {
    return () => {
      lowerBodyGeo.dispose();
      canopyGeo.dispose();
      buttressGeo.dispose();
    };
  }, [lowerBodyGeo, canopyGeo, buttressGeo]);

  const paintMat = {
    color: paintColor,
    roughness: 0.18,
    metalness: 0.38,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Staggered low-profile performance wheels grounded flush at y = 0 */}
      <VehicleWheel position={[-0.93, 0.34, 1.38]} radius={0.34} width={0.28} rimColor="#6e7682" caliperColor="#e02424" side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.93, 0.34, 1.38]} radius={0.34} width={0.28} rimColor="#6e7682" caliperColor="#e02424" side={1} spin={wheelSpin} />
      <VehicleWheel position={[-0.96, 0.36, -1.36]} radius={0.36} width={0.32} rimColor="#6e7682" caliperColor="#e02424" side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.96, 0.36, -1.36]} radius={0.36} width={0.32} rimColor="#6e7682" caliperColor="#e02424" side={1} spin={wheelSpin} />

      {/* Low carbon underbody & side skirts */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.86, 0.12, 4.24]} />
        <meshStandardMaterial color={CARBON} roughness={0.62} />
      </mesh>

      {/* Smooth beveled exotic wedge body */}
      <mesh geometry={lowerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Smooth forward-shifted teardrop cockpit canopy */}
      <mesh geometry={canopyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial color={CARBON} roughness={0.2} clearcoat={0.96} />
      </mesh>

      {/* Larger prominent raked Corvette windshield clearly proud of canopy curve */}
      <mesh position={[0, 1.08, 0.88]} rotation={[-1.04, 0, 0]}>
        <planeGeometry args={[1.48, 0.98]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.04} metalness={0.38} clearcoat={1.0} />
      </mesh>

      {/* Side canopy glass & boomerang side intake scoops */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.785, 0.96, 0.16]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[1.18, 0.32]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.05} clearcoat={1.0} />
          </mesh>
          {/* Sleek flush black side intake scoop */}
          <mesh position={[side * 0.98, 0.54, -0.46]} castShadow>
            <boxGeometry args={[0.055, 0.32, 0.64]} />
            <meshStandardMaterial color={CARBON} roughness={0.48} />
          </mesh>
          {/* Rounded aerodynamic wing mirror */}
          <mesh position={[side * 0.99, 0.86, 0.68]} scale={[0.14, 0.055, 0.095]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          {/* Smooth rear flying buttress */}
          <mesh geometry={buttressGeo} position={[side * 0.68, 0, 0]} castShadow>
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
        </group>
      ))}

      {/* Mid-engine red V8 cover visible under the clear tinted rear hatch */}
      <mesh position={[0, 0.82, -1.16]}>
        <boxGeometry args={[0.78, 0.1, 0.86]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.34} metalness={0.48} />
      </mesh>
      <mesh position={[0, 0.92, -1.14]} rotation={[0.14, 0, 0]}>
        <boxGeometry args={[1.04, 0.035, 1.04]} />
        <meshPhysicalMaterial
          color="#1e293b"
          transparent
          opacity={0.46}
          roughness={0.06}
          clearcoat={1.0}
        />
      </mesh>

      {/* --- AGGRESSIVE CORVETTE FRONT SPLITTER & INTAKES (+Z, clears bevel) --- */}
      <mesh position={[0, 0.21, 2.31]}>
        <boxGeometry args={[1.88, 0.06, 0.22]} />
        <meshStandardMaterial color={CARBON} roughness={0.5} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.54, 0.36, 2.29]}>
          <boxGeometry args={[0.62, 0.18, 0.08]} />
          <meshStandardMaterial color="#11141a" roughness={0.75} />
        </mesh>
      ))}
      {/* Sleek swept triangular LED headlights */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * 0.72, 0.61, 2.08]}
          rotation={[0.28, side * -0.26, side * 0.14]}
        >
          <boxGeometry args={[0.36, 0.055, 0.26]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#9ea8b4" roughness={0.3} />
          )}
        </mesh>
      ))}

      {/* --- SLEEK REAR WING, TAILLIGHTS & QUAD EXHAUST (-Z, clears bevel) --- */}
      {[-0.48, 0.48].map((px) => (
        <mesh key={px} position={[px, 0.94, -2.06]} castShadow>
          <boxGeometry args={[0.075, 0.24, 0.18]} />
          <meshStandardMaterial color={CARBON} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[0, 1.07, -2.1]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[1.82, 0.055, 0.26]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.6, 0.62, -2.31]}>
          {[-0.16, 0.16].map((ox) => (
            <mesh key={ox} position={[ox, 0, 0]}>
              <boxGeometry args={[0.24, 0.085, 0.05]} />
              {headlightsOn ? (
                <meshBasicMaterial color="#ff2a2a" toneMapped={false} />
              ) : (
                <meshStandardMaterial color="#701818" roughness={0.3} />
              )}
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 0.34, -2.29]}>
        <boxGeometry args={[1.78, 0.18, 0.12]} />
        <meshStandardMaterial color={CARBON} roughness={0.55} />
      </mesh>
      {[-0.78, -0.64, 0.64, 0.78].map((ex) => (
        <mesh key={ex} position={[ex, 0.3, -2.37]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.1, 14]} />
          <meshStandardMaterial color="#d2dae2" roughness={0.22} metalness={0.9} />
        </mesh>
      ))}
    </group>
  );
};
