import React, { useEffect, useMemo } from 'react';
import { PickupTruck, SedanCar, SportsCar } from '../vehicles';
import { createMenuBoardTexture } from './burger/textures';

const MCD_RED = '#c81c22';
const MCD_GOLD = '#ffbc0d';
const CHARCOAL = '#32363e';
const STONE_CREAM = '#d8d0c4';
const WOOD_SLAT = '#9c6b42';

/**
 * Iconic stylized 3D Golden Arches emblem ("M") built from two smooth parabolic torus arcs.
 */
const GoldenArches: React.FC<{
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
    {([-0.52, 0.52] as const).map((x) => (
      <mesh key={x} position={[x, 0, 0]} scale={[0.52, 1.38, 0.24]} castShadow>
        <torusGeometry args={[1.0, 0.24, 16, 36, Math.PI]} />
        <meshStandardMaterial
          color={MCD_GOLD}
          emissive={MCD_GOLD}
          emissiveIntensity={0.42}
          roughness={0.22}
          metalness={0.18}
        />
      </mesh>
    ))}
  </group>
);

/**
 * Stylized leafy parking-lot shade tree.
 */
const LotTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.8, 0]} castShadow>
      <cylinderGeometry args={[0.24, 0.34, 3.6, 10]} />
      <meshStandardMaterial color="#6e4b32" roughness={0.9} />
    </mesh>
    <mesh position={[0, 4.3, 0]} scale={[1.7, 1.5, 1.7]} castShadow>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#4e8f48" roughness={0.82} flatShading />
    </mesh>
  </group>
);

export interface BurgerRestaurantExteriorProps {
  /** Whether to show our vehicles parked in the lot and drive-thru lane (default: true) */
  showVehicles?: boolean;
}

/**
 * Modern McDonald's-inspired exterior matching the doubled BurgerRestaurantSet
 * footprint (18.6 x 27.6). Features signature red/charcoal/wood-slat facade,
 * glowing Golden Arches emblem & pylon sign, golden eyebrow accent bar,
 * floor-to-ceiling tinted dining windows, entrance canopy, drive-thru lane with
 * menu board & pickup windows, parking lot, and parked vehicles.
 */
export const BurgerRestaurantExterior: React.FC<BurgerRestaurantExteriorProps> = ({
  showVehicles = true,
}) => {
  const driveThruTex = useMemo(() => createMenuBoardTexture('combos'), []);

  useEffect(() => {
    return () => {
      driveThruTex.dispose();
    };
  }, [driveThruTex]);

  const bldgW = 18.6;
  const bldgD = 27.4;
  const bldgH = 5.4;
  const bldgCenterZ = 0.0;

  return (
    <group>
      {/* Sunny blue suburban sky */}
      <color attach="background" args={['#b2d7f5']} />
      <fog attach="fog" args={['#cde4f7', 58, 138]} />

      {/* Bright sunny afternoon lighting rig */}
      <hemisphereLight args={['#eef6ff', '#5c626c', 1.15]} />
      <ambientLight color="#fff6ea" intensity={0.28} />
      <directionalLight
        position={[-26, 32, 30]}
        color="#ffeac8"
        intensity={1.95}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-near={4}
        shadow-camera-far={96}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[22, 16, -20]} color="#cbe2ff" intensity={0.55} />

      {/* Wide asphalt parking lot & drive-thru pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial color="#4a4f57" roughness={0.94} />
      </mesh>

      {/* Lush grassy perimeter berm framing the lot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -24]} receiveShadow>
        <planeGeometry args={[140, 20]} />
        <meshStandardMaterial color="#67a34d" roughness={0.95} />
      </mesh>

      {/* Concrete pedestrian curb apron wrapping tightly around the restaurant */}
      <mesh position={[0, 0.08, bldgCenterZ + 0.6]} receiveShadow>
        <boxGeometry args={[bldgW + 3.4, 0.16, bldgD + 4.4]} />
        <meshStandardMaterial color="#cbc6be" roughness={0.88} />
      </mesh>

      {/* --- MAIN MODERN McDONALD'S-INSPIRED RESTAURANT BUILDING --- */}
      <group position={[0, 0.16, bldgCenterZ]}>
        {/* Main charcoal & warm stone cladding building box */}
        <mesh position={[0, bldgH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[bldgW, bldgH, bldgD]} />
          <meshStandardMaterial color={CHARCOAL} roughness={0.68} />
        </mesh>

        {/* Warm stone-tan lower wainscoting base wrapping dining wing */}
        <mesh position={[0, 1.0, bldgD / 2 + 0.06]} castShadow receiveShadow>
          <boxGeometry args={[bldgW + 0.12, 2.0, 0.14]} />
          <meshStandardMaterial color={STONE_CREAM} roughness={0.82} />
        </mesh>
        <mesh position={[bldgW / 2 + 0.06, 1.0, 2.5]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 2.0, bldgD - 5.0]} />
          <meshStandardMaterial color={STONE_CREAM} roughness={0.82} />
        </mesh>

        {/* Bold signature McDonald's RED parapet roofline band wrapping all 4 sides */}
        <mesh position={[0, bldgH + 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[bldgW + 0.45, 0.88, bldgD + 0.45]} />
          <meshStandardMaterial color={MCD_RED} roughness={0.42} />
        </mesh>
        {/* Flat dark commercial membrane roof top */}
        <mesh position={[0, bldgH + 0.88, 0]} receiveShadow>
          <boxGeometry args={[bldgW + 0.1, 0.08, bldgD + 0.1]} />
          <meshStandardMaterial color="#595f68" roughness={0.85} />
        </mesh>

        {/* Signature sweeping glowing GOLDEN YELLOW eyebrow accent bar across front & right */}
        <mesh position={[0, bldgH - 0.12, bldgD / 2 + 0.34]}>
          <boxGeometry args={[bldgW + 0.72, 0.24, 0.32]} />
          <meshBasicMaterial color={MCD_GOLD} toneMapped={false} />
        </mesh>
        <mesh position={[bldgW / 2 + 0.34, bldgH - 0.12, 0]}>
          <boxGeometry args={[0.32, 0.24, bldgD + 0.72]} />
          <meshBasicMaterial color={MCD_GOLD} toneMapped={false} />
        </mesh>

        {/* Iconic taller wooden-slat & charcoal FRONT ENTRANCE TOWER */}
        <group position={[0, 0, bldgD / 2 + 0.2]}>
          <mesh position={[0, 3.65, 0.25]} castShadow receiveShadow>
            <boxGeometry args={[6.4, 7.3, 1.3]} />
            <meshStandardMaterial color={WOOD_SLAT} roughness={0.72} />
          </mesh>
          {/* Red upper crown frame on entrance tower */}
          <mesh position={[0, 7.0, 0.28]} castShadow>
            <boxGeometry args={[6.7, 0.72, 1.48]} />
            <meshStandardMaterial color={MCD_RED} roughness={0.42} />
          </mesh>
          {/* Glowing iconic GOLDEN ARCHES emblem mounted proudly on front facade */}
          <GoldenArches position={[0, 4.35, 0.98]} scale={1.15} />

          {/* Cantilevered entrance vestibule canopy */}
          <mesh position={[0, 3.05, 1.85]} castShadow receiveShadow>
            <boxGeometry args={[6.6, 0.32, 2.4]} />
            <meshStandardMaterial color={CHARCOAL} roughness={0.5} />
          </mesh>
          <mesh position={[0, 3.05, 3.08]}>
            <boxGeometry args={[6.68, 0.14, 0.1]} />
            <meshBasicMaterial color={MCD_GOLD} toneMapped={false} />
          </mesh>

          {/* Automatic double glass entrance doors */}
          <mesh position={[0, 1.45, 0.92]}>
            <boxGeometry args={[3.4, 2.9, 0.1]} />
            <meshPhysicalMaterial
              color="#79a3c4"
              roughness={0.08}
              metalness={0.2}
              clearcoat={1.0}
            />
          </mesh>
          {/* Vertical center door divider & push handles */}
          <mesh position={[0, 1.45, 0.98]}>
            <boxGeometry args={[0.1, 2.9, 0.08]} />
            <meshStandardMaterial color="#cfd6de" roughness={0.3} metalness={0.8} />
          </mesh>
          {[-0.25, 0.25].map((hx) => (
            <mesh key={hx} position={[hx, 1.35, 1.02]}>
              <boxGeometry args={[0.06, 0.72, 0.06]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.25} metalness={0.85} />
            </mesh>
          ))}
        </group>

        {/* Huge floor-to-ceiling tinted dining room curtain-wall windows (front left & right) */}
        {[-6.1, 6.1].map((wx) => (
          <group key={wx} position={[wx, 2.45, bldgD / 2 + 0.14]}>
            <mesh>
              <planeGeometry args={[4.6, 3.8]} />
              <meshPhysicalMaterial
                color="#5f86a8"
                roughness={0.08}
                metalness={0.25}
                clearcoat={1.0}
              />
            </mesh>
            {/* Warm diagonal glass glare */}
            <mesh position={[-0.7, 0.6, 0.02]} rotation={[0, 0, -0.62]}>
              <planeGeometry args={[2.8, 0.28]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.26} />
            </mesh>
            {/* Vertical window mullions */}
            {[-1.5, 0, 1.5].map((mx) => (
              <mesh key={mx} position={[mx, 0, 0.04]}>
                <boxGeometry args={[0.1, 3.9, 0.08]} />
                <meshStandardMaterial color="#1f2328" roughness={0.5} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Side dining room curtain-wall windows (+X right wall) */}
        {[8.2, 1.8, -4.6].map((wz) => (
          <group key={wz} position={[bldgW / 2 + 0.14, 2.45, wz]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <planeGeometry args={[4.8, 3.6]} />
              <meshPhysicalMaterial color="#5f86a8" roughness={0.08} metalness={0.25} clearcoat={1.0} />
            </mesh>
            {[-1.6, 0, 1.6].map((mx) => (
              <mesh key={mx} position={[mx, 0, 0.04]}>
                <boxGeometry args={[0.1, 3.7, 0.08]} />
                <meshStandardMaterial color="#1f2328" roughness={0.5} />
              </mesh>
            ))}
          </group>
        ))}

        {/* --- LEFT-SIDE DRIVE-THRU WINDOWS & CANOPIES (-X wall) --- */}
        {[-3.2, 2.8].map((dz, idx) => (
          <group key={dz} position={[-bldgW / 2 - 0.12, 0, dz]} rotation={[0, -Math.PI / 2, 0]}>
            {/* Order/Pay & Pickup glass sliding windows */}
            <mesh position={[0, 1.65, 0.04]}>
              <boxGeometry args={[2.1, 1.45, 0.12]} />
              <meshPhysicalMaterial color="#7da3c4" roughness={0.08} clearcoat={1.0} />
            </mesh>
            {/* Small protruding red rain awning over each drive-thru window */}
            <mesh position={[0, 2.65, 0.65]} castShadow>
              <boxGeometry args={[2.6, 0.2, 1.25]} />
              <meshStandardMaterial color={idx === 0 ? MCD_RED : CHARCOAL} roughness={0.45} />
            </mesh>
          </group>
        ))}
      </group>

      {/* --- DRIVE-THRU LANE, MENU BOARD & CLEARANCE BAR (left side: X ≈ -13.2) --- */}
      <group position={[-13.8, 0, -9.8]}>
        {/* Digital Drive-Thru Menu Board */}
        <mesh position={[-1.4, 1.55, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <boxGeometry args={[2.8, 2.1, 0.28]} />
          <meshStandardMaterial color="#1e2228" roughness={0.45} />
        </mesh>
        <mesh position={[-1.24, 1.58, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[2.56, 1.6]} />
          <meshBasicMaterial map={driveThruTex} toneMapped={false} />
        </mesh>
        {/* Overhead Drive-Thru red/gold canopy & clearance bar */}
        <mesh position={[0, 3.6, 0]} castShadow>
          <boxGeometry args={[3.4, 0.24, 1.4]} />
          <meshStandardMaterial color={MCD_RED} roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.95, 2.8]}>
          <boxGeometry args={[3.4, 0.22, 0.22]} />
          <meshStandardMaterial color={MCD_GOLD} roughness={0.4} />
        </mesh>
      </group>

      {/* --- TALL ROADSIDE GOLDEN ARCHES PYLON SIGN (front-right corner) --- */}
      <group position={[15.2, 0, 20.4]}>
        <mesh position={[0, 3.95, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.48, 7.9, 14]} />
          <meshStandardMaterial color="#3c424b" roughness={0.45} metalness={0.5} />
        </mesh>
        {/* Red backlit sign box */}
        <mesh position={[0, 9.6, 0]} castShadow>
          <boxGeometry args={[4.4, 3.4, 0.72]} />
          <meshStandardMaterial color={MCD_RED} roughness={0.38} />
        </mesh>
        {/* Double-sided glowing Golden Arches on pylon */}
        <GoldenArches position={[0, 8.6, 0.4]} scale={1.15} />
        <GoldenArches position={[0, 8.6, -0.4]} rotationY={Math.PI} scale={1.15} />
      </group>

      {/* --- PAINTED PARKING LOT STALLS (front & right side) --- */}
      {[-11.5, -8.0, -4.5, 4.5, 8.0, 11.5].map((sx) => (
        <mesh key={sx} rotation={[-Math.PI / 2, 0, 0]} position={[sx, 0.015, 22.8]}>
          <planeGeometry args={[0.16, 5.2]} />
          <meshStandardMaterial color="#f0ebe0" roughness={0.85} />
        </mesh>
      ))}

      {/* Optional parked vehicles (using our smooth sculpted models!) */}
      {showVehicles && (
        <>
          <PickupTruck position={[6.25, 0, 22.8]} rotation={[0, Math.PI, 0]} headlightsOn />
          <SedanCar position={[-6.25, 0, 22.8]} rotation={[0, Math.PI, 0]} headlightsOn />
          <SportsCar position={[-13.6, 0, 2.5]} rotation={[0, 0, 0]} headlightsOn />
        </>
      )}

      {/* Framing trees & puffy sky clouds */}
      <LotTree position={[-19.5, 0, 14.5]} scale={1.2} />
      <LotTree position={[17.8, 0, 12.2]} scale={1.15} />
      <LotTree position={[18.2, 0, -10.5]} scale={1.25} />
      <LotTree position={[-19.0, 0, -14.0]} scale={1.15} />

      {[
        [-18, 22, -32, 1.8],
        [14, 24, -36, 2.1],
        [2, 20, -34, 1.4],
      ].map(([cx, cy, cz, s], idx) => (
        <group key={idx} position={[cx, cy, cz]} scale={s}>
          <mesh>
            <sphereGeometry args={[1.5, 16, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-1.4, -0.25, 0.1]}>
            <sphereGeometry args={[1.1, 14, 10]} />
            <meshBasicMaterial color="#f8fbff" />
          </mesh>
          <mesh position={[1.4, -0.2, -0.1]}>
            <sphereGeometry args={[1.2, 14, 10]} />
            <meshBasicMaterial color="#f8fbff" />
          </mesh>
        </group>
      ))}
    </group>
  );
};
