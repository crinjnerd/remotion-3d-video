import React from 'react';
import { VehicleWheel, type BaseVehicleProps } from './VehicleParts';

export interface SportsCarProps extends BaseVehicleProps {
  /** Paint color (default: '#d62828' iconic Torch Red) */
  paintColor?: string;
}

const DARK_GLASS = '#141d26';
const CARBON = '#1b1f26';

/**
 * Stylized low-slung mid-engine exotic sports car inspired by a C8 Corvette.
 * Features sharp wedged nose, front splitter, low wraparound cockpit canopy,
 * boomerang side intake scoops, clear rear engine hatch revealing a subtle V8
 * engine cover, quad corner exhausts, aggressive wing spoiler, and staggered
 * wide performance tires with red brake calipers. Faces +Z.
 */
export const SportsCar: React.FC<SportsCarProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  paintColor = '#d62828',
  headlightsOn = true,
  wheelSpin = 0,
}) => {
  const paintMat = {
    color: paintColor,
    roughness: 0.2,
    metalness: 0.38,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Staggered low-profile performance wheels grounded flush at y = 0 */}
      <VehicleWheel
        position={[-0.92, 0.34, 1.38]}
        radius={0.34}
        width={0.28}
        rimColor="#6e7682"
        caliperColor="#e02424"
        side={-1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[0.92, 0.34, 1.38]}
        radius={0.34}
        width={0.28}
        rimColor="#6e7682"
        caliperColor="#e02424"
        side={1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[-0.95, 0.36, -1.36]}
        radius={0.36}
        width={0.32}
        rimColor="#6e7682"
        caliperColor="#e02424"
        side={-1}
        spin={wheelSpin}
      />
      <VehicleWheel
        position={[0.95, 0.36, -1.36]}
        radius={0.36}
        width={0.32}
        rimColor="#2c3138"
        caliperColor="#e02424"
        side={1}
        spin={wheelSpin}
      />

      {/* Low carbon underbody & side skirts */}
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.86, 0.14, 4.35]} />
        <meshStandardMaterial color={CARBON} roughness={0.62} />
      </mesh>

      {/* Main wide low-slung exotic body tub */}
      <mesh position={[0, 0.52, -0.04]} castShadow receiveShadow>
        <boxGeometry args={[1.94, 0.46, 4.32]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Sharp sloped wedge front hood */}
      <mesh position={[0, 0.63, 1.48]} rotation={[0.18, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.16, 1.38]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Sleek sculpted front & rear fender flanks */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh position={[side * 0.9, 0.61, 1.38]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 0.24, 1.05]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          <mesh position={[side * 0.92, 0.66, -1.34]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.28, 1.26]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          {/* Iconic Corvette C8 boomerang black side intake scoop flush against door */}
          <mesh position={[side * 0.975, 0.52, -0.46]} castShadow>
            <boxGeometry args={[0.06, 0.34, 0.64]} />
            <meshStandardMaterial color={CARBON} roughness={0.48} />
          </mesh>
          {/* Sleek aerodynamic wing mirror */}
          <mesh position={[side * 0.98, 0.84, 0.72]} castShadow>
            <boxGeometry args={[0.24, 0.08, 0.14]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
        </group>
      ))}

      {/* Forward-shifted teardrop canopy cockpit */}
      <mesh position={[0, 0.91, 0.16]} castShadow receiveShadow>
        <boxGeometry args={[1.46, 0.38, 1.56]} />
        <meshPhysicalMaterial color={CARBON} roughness={0.22} clearcoat={0.95} />
      </mesh>
      {/* Low raked wraparound windshield */}
      <mesh position={[0, 0.89, 1.06]} rotation={[-0.78, 0, 0]}>
        <planeGeometry args={[1.38, 0.64]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.05} metalness={0.35} clearcoat={1.0} />
      </mesh>
      {/* Side canopy glass */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * 0.735, 0.9, 0.18]}
          rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <planeGeometry args={[1.36, 0.28]} />
          <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} clearcoat={1.0} />
        </mesh>
      ))}

      {/* Rear deck flying buttresses framing the mid-engine glass hatch */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * 0.66, 0.86, -1.16]}
          rotation={[0.24, 0, 0]}
          castShadow
        >
          <boxGeometry args={[0.24, 0.16, 1.18]} />
          <meshPhysicalMaterial {...paintMat} />
        </mesh>
      ))}
      {/* Mid-engine V8 cover glowing subtly under the rear hatch */}
      <mesh position={[0, 0.78, -1.16]}>
        <boxGeometry args={[0.78, 0.12, 0.84]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.36} metalness={0.45} />
      </mesh>
      {/* Clear dark-tinted rear engine bay glass window */}
      <mesh position={[0, 0.86, -1.14]} rotation={[0.22, 0, 0]}>
        <boxGeometry args={[0.98, 0.04, 1.02]} />
        <meshPhysicalMaterial
          color="#1e293b"
          transparent
          opacity={0.48}
          roughness={0.08}
          clearcoat={1.0}
        />
      </mesh>

      {/* --- AGGRESSIVE CORVETTE FRONT SPLITTER & INTAKES (+Z) --- */}
      <mesh position={[0, 0.22, 2.26]}>
        <boxGeometry args={[1.92, 0.06, 0.22]} />
        <meshStandardMaterial color={CARBON} roughness={0.5} />
      </mesh>
      {/* Twin angular black front air intakes */}
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.56, 0.4, 2.15]}>
          <boxGeometry args={[0.64, 0.2, 0.08]} />
          <meshStandardMaterial color="#11141a" roughness={0.75} />
        </mesh>
      ))}
      {/* Sleek swept triangular LED headlights */}
      {([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * 0.7, 0.62, 2.04]}
          rotation={[0.24, side * -0.28, side * 0.12]}
        >
          <boxGeometry args={[0.36, 0.08, 0.26]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#9ea8b4" roughness={0.3} />
          )}
        </mesh>
      ))}

      {/* --- SIGNATURE REAR WING SPOILER, TAILLIGHTS & QUAD EXHAUST (-Z) --- */}
      {/* Twin rear wing pedestals */}
      {[-0.48, 0.48].map((px) => (
        <mesh key={px} position={[px, 0.88, -2.06]} castShadow>
          <boxGeometry args={[0.08, 0.26, 0.18]} />
          <meshStandardMaterial color={CARBON} roughness={0.45} />
        </mesh>
      ))}
      {/* Sleek wide rear wing blade */}
      <mesh position={[0, 1.02, -2.1]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[1.82, 0.055, 0.26]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {/* Twin-blade Corvette taillights */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.62, 0.6, -2.21]}>
          {[-0.16, 0.16].map((ox) => (
            <mesh key={ox} position={[ox, 0, 0]}>
              <boxGeometry args={[0.24, 0.09, 0.05]} />
              {headlightsOn ? (
                <meshBasicMaterial color="#ff2a2a" toneMapped={false} />
              ) : (
                <meshStandardMaterial color="#701818" roughness={0.3} />
              )}
            </mesh>
          ))}
        </group>
      ))}
      {/* Rear carbon diffuser + quad corner chrome exhaust tips */}
      <mesh position={[0, 0.3, -2.2]}>
        <boxGeometry args={[1.82, 0.18, 0.12]} />
        <meshStandardMaterial color={CARBON} roughness={0.55} />
      </mesh>
      {[-0.78, -0.64, 0.64, 0.78].map((ex) => (
        <mesh key={ex} position={[ex, 0.28, -2.27]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.1, 14]} />
          <meshStandardMaterial color="#d2dae2" roughness={0.22} metalness={0.9} />
        </mesh>
      ))}
    </group>
  );
};
