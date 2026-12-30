import React from 'react';
import { VehicleWheel, type BaseVehicleProps } from './VehicleParts';

export interface PickupTruckProps extends BaseVehicleProps {
  /** Paint color (default: '#27578c' Atlas metallic blue) */
  paintColor?: string;
  /** Grille/bumper accent color (default: '#d4dbe2' bright chrome) */
  trimColor?: string;
}

const DARK_GLASS = '#1d2a38';
const BED_LINER = '#1b1f25';
const TIRE_R = 0.44;

/**
 * Stylized full-size crew-cab pickup truck inspired by a modern Ford F-150.
 * Features upright boxy hood, bold twin-bar front grille, signature C-clamp DRL
 * headlights, running boards, crew cab, open cargo bed with liner, vertical
 * rear taillights, and chunky tires grounded flush at y = 0.
 * Faces +Z.
 */
export const PickupTruck: React.FC<PickupTruckProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  paintColor = '#27578c',
  trimColor = '#d4dbe2',
  headlightsOn = true,
  wheelSpin = 0,
}) => {
  const paintMat = {
    color: paintColor,
    roughness: 0.28,
    metalness: 0.35,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four chunky pickup wheels grounded flush at y = 0 */}
      <VehicleWheel position={[-0.98, TIRE_R, 1.66]} radius={TIRE_R} width={0.34} side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.98, TIRE_R, 1.66]} radius={TIRE_R} width={0.34} side={1} spin={wheelSpin} />
      <VehicleWheel position={[-0.98, TIRE_R, -1.66]} radius={TIRE_R} width={0.34} side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.98, TIRE_R, -1.66]} radius={TIRE_R} width={0.34} side={1} spin={wheelSpin} />

      {/* Undercarriage chassis frame */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.26, 4.95]} />
        <meshStandardMaterial color="#1a1d22" roughness={0.8} />
      </mesh>

      {/* Running boards along both sides between wheel arches */}
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 1.0, 0.38, 0.18]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 0.07, 2.25]} />
          <meshStandardMaterial color="#252930" roughness={0.7} metalness={0.3} />
        </mesh>
      ))}

      {/* Front hood & upright fender block */}
      <mesh position={[0, 0.98, 1.56]} castShadow receiveShadow>
        <boxGeometry args={[2.02, 0.72, 1.78]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {/* Subtle raised power-dome hood crest */}
      <mesh position={[0, 1.36, 1.54]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.08, 1.48]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Crew-cab lower body */}
      <mesh position={[0, 0.96, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[2.04, 0.76, 1.98]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Crew-cab upper greenhouse */}
      <mesh position={[0, 1.62, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.88, 0.64, 1.78]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {/* Sloped front windshield */}
      <mesh position={[0, 1.6, 1.0]} rotation={[-0.36, 0, 0]}>
        <planeGeometry args={[1.68, 0.62]} />
        <meshPhysicalMaterial
          color={DARK_GLASS}
          roughness={0.08}
          metalness={0.25}
          clearcoat={1.0}
        />
      </mesh>
      {/* Rear cab window */}
      <mesh position={[0, 1.6, -0.82]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.64, 0.5]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} clearcoat={1.0} />
      </mesh>
      {/* Side crew-cab windows (front & rear doors) */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.946, 1.6, 0.42]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.78, 0.48]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} clearcoat={1.0} />
          </mesh>
          <mesh
            position={[side * 0.946, 1.6, -0.4]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.7, 0.48]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.08} clearcoat={1.0} />
          </mesh>
          {/* Side door handles */}
          {[0.24, -0.52].map((dz) => (
            <mesh key={dz} position={[side * 1.03, 1.15, dz]}>
              <boxGeometry args={[0.04, 0.055, 0.2]} />
              <meshStandardMaterial color="#1e232a" roughness={0.5} />
            </mesh>
          ))}
          {/* Sturdy rectangular tow/side mirrors */}
          <mesh position={[side * 1.14, 1.44, 0.82]} castShadow>
            <boxGeometry args={[0.26, 0.18, 0.12]} />
            <meshStandardMaterial color="#1e232a" roughness={0.55} />
          </mesh>
        </group>
      ))}

      {/* --- OPEN PICKUP CARGO BED (Z: -2.6 to -0.88) --- */}
      {/* Bed floor liner */}
      <mesh position={[0, 0.72, -1.72]} receiveShadow>
        <boxGeometry args={[1.92, 0.18, 1.76]} />
        <meshStandardMaterial color={BED_LINER} roughness={0.92} />
      </mesh>
      {/* Left & right bed walls */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh position={[side * 0.93, 1.02, -1.72]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 0.64, 1.78]} />
            <meshPhysicalMaterial {...paintMat} />
          </mesh>
          {/* Dark plastic bed-rail cap */}
          <mesh position={[side * 0.93, 1.35, -1.72]}>
            <boxGeometry args={[0.2, 0.04, 1.8]} />
            <meshStandardMaterial color="#1c2026" roughness={0.85} />
          </mesh>
        </group>
      ))}
      {/* Front bulkhead wall of bed */}
      <mesh position={[0, 1.02, -0.88]} castShadow>
        <boxGeometry args={[1.72, 0.64, 0.12]} />
        <meshStandardMaterial color={BED_LINER} roughness={0.92} />
      </mesh>
      {/* Rear tailgate */}
      <mesh position={[0, 1.02, -2.56]} castShadow receiveShadow>
        <boxGeometry args={[1.92, 0.64, 0.14]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>
      {/* Tailgate dark latch handle */}
      <mesh position={[0, 1.24, -2.64]}>
        <boxGeometry args={[0.24, 0.075, 0.04]} />
        <meshStandardMaterial color="#1e2228" roughness={0.6} />
      </mesh>

      {/* Wheel arch fender flares hugging tires cleanly */}
      {[
        [-1.02, 1.66],
        [1.02, 1.66],
        [-1.02, -1.66],
        [1.02, -1.66],
      ].map(([fx, fz], i) => (
        <mesh key={i} position={[fx, TIRE_R + 0.02, fz]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[TIRE_R + 0.055, 0.045, 8, 22, Math.PI]} />
          <meshStandardMaterial color="#1e2228" roughness={0.78} />
        </mesh>
      ))}

      {/* --- SIGNATURE F-150 STYLE FRONT FASCIA (+Z) --- */}
      {/* Wide bold chrome twin-bar grille */}
      <mesh position={[0, 1.04, 2.46]} castShadow>
        <boxGeometry args={[1.38, 0.44, 0.08]} />
        <meshStandardMaterial color="#1c2026" roughness={0.75} />
      </mesh>
      {[1.13, 0.95].map((gy) => (
        <mesh key={gy} position={[0, gy, 2.495]}>
          <boxGeometry args={[1.34, 0.08, 0.06]} />
          <meshStandardMaterial color={trimColor} roughness={0.25} metalness={0.85} />
        </mesh>
      ))}
      {/* Chrome front badge oval placeholder */}
      <mesh position={[0, 1.04, 2.53]} scale={[0.16, 0.085, 0.025]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#1b448a" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Iconic C-clamp headlights flanking the grille */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.82, 1.04, 2.47]}>
          <mesh>
            <boxGeometry args={[0.26, 0.42, 0.06]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#fff8e0" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#8d99a6" roughness={0.3} />
            )}
          </mesh>
          {/* Bright C-clamp DRL rim */}
          <mesh position={[side * 0.09, 0, 0.036]}>
            <boxGeometry args={[0.045, 0.4, 0.012]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#b0bac4" roughness={0.4} />
            )}
          </mesh>
        </group>
      ))}

      {/* Chrome front bumper with tow hooks */}
      <mesh position={[0, 0.64, 2.52]} castShadow receiveShadow>
        <boxGeometry args={[2.08, 0.28, 0.22]} />
        <meshStandardMaterial color={trimColor} roughness={0.24} metalness={0.86} />
      </mesh>
      {[-0.45, 0.45].map((hx) => (
        <mesh key={hx} position={[hx, 0.56, 2.64]}>
          <boxGeometry args={[0.1, 0.06, 0.08]} />
          <meshStandardMaterial color="#1c2026" roughness={0.7} />
        </mesh>
      ))}

      {/* Rear chrome step bumper & vertical taillights (-Z) */}
      <mesh position={[0, 0.62, -2.66]} castShadow receiveShadow>
        <boxGeometry args={[2.06, 0.26, 0.22]} />
        <meshStandardMaterial color={trimColor} roughness={0.24} metalness={0.86} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.9, 1.04, -2.64]}>
          <boxGeometry args={[0.18, 0.46, 0.06]} />
          {headlightsOn ? (
            <meshBasicMaterial color="#ef4444" toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#7a1e1e" roughness={0.35} />
          )}
        </mesh>
      ))}
    </group>
  );
};
