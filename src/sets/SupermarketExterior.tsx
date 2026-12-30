import React, { useEffect, useMemo } from 'react';
import { PickupTruck, SedanCar, SportsCar } from '../vehicles';
import { SupermarketSpark } from './supermarket/SupermarketFixtures';
import {
  createAsphaltTexture,
  createStoreFacadeSignTexture,
} from './supermarket/textures';

export interface SupermarketExteriorProps {
  showVehicles?: boolean;
}

const FacadeSign: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  text: string;
  bgHex?: string;
  textHex?: string;
  subtext?: string;
}> = ({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  text,
  bgHex = 'transparent',
  textHex = '#ffffff',
  subtext,
}) => {
  const tex = useMemo(
    () => createStoreFacadeSignTexture(text, bgHex, textHex, subtext),
    [text, bgHex, textHex, subtext],
  );
  useEffect(() => {
    return () => tex.dispose();
  }, [tex]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} transparent={bgHex === 'transparent'} />
    </mesh>
  );
};

const ParkingLightPole: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => (
  <group position={position}>
    <mesh position={[0, 0.35, 0]}>
      <cylinderGeometry args={[0.26, 0.3, 0.7, 10]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
    </mesh>
    <mesh position={[0, 4.4, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.13, 8.2, 10]} />
      <meshStandardMaterial color="#374151" metalness={0.5} roughness={0.45} />
    </mesh>
    <mesh position={[0, 8.5, 0]}>
      <boxGeometry args={[1.4, 0.14, 0.42]} />
      <meshStandardMaterial color="#1f2937" roughness={0.5} />
    </mesh>
    <mesh position={[0, 8.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[1.25, 0.3]} />
      <meshStandardMaterial
        color="#fffbeb"
        emissive="#fef08a"
        emissiveIntensity={0.65}
      />
    </mesh>
  </group>
);

const StylizedTree: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.35, 0]} castShadow>
      <cylinderGeometry args={[0.18, 0.28, 2.7, 8]} />
      <meshStandardMaterial color="#6b4a2e" roughness={0.9} />
    </mesh>
    <mesh position={[0, 3.2, 0]} castShadow>
      <dodecahedronGeometry args={[1.55, 1]} />
      <meshStandardMaterial color="#3b7a44" roughness={0.85} />
    </mesh>
    <mesh position={[0.55, 2.7, 0.45]} castShadow>
      <dodecahedronGeometry args={[1.0, 1]} />
      <meshStandardMaterial color="#4b9152" roughness={0.85} />
    </mesh>
  </group>
);

/**
 * Walmart-inspired big-box supercenter exterior featuring:
 * - Wide two-tone light gray & slate stucco facade
 * - Signature royal blue fascia band with golden-yellow trim & glowing 3D Spark emblem
 * - Twin protruding vestibule entrance portals (GROCERY & HOME & TECH)
 * - Side PICKUP covered awning bay
 * - Asphalt parking lot with stalls, crosswalk, light poles, trees & parked smooth vehicles
 * - Roadside Supermart pylon sign (pole terminating cleanly below the sign box)
 */
export const SupermarketExterior: React.FC<SupermarketExteriorProps> = ({
  showVehicles = true,
}) => {
  const asphaltTex = useMemo(() => createAsphaltTexture(14, 12), []);
  useEffect(() => {
    return () => asphaltTex.dispose();
  }, [asphaltTex]);

  return (
    <group>
      {/* Daylight sky lighting */}
      <color attach="background" args={['#b8dcf7']} />
      <ambientLight intensity={0.65} color="#f0f7ff" />
      <hemisphereLight args={['#e0f2fe', '#64748b', 0.55]} />
      <directionalLight
        position={[28, 38, 32]}
        intensity={1.35}
        color="#fff9eb"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-38}
        shadow-camera-right={38}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-camera-near={2}
        shadow-camera-far={110}
      />

      {/* Outer grass ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 12]} receiveShadow>
        <planeGeometry args={[130, 110]} />
        <meshStandardMaterial color="#659b56" roughness={0.95} />
      </mesh>

      {/* Asphalt parking lot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 22]} receiveShadow>
        <planeGeometry args={[76, 46]} />
        <meshStandardMaterial map={asphaltTex} roughness={0.9} />
      </mesh>

      {/* Concrete storefront sidewalk apron */}
      <mesh position={[0, 0.1, 12.2]} receiveShadow>
        <boxGeometry args={[40, 0.2, 5.2]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.85} />
      </mesh>

      {/* --- MAIN SUPERCENTER BUILDING (36m × 18m × 8.2m) --- */}
      <group position={[0, 0, 0]}>
        {/* Main stucco box */}
        <mesh position={[0, 4.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[36, 8.2, 18]} />
          <meshStandardMaterial color="#d8dde3" roughness={0.82} />
        </mesh>
        {/* Lower slate stone base band */}
        <mesh position={[0, 0.9, 9.04]}>
          <boxGeometry args={[36.1, 1.8, 0.14]} />
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        </mesh>
        {/* Signature royal blue upper fascia band */}
        <mesh position={[0, 7.1, 9.08]} castShadow>
          <boxGeometry args={[36.3, 2.2, 0.28]} />
          <meshStandardMaterial color="#0071ce" roughness={0.48} />
        </mesh>
        {/* Thin golden-yellow accent bar beneath blue fascia */}
        <mesh position={[0, 5.95, 9.1]}>
          <boxGeometry args={[36.25, 0.2, 0.26]} />
          <meshStandardMaterial color="#ffc220" roughness={0.4} />
        </mesh>
        {/* Raised central parapet crown */}
        <mesh position={[0, 8.85, 8.6]} castShadow>
          <boxGeometry args={[15.5, 1.4, 1.4]} />
          <meshStandardMaterial color="#0071ce" roughness={0.45} />
        </mesh>
        {/* Main SUPERMART brand sign + glowing Spark */}
        <FacadeSign
          position={[-0.9, 8.85, 9.33]}
          width={10.2}
          height={1.32}
          text="SUPERMART"
          bgHex="transparent"
        />
        <SupermarketSpark position={[5.6, 8.85, 9.38]} scale={0.78} />

        {/* Flanking side text signs on blue fascia */}
        <FacadeSign
          position={[-12.2, 7.1, 9.25]}
          width={7.4}
          height={1.3}
          text="MARKET"
          bgHex="transparent"
          textHex="#e0f2fe"
        />
        <FacadeSign
          position={[12.2, 7.1, 9.25]}
          width={7.4}
          height={1.3}
          text="PHARMACY"
          bgHex="transparent"
          textHex="#e0f2fe"
        />

        {/* Twin protruding entrance vestibule portals */}
        {[-8.8, 8.8].map((px, i) => (
          <group key={px} position={[px, 0, 9.8]}>
            {/* Vestibule box */}
            <mesh position={[0, 2.7, 0]} castShadow receiveShadow>
              <boxGeometry args={[7.2, 5.4, 2.2]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
            </mesh>
            {/* Blue canopy header */}
            <mesh position={[0, 4.9, 0.35]} castShadow>
              <boxGeometry args={[7.8, 1.25, 2.8]} />
              <meshStandardMaterial color="#0071ce" roughness={0.45} />
            </mesh>
            {/* Yellow trim stripe */}
            <mesh position={[0, 4.22, 1.72]}>
              <boxGeometry args={[7.8, 0.16, 0.12]} />
              <meshStandardMaterial color="#ffc220" roughness={0.4} />
            </mesh>
            {/* Entrance label */}
            <FacadeSign
              position={[0, 4.92, 1.78]}
              width={6.6}
              height={0.95}
              text={i === 0 ? 'GROCERY' : 'HOME & TECH'}
              bgHex="transparent"
            />
            {/* Tall glass automatic sliding doors */}
            <mesh position={[0, 1.8, 1.12]}>
              <boxGeometry args={[5.4, 3.6, 0.08]} />
              <meshStandardMaterial
                color="#38bdf8"
                roughness={0.12}
                metalness={0.45}
                transparent
                opacity={0.78}
              />
            </mesh>
            {/* Center aluminum door mullions */}
            {[-2.7, -1.35, 0, 1.35, 2.7].map((mx) => (
              <mesh key={mx} position={[mx, 1.8, 1.16]}>
                <boxGeometry args={[0.09, 3.65, 0.1]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.3} />
              </mesh>
            ))}
            {/* Yellow safety bollards in front of doors */}
            {[-3.0, -1.6, 1.6, 3.0].map((bx) => (
              <mesh key={bx} position={[bx, 0.65, 2.15]} castShadow>
                <cylinderGeometry args={[0.1, 0.1, 1.1, 12]} />
                <meshStandardMaterial color="#ffc220" roughness={0.45} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Side "PICKUP" awning canopy on right wing (+X) */}
        <group position={[18.2, 0, 2.5]}>
          <mesh position={[1.8, 3.6, 0]} castShadow>
            <boxGeometry args={[4.2, 0.7, 9.4]} />
            <meshStandardMaterial color="#0071ce" roughness={0.45} />
          </mesh>
          <FacadeSign
            position={[3.88, 3.6, 0]}
            rotation={[0, Math.PI / 2, 0]}
            width={6.8}
            height={0.56}
            text="PICKUP"
            bgHex="#f97316"
            textHex="#ffffff"
          />
          {[-3.6, 0, 3.6].map((pz) => (
            <mesh key={pz} position={[3.4, 1.8, pz]} castShadow>
              <cylinderGeometry args={[0.12, 0.12, 3.6, 10]} />
              <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} />
            </mesh>
          ))}
        </group>

        {/* Blue side perimeter fascia along right & left walls */}
        <mesh position={[18.08, 7.1, 0]}>
          <boxGeometry args={[0.2, 2.2, 18.2]} />
          <meshStandardMaterial color="#0071ce" roughness={0.48} />
        </mesh>
        <mesh position={[-18.08, 7.1, 0]}>
          <boxGeometry args={[0.2, 2.2, 18.2]} />
          <meshStandardMaterial color="#0071ce" roughness={0.48} />
        </mesh>
      </group>

      {/* --- PARKING LOT STRIPING, CROSSWALKS & LIGHTS --- */}
      {/* Crosswalk stripes in front of both entrances */}
      {[-8.8, 8.8].map((cx) =>
        [-2.0, -1.0, 0, 1.0, 2.0].map((dx) => (
          <mesh
            key={`${cx}-${dx}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[cx + dx, 0.015, 16.5]}
          >
            <planeGeometry args={[0.55, 2.6]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        )),
      )}

      {/* White parking stall divider lines */}
      {[-22, -18.5, -15, -11.5, -8, -4.5, 4.5, 8, 11.5, 15, 18.5, 22].map((sx) => (
        <mesh
          key={`row1-${sx}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[sx, 0.012, 25.5]}
        >
          <planeGeometry args={[0.14, 5.4]} />
          <meshBasicMaterial color="#f1f5f9" />
        </mesh>
      ))}
      {/* Center horizontal stall stop line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-13.25, 0.012, 28.2]}>
        <planeGeometry args={[17.8, 0.14]} />
        <meshBasicMaterial color="#f1f5f9" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[13.25, 0.012, 28.2]}>
        <planeGeometry args={[17.8, 0.14]} />
        <meshBasicMaterial color="#f1f5f9" />
      </mesh>

      {/* Light poles */}
      <ParkingLightPole position={[-20, 0, 28.2]} />
      <ParkingLightPole position={[20, 0, 28.2]} />

      {/* Perimeter landscaping trees */}
      <StylizedTree position={[-25, 0, 14]} scale={1.15} />
      <StylizedTree position={[-27, 0, 24]} scale={1.0} />
      <StylizedTree position={[26, 0, 13]} scale={1.1} />
      <StylizedTree position={[28, 0, 23]} scale={1.0} />

      {/* --- ROADSIDE PYLON SIGN (pole stops cleanly below sign box) --- */}
      <group position={[23.5, 0, 35.5]}>
        <mesh position={[0, 4.1, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.38, 8.2, 14]} />
          <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.4} />
        </mesh>
        {/* Sign box sits from Y = 8.2 to 11.4 */}
        <mesh position={[0, 9.8, 0]} castShadow>
          <boxGeometry args={[5.8, 3.2, 0.65]} />
          <meshStandardMaterial color="#0071ce" roughness={0.42} />
        </mesh>
        <mesh position={[0, 8.15, 0]}>
          <boxGeometry args={[5.9, 0.2, 0.72]} />
          <meshStandardMaterial color="#ffc220" roughness={0.4} />
        </mesh>
        <SupermarketSpark position={[0, 10.45, 0.36]} scale={0.52} />
        <FacadeSign
          position={[0, 9.0, 0.35]}
          width={5.4}
          height={1.1}
          text="SUPERMART"
          bgHex="transparent"
        />
        <SupermarketSpark
          position={[0, 10.45, -0.36]}
          rotation={[0, Math.PI, 0]}
          scale={0.52}
        />
        <FacadeSign
          position={[0, 9.0, -0.35]}
          rotation={[0, Math.PI, 0]}
          width={5.4}
          height={1.1}
          text="SUPERMART"
          bgHex="transparent"
        />
      </group>

      {/* --- PARKED VEHICLES --- */}
      {showVehicles && (
        <>
          <PickupTruck position={[-13.2, 0, 25.4]} rotation={[0, Math.PI, 0]} scale={0.95} paintColor="#1d4ed8" />
          <SedanCar position={[-6.2, 0, 25.4]} rotation={[0, Math.PI, 0]} scale={0.95} paintColor="#e2e8f0" />
          <SportsCar position={[9.8, 0, 25.4]} rotation={[0, Math.PI, 0]} scale={0.95} paintColor="#dc2626" />
          <PickupTruck position={[16.8, 0, 25.4]} rotation={[0, Math.PI, 0]} scale={0.95} paintColor="#475569" />
        </>
      )}
    </group>
  );
};
