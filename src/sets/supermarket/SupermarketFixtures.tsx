import React, { useEffect, useMemo } from 'react';
import {
  createAisleMarkerTexture,
  createCheckoutScreenTexture,
} from './textures';

/**
 * Stylized 6-ray golden yellow spark emblem inspired by Walmart's starburst.
 */
export const SupermarketSpark: React.FC<{
  position?: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
}> = ({ position = [0, 0, 0], scale = 1, rotation = [0, 0, 0] }) => {
  const rays = [0, 1, 2, 3, 4, 5];
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {rays.map((i) => {
        const angle = (i * Math.PI) / 3;
        return (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh position={[0, 0.44, 0]}>
              <capsuleGeometry args={[0.1, 0.34, 6, 12]} />
              <meshStandardMaterial
                color="#ffc220"
                emissive="#f5b301"
                emissiveIntensity={0.45}
                roughness={0.35}
                metalness={0.05}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/**
 * Stylized metal-frame shopping cart with blue handle and lower shelf.
 */
export const ShoppingCart: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position, rotation = [0, 0, 0] }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Caster wheels */}
      {[
        [-0.24, 0.06, -0.32],
        [0.24, 0.06, -0.32],
        [-0.24, 0.06, 0.32],
        [0.24, 0.06, 0.32],
      ].map((wp, i) => (
        <mesh
          key={i}
          position={wp as [number, number, number]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.06, 0.06, 0.035, 14]} />
          <meshStandardMaterial color="#1f2937" roughness={0.65} />
        </mesh>
      ))}
      {/* Lower chassis frame */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.5, 0.04, 0.72]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Rear upright frame posts */}
      {[-0.24, 0.24].map((x) => (
        <mesh key={x} position={[x, 0.54, 0.34]} rotation={[-0.12, 0, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.82, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      {/* Front support posts */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, 0.42, -0.26]} rotation={[0.1, 0, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.56, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      {/* Basket shell (semi-open top) */}
      <mesh position={[0, 0.58, 0.0]} castShadow>
        <boxGeometry args={[0.52, 0.38, 0.74]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.68}
          roughness={0.35}
          transparent
          opacity={0.42}
        />
      </mesh>
      {/* Blue upper rim */}
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[0.56, 0.045, 0.78]} />
        <meshStandardMaterial color="#0071ce" roughness={0.4} />
      </mesh>
      {/* Blue push handle */}
      <mesh position={[0, 0.94, 0.4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.56, 12]} />
        <meshStandardMaterial color="#0071ce" roughness={0.35} />
      </mesh>
      {/* Child seat blue accent */}
      <mesh position={[0, 0.67, 0.24]}>
        <boxGeometry args={[0.48, 0.18, 0.14]} />
        <meshStandardMaterial color="#0055a4" roughness={0.5} />
      </mesh>
    </group>
  );
};

const PRODUCT_PALETTE = [
  '#dc2626',
  '#2563eb',
  '#f59e0b',
  '#16a34a',
  '#eab308',
  '#7c3aed',
  '#ea580c',
  '#0891b2',
  '#f43f5e',
  '#ffffff',
];

/**
 * Double-sided tall Walmart-style gondola shelving aisle with colorful stocked
 * merchandise, yellow/blue price strips, endcap displays, and hanging aisle blade sign.
 */
export const GondolaAisle: React.FC<{
  position: [number, number, number];
  aisleCode: string;
  labelLine1: string;
  labelLine2: string;
  seed?: number;
  length?: number;
}> = ({
  position,
  aisleCode,
  labelLine1,
  labelLine2,
  seed = 1,
  length = 8.4,
}) => {
  const markerTex = useMemo(
    () => createAisleMarkerTexture(aisleCode, labelLine1, labelLine2),
    [aisleCode, labelLine1, labelLine2],
  );
  useEffect(() => {
    return () => markerTex.dispose();
  }, [markerTex]);

  const shelfLevels = [0.22, 0.72, 1.22, 1.72, 2.2];
  const bays = 6;
  const bayLen = length / bays;

  return (
    <group position={position}>
      {/* Central steel spine wall */}
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 2.5, length]} />
        <meshStandardMaterial color="#e5e7eb" roughness={0.65} />
      </mesh>

      {/* Top blue fascia cap */}
      <mesh position={[0, 2.54, 0]}>
        <boxGeometry args={[0.2, 0.1, length + 0.08]} />
        <meshStandardMaterial color="#0071ce" roughness={0.45} />
      </mesh>

      {/* Base kickplates */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[1.32, 0.2, length + 0.04]} />
        <meshStandardMaterial color="#374151" roughness={0.75} />
      </mesh>

      {/* Shelves + yellow price rails + stocked items on both sides */}
      {shelfLevels.map((sy, sIdx) => (
        <group key={sy}>
          {/* Shelf board */}
          <mesh position={[0, sy, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.28, 0.05, length]} />
            <meshStandardMaterial color="#f3f4f6" roughness={0.55} />
          </mesh>
          {/* Yellow price-tag rail strips */}
          {[-0.645, 0.645].map((rx) => (
            <mesh key={rx} position={[rx, sy, 0]}>
              <boxGeometry args={[0.015, 0.055, length]} />
              <meshStandardMaterial color="#ffc220" roughness={0.5} />
            </mesh>
          ))}

          {/* Stocked boxes/cans on both left (-X) and right (+X) sides */}
          {[-1, 1].map((side) =>
            Array.from({ length: bays }).map((_, bIdx) => {
              const bz = -length / 2 + bayLen * (bIdx + 0.5);
              const colorIdx = (seed * 7 + sIdx * 3 + bIdx * 5 + (side > 0 ? 2 : 0)) % PRODUCT_PALETTE.length;
              const altIdx = (colorIdx + 3) % PRODUCT_PALETTE.length;
              const h1 = 0.24 + ((seed + sIdx + bIdx) % 3) * 0.06;
              const h2 = 0.22 + ((seed + sIdx * 2 + bIdx) % 3) * 0.05;
              const isTallCans = (sIdx + bIdx) % 4 === 0;
              return (
                <group key={`${side}-${bIdx}`}>
                  {/* Cluster A */}
                  <mesh position={[side * 0.34, sy + 0.025 + h1 / 2, bz - bayLen * 0.22]} castShadow>
                    {isTallCans ? (
                      <cylinderGeometry args={[0.14, 0.14, h1, 12]} />
                    ) : (
                      <boxGeometry args={[0.42, h1, bayLen * 0.38]} />
                    )}
                    <meshStandardMaterial color={PRODUCT_PALETTE[colorIdx]} roughness={0.55} />
                  </mesh>
                  {/* Cluster B */}
                  <mesh position={[side * 0.34, sy + 0.025 + h2 / 2, bz + bayLen * 0.22]} castShadow>
                    <boxGeometry args={[0.42, h2, bayLen * 0.38]} />
                    <meshStandardMaterial color={PRODUCT_PALETTE[altIdx]} roughness={0.55} />
                  </mesh>
                </group>
              );
            }),
          )}
        </group>
      ))}

      {/* Promotional Endcaps at both Z ends */}
      {[-1, 1].map((end) => (
        <group key={end} position={[0, 0, end * (length / 2 + 0.36)]}>
          <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.28, 2.3, 0.56]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.6} />
          </mesh>
          {/* Yellow "ROLLBACK" promotional header */}
          <mesh position={[0, 2.42, end * 0.02]}>
            <boxGeometry args={[1.32, 0.28, 0.62]} />
            <meshStandardMaterial color="#ffc220" roughness={0.4} />
          </mesh>
          {/* Blue accent bar below header */}
          <mesh position={[0, 2.24, end * 0.28]}>
            <boxGeometry args={[1.3, 0.1, 0.05]} />
            <meshStandardMaterial color="#0071ce" roughness={0.4} />
          </mesh>
          {/* Endcap stacked promo boxes */}
          {[0.45, 0.98, 1.52].map((py, i) => (
            <mesh key={py} position={[0, py, end * 0.24]} castShadow>
              <boxGeometry args={[1.05, 0.36, 0.22]} />
              <meshStandardMaterial
                color={PRODUCT_PALETTE[(seed * 3 + i * 2 + (end > 0 ? 1 : 4)) % PRODUCT_PALETTE.length]}
                roughness={0.5}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Hanging blue-and-yellow aisle blade sign */}
      <group position={[0, 4.15, length / 2 - 0.8]}>
        {/* Hanging steel rods */}
        {[-0.45, 0.45].map((rx) => (
          <mesh key={rx} position={[rx, 1.25, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 2.0, 8]} />
            <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        {/* Sign housing */}
        <mesh castShadow>
          <boxGeometry args={[1.25, 0.84, 0.08]} />
          <meshStandardMaterial color="#0055a4" roughness={0.45} />
        </mesh>
        {/* Front & back faces */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.2, 0.78]} />
          <meshBasicMaterial map={markerTex} />
        </mesh>
        <mesh position={[0, 0, -0.045]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.2, 0.78]} />
          <meshBasicMaterial map={markerTex} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Angled wooden fresh-produce table filled with colorful fruit & vegetable piles.
 */
export const ProduceStand: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  variant: 'apples' | 'citrus' | 'greens';
}> = ({ position, rotation = [0, 0, 0], variant }) => {
  const colors =
    variant === 'apples'
      ? ['#dc2626', '#16a34a', '#b91c1c']
      : variant === 'citrus'
        ? ['#f97316', '#facc15', '#fb923c']
        : ['#22c55e', '#15803d', '#84cc16'];

  return (
    <group position={position} rotation={rotation}>
      {/* Base wood crate stand */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.9, 1.5]} />
        <meshStandardMaterial color="#7c5a3b" roughness={0.82} />
      </mesh>
      {/* Green market trim band */}
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[2.66, 0.14, 1.56]} />
        <meshStandardMaterial color="#2f6f44" roughness={0.65} />
      </mesh>
      {/* Sloped produce tray */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[2.5, 0.12, 1.4]} />
        <meshStandardMaterial color="#1f2937" roughness={0.85} />
      </mesh>
      {/* Three mounds of produce */}
      {[-0.78, 0, 0.78].map((bx, i) => (
        <group key={bx} position={[bx, 1.06, 0]}>
          {[-0.22, 0, 0.22].map((dx) =>
            [-0.28, 0, 0.28].map((dz) => (
              <mesh
                key={`${dx}-${dz}`}
                position={[dx, (dx === 0 && dz === 0 ? 0.12 : 0.04), dz]}
                castShadow
              >
                <sphereGeometry args={[0.13, 10, 8]} />
                <meshStandardMaterial color={colors[i]} roughness={0.45} />
              </mesh>
            )),
          )}
        </group>
      ))}
    </group>
  );
};

/**
 * Illuminated glass-door refrigerated dairy/frozen case along the back wall.
 */
export const RefrigeratedCase: React.FC<{
  position: [number, number, number];
  width?: number;
  labelColor?: string;
}> = ({ position, width = 8.4, labelColor = '#0284c7' }) => {
  const doors = 6;
  const doorW = width / doors;

  return (
    <group position={position}>
      {/* Main insulated cabinet */}
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 2.9, 1.15]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      {/* Blue refrigerated header */}
      <mesh position={[0, 2.98, 0.08]}>
        <boxGeometry args={[width + 0.08, 0.28, 1.24]} />
        <meshStandardMaterial color={labelColor} roughness={0.4} />
      </mesh>
      {/* Interior cool LED glow backing */}
      <mesh position={[0, 1.48, 0.52]}>
        <planeGeometry args={[width - 0.2, 2.25]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#bae6fd"
          emissiveIntensity={0.75}
          roughness={0.3}
        />
      </mesh>
      {/* Interior shelves with milk jugs / frozen cartons */}
      {[0.65, 1.2, 1.75, 2.25].map((sy, sIdx) => (
        <group key={sy}>
          <mesh position={[0, sy, 0.5]}>
            <boxGeometry args={[width - 0.24, 0.04, 0.14]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          {Array.from({ length: doors }).map((_, dIdx) => {
            const dx = -width / 2 + doorW * (dIdx + 0.5);
            const itemColors = ['#ffffff', '#93c5fd', '#fca5a5', '#fde047', '#86efac', '#e9d5ff'];
            return (
              <mesh
                key={dIdx}
                position={[dx, sy + 0.18, 0.53]}
              >
                <boxGeometry args={[doorW * 0.68, 0.3, 0.08]} />
                <meshStandardMaterial
                  color={itemColors[(sIdx + dIdx) % itemColors.length]}
                  roughness={0.4}
                />
              </mesh>
            );
          })}
        </group>
      ))}
      {/* Glass doors + vertical frames */}
      {Array.from({ length: doors }).map((_, i) => {
        const dx = -width / 2 + doorW * (i + 0.5);
        return (
          <group key={i} position={[dx, 1.48, 0.6]}>
            <mesh>
              <boxGeometry args={[doorW - 0.06, 2.28, 0.03]} />
              <meshStandardMaterial
                color="#bae6fd"
                transparent
                opacity={0.22}
                roughness={0.08}
                metalness={0.2}
              />
            </mesh>
            {/* Silver handle */}
            <mesh position={[doorW * 0.36, 0, 0.04]}>
              <boxGeometry args={[0.04, 0.65, 0.04]} />
              <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.25} />
            </mesh>
          </group>
        );
      })}
      {/* Dark toe kick */}
      <mesh position={[0, 0.14, 0.06]}>
        <boxGeometry args={[width + 0.04, 0.28, 1.18]} />
        <meshStandardMaterial color="#1f2937" roughness={0.75} />
      </mesh>
    </group>
  );
};

/**
 * Staffed supermarket checkout conveyor lane with register light & impulse rack.
 */
export const CheckoutLane: React.FC<{
  position: [number, number, number];
  laneNumber: number;
}> = ({ position, laneNumber }) => {
  return (
    <group position={position}>
      {/* Main counter cabinet */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.9, 3.2]} />
        <meshStandardMaterial color="#0071ce" roughness={0.48} />
      </mesh>
      {/* Light gray top deck */}
      <mesh position={[0, 0.92, 0]} receiveShadow>
        <boxGeometry args={[0.96, 0.05, 3.24]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.45} />
      </mesh>
      {/* Black conveyor belt */}
      <mesh position={[0, 0.955, 0.45]}>
        <boxGeometry args={[0.58, 0.02, 1.85]} />
        <meshStandardMaterial color="#18181b" roughness={0.85} />
      </mesh>
      {/* Register terminal */}
      <group position={[0.2, 1.14, -0.78]}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.28, 0.3]} />
          <meshStandardMaterial color="#374151" roughness={0.5} />
        </mesh>
        <mesh position={[-0.02, 0.18, 0.1]} rotation={[-0.3, 0, 0]}>
          <boxGeometry args={[0.34, 0.24, 0.04]} />
          <meshStandardMaterial color="#111827" roughness={0.35} />
        </mesh>
      </group>
      {/* Register lane number pole + glowing yellow light */}
      <mesh position={[-0.34, 1.85, -1.05]}>
        <cylinderGeometry args={[0.025, 0.025, 1.9, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.34, 2.86, -1.05]}>
        <boxGeometry args={[0.26, 0.28, 0.26]} />
        <meshStandardMaterial
          color="#ffc220"
          emissive="#f5b301"
          emissiveIntensity={laneNumber % 2 === 1 ? 0.8 : 0.1}
          roughness={0.3}
        />
      </mesh>
      {/* Small impulse candy rack along customer side */}
      <mesh position={[-0.56, 0.56, 0.55]} castShadow>
        <boxGeometry args={[0.22, 0.88, 1.1]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.55} />
      </mesh>
    </group>
  );
};

/**
 * Compact modern self-checkout kiosk pod.
 */
export const SelfCheckoutPod: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
}> = ({ position, rotation = [0, 0, 0] }) => {
  const screenTex = useMemo(() => createCheckoutScreenTexture(), []);
  useEffect(() => {
    return () => screenTex.dispose();
  }, [screenTex]);

  return (
    <group position={position} rotation={rotation}>
      {/* Blue pedestal base */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.9, 0.68]} />
        <meshStandardMaterial color="#0071ce" roughness={0.45} />
      </mesh>
      {/* Stainless flatbed scanner top */}
      <mesh position={[0, 0.92, 0]}>
        <boxGeometry args={[1.1, 0.05, 0.72]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.28} />
      </mesh>
      {/* Touchscreen monitor stand */}
      <mesh position={[-0.22, 1.32, -0.18]} castShadow>
        <boxGeometry args={[0.14, 0.78, 0.14]} />
        <meshStandardMaterial color="#374151" roughness={0.5} />
      </mesh>
      <mesh position={[-0.22, 1.56, -0.06]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.56, 0.42, 0.06]} />
        <meshStandardMaterial color="#1f2937" roughness={0.4} />
      </mesh>
      <mesh position={[-0.22, 1.56, -0.028]} rotation={[-0.22, 0, 0]}>
        <planeGeometry args={[0.5, 0.36]} />
        <meshBasicMaterial map={screenTex} />
      </mesh>
      {/* Light pole */}
      <mesh position={[-0.22, 2.08, -0.18]}>
        <cylinderGeometry args={[0.02, 0.02, 0.85, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[-0.22, 2.52, -0.18]}>
        <sphereGeometry args={[0.08, 12, 10]} />
        <meshStandardMaterial
          color="#4ade80"
          emissive="#22c55e"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
};
