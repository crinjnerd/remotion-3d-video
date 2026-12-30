import React from 'react';
import { VapeProp } from './VapeProp';

export interface PencilPouchPropProps {
  /** World position of the pouch base center */
  position?: [number, number, number];
  /** Rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier */
  scale?: number;
  /** Canvas fabric color of the pencil pouch */
  pouchColor?: string;
  /** Whether to tuck the glowing VapeProp visibly inside the open pouch */
  showVape?: boolean;
  /** Battery percentage shown on the tucked vape screen */
  vapeBatteryPercent?: number;
  /** Whether the tucked vape is subtly lit up inside the pouch */
  vapeLit?: boolean;
}

/**
 * Open zippered canvas pencil pouch with brass zipper teeth, pull tab,
 * colored pencils/highlighter, and a VapeProp tucked visibly inside.
 */
export const PencilPouchProp: React.FC<PencilPouchPropProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  pouchColor = '#334e68',
  showVape = true,
  vapeBatteryPercent = 64,
  vapeLit = true,
}) => {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Soft rounded pouch base shell (open at the top) */}
      <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.11, 0.24]} />
        <meshStandardMaterial color={pouchColor} roughness={0.88} />
      </mesh>
      {/* Front & back fabric walls framing the open zipper cavity */}
      <mesh position={[0, 0.115, 0.105]} castShadow>
        <boxGeometry args={[0.56, 0.09, 0.032]} />
        <meshStandardMaterial color={pouchColor} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.115, -0.105]} castShadow>
        <boxGeometry args={[0.56, 0.09, 0.032]} />
        <meshStandardMaterial color={pouchColor} roughness={0.88} />
      </mesh>
      {/* Left & right fabric end walls */}
      {[-0.265, 0.265].map((ex) => (
        <mesh key={ex} position={[ex, 0.11, 0]} castShadow>
          <boxGeometry args={[0.035, 0.095, 0.23]} />
          <meshStandardMaterial color={pouchColor} roughness={0.88} />
        </mesh>
      ))}
      {/* Darker interior cloth lining */}
      <mesh position={[0, 0.092, 0]}>
        <boxGeometry args={[0.5, 0.016, 0.18]} />
        <meshStandardMaterial color="#182230" roughness={0.95} />
      </mesh>

      {/* Brass zipper teeth lining the open top rims */}
      {[-0.096, 0.096].map((zz) => (
        <mesh key={zz} position={[0, 0.16, zz]}>
          <boxGeometry args={[0.55, 0.018, 0.016]} />
          <meshStandardMaterial
            color="#d4a756"
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>
      ))}
      {/* Brass zipper pull tab on the right side */}
      <mesh position={[0.295, 0.135, 0.085]} rotation={[0.2, 0.3, -0.45]}>
        <boxGeometry args={[0.08, 0.012, 0.028]} />
        <meshStandardMaterial
          color="#d4a756"
          metalness={0.85}
          roughness={0.24}
        />
      </mesh>

      {/* School supplies tucked along the left side of the pouch */}
      {/* Yellow pencil */}
      <group position={[-0.14, 0.115, -0.02]} rotation={[0, 0.14, Math.PI / 2 - 0.12]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.26, 8]} />
          <meshStandardMaterial color="#f4b942" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.145, 0]}>
          <coneGeometry args={[0.016, 0.045, 8]} />
          <meshStandardMaterial color="#e8c89e" roughness={0.7} />
        </mesh>
      </group>
      {/* Blue pen */}
      <mesh
        position={[-0.11, 0.125, 0.04]}
        rotation={[0, -0.1, Math.PI / 2 - 0.06]}
        castShadow
      >
        <cylinderGeometry args={[0.017, 0.017, 0.25, 8]} />
        <meshStandardMaterial color="#2563eb" roughness={0.4} />
      </mesh>
      {/* Pink eraser sticking out slightly */}
      <mesh position={[-0.2, 0.125, 0.02]} rotation={[0.1, 0.25, 0.15]} castShadow>
        <boxGeometry args={[0.06, 0.036, 0.085]} />
        <meshStandardMaterial color="#f472b6" roughness={0.8} />
      </mesh>

      {/* Tucked VapeProp resting inside the open right side of the pouch (face-up, right-side up toward viewer) */}
      {showVape && (
        <group position={[0.11, 0.135, 0.01]} rotation={[0, Math.PI + 0.15, 0]}>
          <group rotation={[-Math.PI / 2 + 0.34, 0, 0]} scale={0.14}>
            <VapeProp
              batteryPercent={vapeBatteryPercent}
              bodyColor="#2c3647"
              accentColor="#38bdf8"
              puffIntensity={vapeLit ? 0.65 : 0.08}
              showSmoke={false}
            />
          </group>
        </group>
      )}
    </group>
  );
};
