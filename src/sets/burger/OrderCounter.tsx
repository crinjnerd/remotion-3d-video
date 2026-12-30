import React, { useEffect, useMemo } from 'react';
import { createMenuBoardTexture } from './textures';

const BRAND_RED = '#c82026';
const BRAND_GOLD = '#f5be2c';
const STEEL = '#cfd5dc';

/**
 * Main front Order Counter dividing the dining area from the back-of-house kitchen,
 * complete with 3 POS registers, pickup bags, and 3 backlit overhead digital menu boards.
 */
export const OrderCounter: React.FC = () => {
  const menuBurgers = useMemo(() => createMenuBoardTexture('burgers'), []);
  const menuCombos = useMemo(() => createMenuBoardTexture('combos'), []);
  const menuSides = useMemo(() => createMenuBoardTexture('sides'), []);

  useEffect(() => {
    return () => {
      menuBurgers.dispose();
      menuCombos.dispose();
      menuSides.dispose();
    };
  }, [menuBurgers, menuCombos, menuSides]);

  return (
    <group position={[0, 0, -0.35]}>
      {/* Main front counter cabinet spanning X: -5.4 to +5.4 (leaving kitchen doorways at ends) */}
      <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 1.12, 1.15]} />
        <meshStandardMaterial color={BRAND_RED} roughness={0.46} />
      </mesh>
      {/* Signature golden trim band along front face */}
      <mesh position={[0, 0.94, 0.59]}>
        <boxGeometry args={[10.86, 0.14, 0.05]} />
        <meshStandardMaterial color={BRAND_GOLD} roughness={0.36} />
      </mesh>
      {/* Dark kickplate */}
      <mesh position={[0, 0.08, 0.57]}>
        <boxGeometry args={[10.82, 0.16, 0.04]} />
        <meshStandardMaterial color="#22252c" roughness={0.7} />
      </mesh>
      {/* Stainless/cream serving countertop */}
      <mesh position={[0, 1.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.0, 0.09, 1.28]} />
        <meshStandardMaterial color="#e6eaef" roughness={0.34} metalness={0.28} />
      </mesh>

      {/* 3 POS Touchscreen Cash Registers */}
      {[-3.2, -0.3, 2.6].map((rx) => (
        <group key={rx} position={[rx, 1.205, 0.08]}>
          {/* Cash drawer base */}
          <mesh position={[0, 0.055, 0]} castShadow>
            <boxGeometry args={[0.56, 0.11, 0.48]} />
            <meshStandardMaterial color="#252830" roughness={0.45} metalness={0.4} />
          </mesh>
          {/* Tilted employee monitor */}
          <mesh position={[0, 0.34, -0.14]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.48, 0.34, 0.05]} />
            <meshStandardMaterial color="#181b20" roughness={0.35} />
          </mesh>
          {/* Customer-facing order total screen */}
          <mesh position={[0.0, 0.34, -0.105]} rotation={[0.25, 0, 0]}>
            <planeGeometry args={[0.42, 0.28]} />
            <meshBasicMaterial color="#38bdf8" toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Pickup order paper bags & trays resting on the counter */}
      {[1.15, 4.15].map((bx, i) => (
        <group key={i} position={[bx, 1.205, 0.12]}>
          <mesh position={[0, 0.015, 0]} castShadow>
            <boxGeometry args={[0.66, 0.03, 0.44]} />
            <meshStandardMaterial color={BRAND_RED} roughness={0.5} />
          </mesh>
          <mesh position={[-0.1, 0.18, 0]} castShadow>
            <boxGeometry args={[0.28, 0.32, 0.2]} />
            <meshStandardMaterial color="#c89f6d" roughness={0.88} />
          </mesh>
          {/* Red fry box beside bag */}
          <mesh position={[0.16, 0.12, 0.04]} castShadow>
            <boxGeometry args={[0.14, 0.2, 0.1]} />
            <meshStandardMaterial color={BRAND_RED} roughness={0.5} />
          </mesh>
          <mesh position={[0.16, 0.24, 0.04]}>
            <sphereGeometry args={[0.068, 8, 8]} />
            <meshStandardMaterial color={BRAND_GOLD} roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Overhead steel menu board suspension frame & 3 backlit digital panels */}
      <group position={[0, 4.35, -0.32]}>
        {[-3.8, 0, 3.8].map((px) => (
          <mesh key={px} position={[px, 0.95, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 1.2, 10]} />
            <meshStandardMaterial color={STEEL} roughness={0.3} metalness={0.8} />
          </mesh>
        ))}
        {/* Backing frame */}
        <mesh castShadow>
          <boxGeometry args={[9.4, 1.66, 0.14]} />
          <meshStandardMaterial color="#1f2228" roughness={0.5} metalness={0.35} />
        </mesh>
        {[
          { x: -3.02, tex: menuBurgers },
          { x: 0, tex: menuCombos },
          { x: 3.02, tex: menuSides },
        ].map((panel) => (
          <mesh key={panel.x} position={[panel.x, 0, 0.078]}>
            <planeGeometry args={[2.86, 1.5]} />
            <meshBasicMaterial map={panel.tex} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
