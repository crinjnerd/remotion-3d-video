import React, { useEffect, useMemo } from 'react';
import { createDiningTileTexture, createKioskScreenTexture } from './textures';

const BRAND_RED = '#c82026';
const BRAND_GOLD = '#f5be2c';
const WOOD_LAM = '#b88352';

/**
 * Self-order touchscreen kiosk standing at the front before the counter.
 */
const OrderKiosk: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  screenTex: ReturnType<typeof createKioskScreenTexture>;
}> = ({ position, rotationY = 0, screenTex }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.92, 0.08, 0.68]} />
      <meshStandardMaterial color="#252830" roughness={0.5} metalness={0.5} />
    </mesh>
    <mesh position={[0, 1.04, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.74, 1.98, 0.24]} />
      <meshStandardMaterial color="#24272f" roughness={0.4} metalness={0.3} />
    </mesh>
    {[-0.38, 0.38].map((x) => (
      <mesh key={x} position={[x, 1.04, 0]}>
        <boxGeometry args={[0.04, 1.94, 0.26]} />
        <meshStandardMaterial color={BRAND_RED} roughness={0.35} />
      </mesh>
    ))}
    <mesh position={[0, 2.08, 0]}>
      <boxGeometry args={[0.78, 0.14, 0.26]} />
      <meshStandardMaterial color={BRAND_GOLD} roughness={0.35} />
    </mesh>
    <mesh position={[0, 1.24, 0.125]}>
      <planeGeometry args={[0.62, 1.02]} />
      <meshBasicMaterial map={screenTex} toneMapped={false} />
    </mesh>
    <mesh position={[0, 0.6, 0.18]} castShadow>
      <boxGeometry args={[0.56, 0.14, 0.16]} />
      <meshStandardMaterial color="#181b20" roughness={0.45} />
    </mesh>
    <mesh position={[0, 1.24, -0.125]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[0.62, 1.02]} />
      <meshBasicMaterial map={screenTex} toneMapped={false} />
    </mesh>
  </group>
);

/**
 * Round fast-food bistro table with 2 molded red chairs.
 */
const RoundTableSet: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => (
  <group position={position}>
    <mesh position={[0, 0.03, 0]} receiveShadow>
      <cylinderGeometry args={[0.42, 0.46, 0.06, 20]} />
      <meshStandardMaterial color="#40454e" roughness={0.4} metalness={0.7} />
    </mesh>
    <mesh position={[0, 0.48, 0]} castShadow>
      <cylinderGeometry args={[0.07, 0.07, 0.9, 14]} />
      <meshStandardMaterial color="#c4ccd4" roughness={0.28} metalness={0.8} />
    </mesh>
    <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.68, 0.68, 0.07, 28]} />
      <meshStandardMaterial color={WOOD_LAM} roughness={0.55} />
    </mesh>
    {([-1, 1] as const).map((side) => (
      <group
        key={side}
        position={[side * 0.98, 0, 0]}
        rotation={[0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
      >
        {[
          [-0.2, -0.2],
          [0.2, -0.2],
          [-0.2, 0.2],
          [0.2, 0.2],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.28, lz]} castShadow>
            <cylinderGeometry args={[0.025, 0.022, 0.56, 8]} />
            <meshStandardMaterial color="#363b44" roughness={0.45} metalness={0.65} />
          </mesh>
        ))}
        <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.07, 0.48]} />
          <meshStandardMaterial color={BRAND_RED} roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.88, -0.22]} rotation={[-0.1, 0, 0]} castShadow>
          <boxGeometry args={[0.52, 0.56, 0.07]} />
          <meshStandardMaterial color={BRAND_RED} roughness={0.42} />
        </mesh>
      </group>
    ))}
  </group>
);

/**
 * Large classic fast-food booth that seats 6 (3-person red vinyl bench on each side).
 */
const SixSeatBooth: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => (
  <group position={position}>
    <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.85, 0.08, 1.18]} />
      <meshStandardMaterial color={WOOD_LAM} roughness={0.52} />
    </mesh>
    {[-0.85, 0.85].map((px) => (
      <group key={px} position={[px, 0, 0]}>
        <mesh position={[0, 0.46, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.9, 12]} />
          <meshStandardMaterial color="#b4bcc6" roughness={0.3} metalness={0.78} />
        </mesh>
        <mesh position={[0, 0.025, 0]} receiveShadow>
          <boxGeometry args={[0.24, 0.05, 0.84]} />
          <meshStandardMaterial color="#3c4048" roughness={0.45} metalness={0.65} />
        </mesh>
      </group>
    ))}

    {([-1, 1] as const).map((side) => (
      <group key={side} position={[0, 0, side * 1.06]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.9, 0.48, 0.72]} />
          <meshStandardMaterial color="#2a282c" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.56, -side * 0.04]} castShadow receiveShadow>
          <boxGeometry args={[2.92, 0.18, 0.78]} />
          <meshPhysicalMaterial color={BRAND_RED} roughness={0.44} clearcoat={0.22} />
        </mesh>
        <mesh position={[0, 1.06, side * 0.28]} castShadow receiveShadow>
          <boxGeometry args={[2.92, 0.92, 0.22]} />
          <meshPhysicalMaterial color={BRAND_RED} roughness={0.44} clearcoat={0.22} />
        </mesh>
        <mesh position={[0, 1.54, side * 0.28]}>
          <boxGeometry args={[2.94, 0.07, 0.24]} />
          <meshStandardMaterial color={BRAND_GOLD} roughness={0.42} />
        </mesh>
      </group>
    ))}
  </group>
);

/**
 * Doubled Dining Area spanning X: [-9.0, 9.0], Z: [0.0, 17.2] (309.6 sq units = 2x original!).
 * Features 3 self-order kiosks in front before the counter, 6 round tables with 2 chairs each,
 * 4 large 6-seat red vinyl booths, a soda fountain bar, and a trash/tray return station.
 */
export const DiningArea: React.FC = () => {
  const floorTex = useMemo(() => createDiningTileTexture(6, 8), []);
  const kioskTex = useMemo(() => createKioskScreenTexture(), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
      kioskTex.dispose();
    };
  }, [floorTex, kioskTex]);

  return (
    <group>
      {/* Warm cream checkerboard tile floor doubled in depth (Z: 0.0 to 17.2) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 8.6]} receiveShadow>
        <planeGeometry args={[18.0, 17.2]} />
        <meshStandardMaterial map={floorTex} roughness={0.58} />
      </mesh>

      {/* --- 3 SELF-ORDER KIOSKS IN FRONT BEFORE THE COUNTER --- */}
      <OrderKiosk position={[-1.4, 0, 6.2]} rotationY={0.08} screenTex={kioskTex} />
      <OrderKiosk position={[0.45, 0, 6.2]} rotationY={-0.08} screenTex={kioskTex} />
      <OrderKiosk position={[-0.45, 0, 11.4]} rotationY={0} screenTex={kioskTex} />

      {/* --- 6 ROUND TABLES WITH 2 CHAIRS EACH (left & center-left dining zone) --- */}
      <RoundTableSet position={[-6.0, 0, 2.75]} />
      <RoundTableSet position={[-6.0, 0, 5.75]} />
      <RoundTableSet position={[-6.0, 0, 8.75]} />
      <RoundTableSet position={[-6.0, 0, 11.75]} />
      <RoundTableSet position={[-3.35, 0, 13.8]} />
      <RoundTableSet position={[-6.0, 0, 14.75]} />

      {/* --- 4 LARGE 6-SEAT BOOTHS (right wall dining wing) --- */}
      <SixSeatBooth position={[5.65, 0, 2.7]} />
      <SixSeatBooth position={[5.65, 0, 6.35]} />
      <SixSeatBooth position={[5.65, 0, 10.0]} />
      <SixSeatBooth position={[5.65, 0, 13.65]} />

      {/* Self-serve soda fountain drink bar tucked along far-left wall */}
      <group position={[-8.25, 0, 7.2]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.04, 0.95]} />
          <meshStandardMaterial color={BRAND_RED} roughness={0.48} />
        </mesh>
        <mesh position={[0, 1.06, 0]} castShadow>
          <boxGeometry args={[3.48, 0.08, 1.02]} />
          <meshStandardMaterial color="#cfd5dc" roughness={0.32} metalness={0.5} />
        </mesh>
        <mesh position={[-0.5, 1.48, -0.15]} castShadow>
          <boxGeometry args={[1.2, 0.78, 0.54]} />
          <meshStandardMaterial color="#252930" roughness={0.38} metalness={0.4} />
        </mesh>
        <mesh position={[-0.5, 1.72, 0.13]}>
          <boxGeometry args={[1.08, 0.18, 0.03]} />
          <meshBasicMaterial color="#e02424" toneMapped={false} />
        </mesh>
        <mesh position={[0.9, 1.24, -0.1]}>
          <cylinderGeometry args={[0.1, 0.08, 0.34, 14]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.4} />
        </mesh>
      </group>

      {/* Trash & tray return station near the front entrance */}
      <group position={[2.25, 0, 15.6]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 1.12, 0.85]} />
          <meshStandardMaterial color="#3b3532" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.96, 0.44]}>
          <boxGeometry args={[0.72, 0.24, 0.04]} />
          <meshStandardMaterial color="#181a1f" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[1.14, 0.06, 0.88]} />
          <meshStandardMaterial color={BRAND_RED} roughness={0.48} />
        </mesh>
      </group>
    </group>
  );
};
