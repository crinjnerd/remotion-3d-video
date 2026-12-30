import React, { useEffect, useMemo } from 'react';
import { createKitchenTileTexture, createWoodCabinetTexture } from './textures';

export interface ElectricRangeState {
  frontLeft?: boolean;
  frontRight?: boolean;
  backLeft?: boolean;
  backRight?: boolean;
  ovenOn?: boolean;
}

export interface KitchenProps {
  /** Dynamic on/off states for each electric range burner and the oven */
  electricRange?: ElectricRangeState;
}

/**
 * Stylized Kitchen spanning X: [0.0, 9.5], Z: [-7.0, -0.6] (60.8 sq units).
 * Features warm wood cabinets, double-basin sink, island countertop,
 * fridge/freezer combo, and an interactive electric range.
 */
export const Kitchen: React.FC<KitchenProps> = ({ electricRange }) => {
  const tileTex = useMemo(() => createKitchenTileTexture(4, 3), []);
  const woodTex = useMemo(() => createWoodCabinetTexture('#a97240', '#774b26'), []);
  const islandWoodTex = useMemo(() => createWoodCabinetTexture('#8a5a32', '#5f3c1e'), []);

  useEffect(() => {
    return () => {
      tileTex.dispose();
      woodTex.dispose();
      islandWoodTex.dispose();
    };
  }, [tileTex, woodTex, islandWoodTex]);

  const cabTrim = '#6e4523';
  const counterColor = '#f4f2ee';
  const steelColor = '#c5ccd4';

  const rangeState = {
    backLeft: electricRange?.backLeft ?? true,
    backRight: electricRange?.backRight ?? false,
    frontLeft: electricRange?.frontLeft ?? false,
    frontRight: electricRange?.frontRight ?? false,
    ovenOn: electricRange?.ovenOn ?? false,
  };

  const anyBurnerOn =
    rangeState.backLeft ||
    rangeState.backRight ||
    rangeState.frontLeft ||
    rangeState.frontRight;

  const burners: Array<{ x: number; z: number; r: number; on: boolean }> = [
    { x: -0.33, z: -0.18, r: 0.16, on: rangeState.backLeft },
    { x: 0.33, z: -0.18, r: 0.14, on: rangeState.backRight },
    { x: -0.33, z: 0.2, r: 0.13, on: rangeState.frontLeft },
    { x: 0.33, z: 0.2, r: 0.17, on: rangeState.frontRight },
  ];

  const knobs: Array<{ x: number; on: boolean }> = [
    { x: -0.44, on: rangeState.backLeft },
    { x: -0.22, on: rangeState.frontLeft },
    { x: 0, on: rangeState.ovenOn },
    { x: 0.22, on: rangeState.frontRight },
    { x: 0.44, on: rangeState.backRight },
  ];

  return (
    <group>
      {/* Stone-tile kitchen floor (X: 0 to 9.5, Z: -7.0 to -0.6) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.75, 0, -3.8]} receiveShadow>
        <planeGeometry args={[9.5, 6.4]} />
        <meshStandardMaterial map={tileTex} roughness={0.55} />
      </mesh>

      {/* Refrigerator / Freezer combo unit */}
      <group position={[1.15, 0, -6.32]}>
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 2.6, 1.05]} />
          <meshStandardMaterial color={steelColor} roughness={0.32} metalness={0.58} />
        </mesh>
        <mesh position={[0, 1.72, 0.532]}>
          <boxGeometry args={[1.32, 0.03, 0.02]} />
          <meshStandardMaterial color="#58616c" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.15, 0.532]}>
          <boxGeometry args={[0.025, 0.84, 0.02]} />
          <meshStandardMaterial color="#58616c" roughness={0.5} />
        </mesh>
        <mesh position={[-0.36, 1.98, 0.534]}>
          <boxGeometry args={[0.26, 0.34, 0.02]} />
          <meshStandardMaterial color="#1f242c" roughness={0.35} />
        </mesh>
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} position={[x, 2.12, 0.575]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.46, 10]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.22} metalness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 1.54, 0.575]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.82, 10]} />
          <meshStandardMaterial color="#e6ebf0" roughness={0.22} metalness={0.8} />
        </mesh>
        {/* Wood cabinet right above fridge */}
        <mesh position={[0, 2.95, -0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 0.64, 0.92]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
      </group>

      {/* Wooden lower cabinet left of electric range */}
      <group position={[2.42, 0, -6.38]}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.08, 1.2, 0.92]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.24, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[1.12, 0.08, 0.98]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.9, 0.475]}>
          <boxGeometry args={[0.92, 0.025, 0.02]} />
          <meshStandardMaterial color={cabTrim} roughness={0.68} />
        </mesh>
        <mesh position={[0.34, 0.72, 0.48]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
          <meshStandardMaterial color="#d8c39e" roughness={0.28} metalness={0.78} />
        </mesh>
      </group>

      {/* Dynamic Electric Range (4 independent burners + oven glow + rotating knobs) */}
      <group position={[3.62, 0, -6.38]}>
        <mesh position={[0, 0.61, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.26, 1.22, 0.94]} />
          <meshStandardMaterial color="#2a2f38" roughness={0.38} metalness={0.45} />
        </mesh>
        {/* Smooth glass electric cooktop */}
        <mesh position={[0, 1.24, 0]}>
          <boxGeometry args={[1.26, 0.04, 0.92]} />
          <meshPhysicalMaterial
            color="#111318"
            roughness={0.08}
            metalness={0.1}
            clearcoat={0.9}
          />
        </mesh>
        {/* 4 dynamic radiant burner rings */}
        {burners.map((b, idx) => (
          <mesh key={idx} position={[b.x, 1.264, b.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[b.r * 0.48, b.r, 24]} />
            {b.on ? (
              <meshBasicMaterial color="#ff5a26" toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#3d424d" roughness={0.4} />
            )}
          </mesh>
        ))}
        {anyBurnerOn && (
          <pointLight
            position={[0, 1.65, 0]}
            color="#ff7744"
            intensity={1.15}
            distance={3.2}
            decay={2}
          />
        )}
        {/* Oven glass door window (glows warm amber when ovenOn is true) */}
        <mesh position={[0, 0.64, 0.478]}>
          <boxGeometry args={[0.92, 0.54, 0.02]} />
          {rangeState.ovenOn ? (
            <meshBasicMaterial color="#ffb347" toneMapped={false} />
          ) : (
            <meshPhysicalMaterial color="#14171e" roughness={0.08} clearcoat={0.95} />
          )}
        </mesh>
        {rangeState.ovenOn && (
          <pointLight
            position={[0, 0.64, 0.85]}
            color="#ffaa44"
            intensity={0.9}
            distance={3.0}
            decay={2}
          />
        )}
        {/* Stainless oven handle */}
        <mesh position={[0, 0.98, 0.525]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.96, 10]} />
          <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.82} />
        </mesh>
        {/* Control backsplash panel with interactive dial knobs */}
        <mesh position={[0, 1.44, -0.4]} castShadow>
          <boxGeometry args={[1.26, 0.42, 0.14]} />
          <meshStandardMaterial color={steelColor} roughness={0.3} metalness={0.55} />
        </mesh>
        {knobs.map((k, idx) => (
          <group
            key={idx}
            position={[k.x, 1.44, -0.31]}
            rotation={[0, 0, k.on ? 1.1 : 0]}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.044, 0.044, 0.05, 12]} />
              <meshStandardMaterial color="#1b1f26" roughness={0.4} />
            </mesh>
            {/* Indicator tick showing knob position */}
            <mesh position={[0, 0.026, 0.026]}>
              <boxGeometry args={[0.012, 0.028, 0.01]} />
              <meshBasicMaterial color={k.on ? '#ff6a3d' : '#c8cdd6'} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Wooden Lower Cabinets & Double-Basin Sink (X: 4.3 to 9.3) */}
      <group position={[6.8, 0, -6.38]}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.0, 1.2, 0.92]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.24, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[5.04, 0.08, 0.98]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        {[-1.85, -0.95, 0, 0.95, 1.85].map((cx) => (
          <group key={cx} position={[cx, 0.6, 0.47]}>
            <mesh>
              <boxGeometry args={[0.022, 0.98, 0.02]} />
              <meshStandardMaterial color={cabTrim} roughness={0.68} />
            </mesh>
            <mesh position={[0.15, 0.28, 0.025]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.013, 0.013, 0.16, 8]} />
              <meshStandardMaterial color="#d8c39e" roughness={0.28} metalness={0.78} />
            </mesh>
          </group>
        ))}

        {/* Double-Basin Stainless Steel Sink */}
        <group position={[-0.45, 1.285, 0.02]}>
          <mesh receiveShadow>
            <boxGeometry args={[1.38, 0.03, 0.7]} />
            <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.78} />
          </mesh>
          <mesh position={[-0.32, 0.008, 0.02]}>
            <boxGeometry args={[0.56, 0.026, 0.52]} />
            <meshStandardMaterial color="#6e7782" roughness={0.25} metalness={0.7} />
          </mesh>
          <mesh position={[0.32, 0.008, 0.02]}>
            <boxGeometry args={[0.56, 0.026, 0.52]} />
            <meshStandardMaterial color="#6e7782" roughness={0.25} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0.015, 0.02]}>
            <boxGeometry args={[0.07, 0.03, 0.56]} />
            <meshStandardMaterial color={steelColor} roughness={0.22} metalness={0.8} />
          </mesh>
          {[-0.32, 0.32].map((dx) => (
            <mesh key={dx} position={[dx, 0.022, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.055, 14]} />
              <meshStandardMaterial color="#20252d" roughness={0.5} />
            </mesh>
          ))}
          {/* Arched chrome gooseneck faucet */}
          <mesh position={[0, 0.22, -0.26]} castShadow>
            <cylinderGeometry args={[0.026, 0.032, 0.42, 12]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.18} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0.42, -0.14]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.12, 0.022, 10, 18, Math.PI]} />
            <meshStandardMaterial color="#e6ebf0" roughness={0.18} metalness={0.9} />
          </mesh>
        </group>
      </group>

      {/* Ample Wooden Upper Wall Cabinets */}
      <group position={[5.62, 2.55, -6.56]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[7.35, 1.15, 0.62]} />
          <meshStandardMaterial map={woodTex} roughness={0.6} />
        </mesh>
        {[-2.8, -1.9, -0.95, 0, 0.95, 1.9, 2.8].map((cx) => (
          <group key={cx} position={[cx, 0, 0.315]}>
            <mesh>
              <boxGeometry args={[0.024, 1.05, 0.02]} />
              <meshStandardMaterial color={cabTrim} roughness={0.66} />
            </mesh>
            <mesh position={[0.18, -0.3, 0.022]}>
              <cylinderGeometry args={[0.013, 0.013, 0.18, 8]} />
              <meshStandardMaterial color="#d8c39e" roughness={0.28} metalness={0.78} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Right-wall Wooden L-Counter Return & extra upper cabinets */}
      <group position={[8.86, 0, -3.75]}>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 1.2, 4.1]} />
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </mesh>
        <mesh position={[-0.02, 1.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.98, 0.08, 4.14]} />
          <meshStandardMaterial color={counterColor} roughness={0.34} />
        </mesh>
        <mesh position={[0.14, 2.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 1.15, 3.7]} />
          <meshStandardMaterial map={woodTex} roughness={0.6} />
        </mesh>
      </group>

      {/* Center Wooden Kitchen Island Countertop with base storage & 2 barstools */}
      <group position={[4.55, 0, -3.5]}>
        <mesh position={[0, 0.59, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.55, 1.18, 1.22]} />
          <meshStandardMaterial map={islandWoodTex} roughness={0.62} />
        </mesh>
        {[-0.88, 0, 0.88].map((x) => (
          <mesh key={x} position={[x, 0.6, -0.618]}>
            <boxGeometry args={[0.024, 1.0, 0.02]} />
            <meshStandardMaterial color={cabTrim} roughness={0.68} />
          </mesh>
        ))}
        <mesh position={[0, 1.23, 0.14]} castShadow receiveShadow>
          <boxGeometry args={[3.85, 0.1, 1.64]} />
          <meshStandardMaterial color={counterColor} roughness={0.3} />
        </mesh>
        <mesh position={[-0.95, 1.36, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#d8a878" roughness={0.62} />
        </mesh>
        <mesh position={[-0.99, 1.44, 0.02]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#e05c5c" roughness={0.45} />
        </mesh>
        <mesh position={[-0.87, 1.45, -0.05]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color="#8ec957" roughness={0.45} />
        </mesh>
        {[-0.9, 0.9].map((sx) => (
          <group key={sx} position={[sx, 0, 0.94]}>
            <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.26, 0.24, 0.08, 16]} />
              <meshStandardMaterial color="#b9834e" roughness={0.58} />
            </mesh>
            {[
              [-0.14, -0.14],
              [0.14, -0.14],
              [-0.14, 0.14],
              [0.14, 0.14],
            ].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.4, lz]} castShadow>
                <cylinderGeometry args={[0.026, 0.022, 0.8, 8]} />
                <meshStandardMaterial color="#343942" roughness={0.45} metalness={0.5} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
};
