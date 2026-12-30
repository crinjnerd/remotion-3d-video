import React, { useEffect, useMemo } from 'react';
import {
  GondolaAisle,
  ProduceStand,
  RefrigeratedCase,
  SelfCheckoutPod,
  ShoppingCart,
  SupermarketSpark,
  CheckoutLane,
} from './supermarket/SupermarketFixtures';
import {
  createDepartmentSignTexture,
  createPolishedConcreteTexture,
} from './supermarket/textures';

const HangingBanner: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  bgHex: string;
  accentHex?: string;
  width?: number;
}> = ({
  position,
  rotation = [0, 0, 0],
  title,
  bgHex,
  accentHex = '#ffc220',
  width = 4.6,
}) => {
  const tex = useMemo(
    () => createDepartmentSignTexture(title, bgHex, accentHex),
    [title, bgHex, accentHex],
  );
  useEffect(() => {
    return () => tex.dispose();
  }, [tex]);

  return (
    <group position={position} rotation={rotation}>
      {/* Suspension rods */}
      {[-width * 0.38, width * 0.38].map((rx) => (
        <mesh key={rx} position={[rx, 1.0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.3, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      <mesh castShadow>
        <boxGeometry args={[width, 1.12, 0.1]} />
        <meshStandardMaterial color={bgHex} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[width - 0.1, 1.04]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      <mesh position={[0, 0, -0.055]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width - 0.1, 1.04]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/**
 * Walmart-inspired big-box supermarket interior featuring:
 * - Light-gray polished concrete floor & bright industrial LED high-bay lights
 * - Royal blue perimeter stripe & golden spark emblem
 * - 4 stocked double-sided gondola aisles with endcaps & aisle blade signs
 * - Fresh Produce wing on the left & Bakery corner on back-left
 * - Illuminated Dairy & Frozen glass-door wall cases across the back
 * - Electronics display wall on the right
 * - Front-end staffed checkout lanes, self-checkout pods & shopping carts
 */
export const SupermarketSet: React.FC = () => {
  const floorTex = useMemo(() => createPolishedConcreteTexture(12, 9), []);
  useEffect(() => {
    return () => floorTex.dispose();
  }, [floorTex]);

  return (
    <group>
      {/* Bright supercenter interior lighting */}
      <ambientLight intensity={0.75} color="#f5f8fc" />
      <hemisphereLight args={['#ffffff', '#cbd5e1', 0.6]} />
      <directionalLight
        position={[8, 16, 12]}
        intensity={1.1}
        color="#fffaf0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={45}
      />
      <pointLight position={[0, 5.2, -2]} intensity={0.65} color="#f0f9ff" distance={26} />
      <pointLight position={[-10, 4.8, 0]} intensity={0.45} color="#fff7ed" distance={18} />
      <pointLight position={[10, 4.8, -1]} intensity={0.45} color="#eff6ff" distance={18} />

      {/* Polished concrete floor (30m wide × 22m deep) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 22]} />
        <meshStandardMaterial map={floorTex} roughness={0.35} metalness={0.08} />
      </mesh>

      {/* Subtle blue Action Alley accent guide strip near front end */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 4.2]}>
        <planeGeometry args={[28, 0.14]} />
        <meshStandardMaterial color="#0071ce" roughness={0.4} />
      </mesh>

      {/* Back wall (Z = -11) */}
      <mesh position={[0, 3.0, -11]} receiveShadow>
        <boxGeometry args={[30, 6.0, 0.3]} />
        <meshStandardMaterial color="#eef2f6" roughness={0.85} />
      </mesh>
      {/* Signature Walmart-style royal blue perimeter band */}
      <mesh position={[0, 4.85, -10.82]}>
        <boxGeometry args={[29.8, 1.4, 0.08]} />
        <meshStandardMaterial color="#0071ce" roughness={0.5} />
      </mesh>
      <mesh position={[0, 4.1, -10.8]}>
        <boxGeometry args={[29.8, 0.14, 0.1]} />
        <meshStandardMaterial color="#ffc220" roughness={0.45} />
      </mesh>
      {/* Large wall spark emblem on center back wall */}
      <SupermarketSpark position={[0, 4.9, -10.72]} scale={0.62} />

      {/* Left wall (X = -15) */}
      <mesh position={[-15, 3.0, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.0, 22]} />
        <meshStandardMaterial color="#eef2f6" roughness={0.85} />
      </mesh>
      <mesh position={[-14.82, 4.85, 0]}>
        <boxGeometry args={[0.08, 1.4, 21.8]} />
        <meshStandardMaterial color="#2f6f44" roughness={0.55} />
      </mesh>
      {/* Produce warm wood-slat accent backing */}
      <mesh position={[-14.8, 2.1, -1.5]}>
        <boxGeometry args={[0.08, 4.0, 10.5]} />
        <meshStandardMaterial color="#8c6239" roughness={0.8} />
      </mesh>

      {/* Right wall (X = +15) */}
      <mesh position={[15, 3.0, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.0, 22]} />
        <meshStandardMaterial color="#eef2f6" roughness={0.85} />
      </mesh>
      <mesh position={[14.82, 4.85, 0]}>
        <boxGeometry args={[0.08, 1.4, 21.8]} />
        <meshStandardMaterial color="#0071ce" roughness={0.5} />
      </mesh>

      {/* Exposed ceiling trusses & LED high-bay strip lights */}
      {[-8, -3, 2, 7].map((tz) => (
        <group key={tz} position={[0, 5.85, tz]}>
          <mesh>
            <boxGeometry args={[29.8, 0.22, 0.18]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.6} />
          </mesh>
          {[-10, -4, 4, 10].map((lx) => (
            <mesh key={lx} position={[lx, -0.25, 0]}>
              <boxGeometry args={[3.2, 0.08, 0.34]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#f0f9ff"
                emissiveIntensity={1.2}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* --- BACK WALL: BAKERY, DAIRY & FROZEN --- */}
      <group position={[-11.2, 0, -9.5]}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.8, 1.1, 1.25]} />
          <meshStandardMaterial color="#7c5230" roughness={0.78} />
        </mesh>
        <mesh position={[0, 1.14, 0]}>
          <boxGeometry args={[5.9, 0.08, 1.32]} />
          <meshStandardMaterial color="#f5e6d3" roughness={0.5} />
        </mesh>
        {/* Bakery glass display top */}
        <mesh position={[0, 1.42, 0.1]}>
          <boxGeometry args={[5.4, 0.48, 0.95]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.28} roughness={0.1} />
        </mesh>
      </group>
      <HangingBanner position={[-11.2, 4.45, -8.5]} title="BAKERY" bgHex="#92400e" width={4.2} />

      <RefrigeratedCase position={[-3.0, 0, -10.2]} width={8.6} labelColor="#0284c7" />
      <HangingBanner position={[-3.0, 4.45, -8.8]} title="DAIRY" bgHex="#0071ce" width={4.2} />

      <RefrigeratedCase position={[6.8, 0, -10.2]} width={8.6} labelColor="#0369a1" />
      <HangingBanner position={[6.8, 4.45, -8.8]} title="FROZEN" bgHex="#0369a1" width={4.2} />

      {/* --- LEFT WING: PRODUCE --- */}
      <ProduceStand position={[-11.6, 0, -3.5]} rotation={[0, Math.PI / 2, 0]} variant="apples" />
      <ProduceStand position={[-11.6, 0, 0.2]} rotation={[0, Math.PI / 2, 0]} variant="citrus" />
      <ProduceStand position={[-11.6, 0, 3.8]} rotation={[0, Math.PI / 2, 0]} variant="greens" />
      <HangingBanner
        position={[-11.4, 4.4, 0.2]}
        rotation={[0, Math.PI / 2, 0]}
        title="PRODUCE"
        bgHex="#2f6f44"
        width={4.8}
      />

      {/* --- RIGHT WING: ELECTRONICS --- */}
      <group position={[13.6, 0, -1.5]}>
        {/* Electronics display wall backing */}
        <mesh position={[0.9, 2.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.35, 3.8, 9.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        {/* 3 glowing showcase flat-screen TVs */}
        {[-2.8, 0, 2.8].map((tz, i) => (
          <group key={tz} position={[0.68, 2.35, tz]}>
            <mesh>
              <boxGeometry args={[0.08, 1.35, 2.25]} />
              <meshStandardMaterial color="#0f172a" roughness={0.3} />
            </mesh>
            <mesh position={[-0.05, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[2.1, 1.2]} />
              <meshStandardMaterial
                color={i === 1 ? '#38bdf8' : i === 0 ? '#6366f1' : '#f59e0b'}
                emissive={i === 1 ? '#0284c7' : i === 0 ? '#4f46e5' : '#d97706'}
                emissiveIntensity={0.65}
              />
            </mesh>
          </group>
        ))}
        {/* Glass tech counter table */}
        <mesh position={[-1.4, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 1.04, 6.8]} />
          <meshStandardMaterial color="#0071ce" roughness={0.45} />
        </mesh>
        <mesh position={[-1.4, 1.08, 0]}>
          <boxGeometry args={[1.22, 0.08, 6.86]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
        </mesh>
      </group>
      <HangingBanner
        position={[11.6, 4.4, -1.5]}
        rotation={[0, -Math.PI / 2, 0]}
        title="ELECTRONICS"
        bgHex="#004c91"
        width={5.0}
      />

      {/* --- CENTER: 4 STOCKED GONDOLA AISLES --- */}
      <GondolaAisle
        position={[-6.0, 0, -1.6]}
        aisleCode="A1"
        labelLine1="CEREAL &"
        labelLine2="BREAKFAST"
        seed={1}
        length={8.4}
      />
      <GondolaAisle
        position={[-2.0, 0, -1.6]}
        aisleCode="A2"
        labelLine1="SNACKS &"
        labelLine2="CHIPS"
        seed={2}
        length={8.4}
      />
      <GondolaAisle
        position={[2.0, 0, -1.6]}
        aisleCode="A3"
        labelLine1="DRINKS &"
        labelLine2="SODA"
        seed={3}
        length={8.4}
      />
      <GondolaAisle
        position={[6.0, 0, -1.6]}
        aisleCode="A4"
        labelLine1="PANTRY &"
        labelLine2="PASTA"
        seed={4}
        length={8.4}
      />

      {/* --- FRONT END: CHECKOUT LANES & SELF-CHECKOUT --- */}
      <CheckoutLane position={[-9.2, 0, 7.6]} laneNumber={1} />
      <CheckoutLane position={[-6.4, 0, 7.6]} laneNumber={2} />
      <CheckoutLane position={[-3.6, 0, 7.6]} laneNumber={3} />
      <CheckoutLane position={[-0.8, 0, 7.6]} laneNumber={4} />
      <HangingBanner position={[-5.0, 4.35, 7.6]} title="CHECKOUT" bgHex="#0071ce" width={4.6} />

      {/* Self-Checkout bullpen on front-right */}
      <SelfCheckoutPod position={[5.6, 0, 7.1]} rotation={[0, -0.4, 0]} />
      <SelfCheckoutPod position={[8.2, 0, 7.1]} rotation={[0, -0.4, 0]} />
      <SelfCheckoutPod position={[5.6, 0, 9.2]} rotation={[0, 2.75, 0]} />
      <SelfCheckoutPod position={[8.2, 0, 9.2]} rotation={[0, 2.75, 0]} />
      <HangingBanner position={[6.9, 4.35, 8.15]} title="SELF CHECKOUT" bgHex="#004c91" width={5.2} />

      {/* Shopping carts lined up near entrance & Action Alley */}
      <ShoppingCart position={[11.8, 0, 8.8]} rotation={[0, 0.25, 0]} />
      <ShoppingCart position={[12.5, 0, 8.6]} rotation={[0, 0.25, 0]} />
      <ShoppingCart position={[13.2, 0, 8.4]} rotation={[0, 0.25, 0]} />
      <ShoppingCart position={[-12.6, 0, 8.6]} rotation={[0, -0.35, 0]} />
      <ShoppingCart position={[-4.0, 0, 4.8]} rotation={[0, 0.6, 0]} />
      <ShoppingCart position={[4.0, 0, -0.6]} rotation={[0, 0.08, 0]} />
    </group>
  );
};
