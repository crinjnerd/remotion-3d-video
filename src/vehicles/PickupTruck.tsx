import React, { useEffect, useMemo } from 'react';
import {
  createSmoothProfileGeometry,
  VehicleWheel,
  type BaseVehicleProps,
} from './VehicleParts';

export interface PickupTruckProps extends BaseVehicleProps {
  /** Paint color (default: '#27578c' Atlas metallic blue) */
  paintColor?: string;
  /** Grille/bumper accent color (default: '#d4dbe2' bright chrome) */
  trimColor?: string;
}

const DARK_GLASS = '#182433';
const BED_LINER = '#1b1f25';
const TIRE_R = 0.44;

/**
 * Smoothly sculpted full-size crew-cab pickup truck inspired by a modern Ford F-150.
 * Features rounded beveled body contours, crew cabin shifted closer to the front nose,
 * twin-bar chrome grille, C-clamp DRL headlights, open dark-lined cargo bed, vertical
 * taillights, running boards, and smooth alloy wheels. Faces +Z.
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
  // Smooth lower truck body with subtle wheel-arch reliefs and rounded nose/tail
  const lowerBodyGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-2.52, 0.56);
          s.lineTo(2.42, 0.56);
          s.quadraticCurveTo(2.55, 0.56, 2.54, 0.72);
          s.lineTo(2.52, 1.24);
          s.quadraticCurveTo(2.5, 1.38, 2.34, 1.38);
          s.lineTo(-2.46, 1.34);
          s.quadraticCurveTo(-2.58, 1.33, -2.58, 1.18);
          s.lineTo(-2.58, 0.72);
          s.quadraticCurveTo(-2.58, 0.56, -2.52, 0.56);
        },
        2.02,
        0.1,
        5,
        16
      ),
    []
  );

  // Smooth crew-cab greenhouse shifted forward closer to the nose (Z: -0.58 .. +1.42)
  const cabGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-0.56, 1.32);
          s.lineTo(1.42, 1.32);
          // Smooth raked windshield flowing into gently arched roof
          s.lineTo(1.06, 1.9);
          s.quadraticCurveTo(0.98, 2.0, 0.82, 2.0);
          s.lineTo(-0.36, 2.0);
          s.quadraticCurveTo(-0.54, 2.0, -0.56, 1.82);
          s.closePath();
        },
        1.86,
        0.09,
        5,
        16
      ),
    []
  );

  // Softly beveled bumper profile
  const bumperGeo = useMemo(
    () =>
      createSmoothProfileGeometry(
        (s) => {
          s.moveTo(-0.14, -0.14);
          s.lineTo(0.14, -0.14);
          s.quadraticCurveTo(0.2, -0.14, 0.2, 0);
          s.quadraticCurveTo(0.2, 0.14, 0.14, 0.14);
          s.lineTo(-0.14, 0.14);
          s.closePath();
        },
        2.06,
        0.05,
        4,
        10
      ),
    []
  );

  useEffect(() => {
    return () => {
      lowerBodyGeo.dispose();
      cabGeo.dispose();
      bumperGeo.dispose();
    };
  }, [lowerBodyGeo, cabGeo, bumperGeo]);

  const paintMat = {
    color: paintColor,
    roughness: 0.26,
    metalness: 0.36,
    clearcoat: 0.94,
    clearcoatRoughness: 0.12,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Four chunky pickup wheels grounded flush at y = 0 */}
      <VehicleWheel position={[-0.98, TIRE_R, 1.68]} radius={TIRE_R} width={0.34} side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.98, TIRE_R, 1.68]} radius={TIRE_R} width={0.34} side={1} spin={wheelSpin} />
      <VehicleWheel position={[-0.98, TIRE_R, -1.66]} radius={TIRE_R} width={0.34} side={-1} spin={wheelSpin} />
      <VehicleWheel position={[0.98, TIRE_R, -1.66]} radius={TIRE_R} width={0.34} side={1} spin={wheelSpin} />

      {/* Undercarriage chassis frame */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.76, 0.24, 4.86]} />
        <meshStandardMaterial color="#1a1d22" roughness={0.82} />
      </mesh>

      {/* Running boards along both sides between wheel arches */}
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 1.01, 0.39, 0.24]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 0.065, 2.28]} />
          <meshStandardMaterial color="#252930" roughness={0.68} metalness={0.3} />
        </mesh>
      ))}

      {/* Smooth beveled main body tub */}
      <mesh geometry={lowerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Smooth crew-cab upper greenhouse shifted closer to the front */}
      <mesh geometry={cabGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Subtle sculpted hood crest */}
      <mesh position={[0, 1.4, 1.88]} scale={[0.72, 0.06, 0.48]} castShadow>
        <sphereGeometry args={[1, 20, 12]} />
        <meshPhysicalMaterial {...paintMat} />
      </mesh>

      {/* Dark recessed spray-in bed liner inside cargo box */}
      <mesh position={[0, 1.44, -1.55]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.64, 1.82]} />
        <meshStandardMaterial color={BED_LINER} roughness={0.94} />
      </mesh>
      {/* Subtle dark bed-rail side caps framing the open pickup bed */}
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.9, 1.45, -1.55]}>
          <boxGeometry args={[0.16, 0.04, 1.9]} />
          <meshStandardMaterial color="#1c2026" roughness={0.85} />
        </mesh>
      ))}

      {/* Raked curved front windshield */}
      <mesh position={[0, 1.66, 1.32]} rotation={[-0.56, 0, 0]}>
        <planeGeometry args={[1.64, 0.66]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} metalness={0.28} clearcoat={1.0} />
      </mesh>
      {/* Rear cab window */}
      <mesh position={[0, 1.66, -0.66]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.58, 0.48]} />
        <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} clearcoat={1.0} />
      </mesh>

      {/* Side crew-cab windows, mirrors & door handles */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          <mesh
            position={[side * 0.945, 1.64, 0.64]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.72, 0.46]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} clearcoat={1.0} />
          </mesh>
          <mesh
            position={[side * 0.945, 1.64, -0.14]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.68, 0.46]} />
            <meshPhysicalMaterial color={DARK_GLASS} roughness={0.06} clearcoat={1.0} />
          </mesh>
          {/* Rounded door handles */}
          {[0.46, -0.26].map((dz) => (
            <mesh key={dz} position={[side * 1.03, 1.18, dz]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.025, 0.14, 6, 10]} />
              <meshStandardMaterial color="#1e232a" roughness={0.45} />
            </mesh>
          ))}
          {/* Smooth rounded tow/side mirrors */}
          <mesh position={[side * 1.12, 1.48, 1.08]} scale={[0.14, 0.09, 0.075]} castShadow>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color="#1e232a" roughness={0.45} />
          </mesh>
        </group>
      ))}

      {/* Smooth black wheel arch fender flares hugging tires cleanly */}
      {[
        [-1.02, 1.68],
        [1.02, 1.68],
        [-1.02, -1.66],
        [1.02, -1.66],
      ].map(([fx, fz], i) => (
        <mesh key={i} position={[fx, TIRE_R + 0.02, fz]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[TIRE_R + 0.055, 0.048, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#1e2228" roughness={0.78} />
        </mesh>
      ))}

      {/* --- SIGNATURE F-150 STYLE FRONT FASCIA (+Z, clears 0.1m body bevel) --- */}
      <mesh position={[0, 1.02, 2.63]} castShadow>
        <boxGeometry args={[1.36, 0.42, 0.08]} />
        <meshStandardMaterial color="#1c2026" roughness={0.75} />
      </mesh>
      {[1.11, 0.93].map((gy) => (
        <mesh key={gy} position={[0, gy, 2.665]}>
          <boxGeometry args={[1.32, 0.075, 0.06]} />
          <meshStandardMaterial color={trimColor} roughness={0.22} metalness={0.88} />
        </mesh>
      ))}
      <mesh position={[0, 1.02, 2.7]} scale={[0.16, 0.085, 0.026]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#1b448a" roughness={0.28} metalness={0.45} />
      </mesh>

      {/* Iconic C-clamp DRL headlights */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.81, 1.02, 2.64]}>
          <mesh>
            <boxGeometry args={[0.25, 0.4, 0.06]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#fff8e0" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#8d99a6" roughness={0.3} />
            )}
          </mesh>
          <mesh position={[side * 0.085, 0, 0.036]}>
            <boxGeometry args={[0.045, 0.38, 0.012]} />
            {headlightsOn ? (
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#b0bac4" roughness={0.4} />
            )}
          </mesh>
        </group>
      ))}

      {/* Smooth beveled chrome front & rear bumpers */}
      <mesh geometry={bumperGeo} position={[0, 0.64, 2.6]} castShadow receiveShadow>
        <meshStandardMaterial color={trimColor} roughness={0.22} metalness={0.88} />
      </mesh>
      <mesh
        geometry={bumperGeo}
        position={[0, 0.62, -2.62]}
        rotation={[0, Math.PI, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={trimColor} roughness={0.22} metalness={0.88} />
      </mesh>

      {/* Tailgate latch & vertical rear taillights */}
      <mesh position={[0, 1.22, -2.7]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.032, 0.2, 6, 10]} />
        <meshStandardMaterial color="#1e2228" roughness={0.55} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * 0.89, 1.02, -2.69]}>
          <boxGeometry args={[0.17, 0.44, 0.06]} />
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
