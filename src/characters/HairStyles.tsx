import React, { useMemo } from 'react';
import type { Material } from 'three';
import { getStandardMat, SHARED_GEO } from './sharedResources';

export const BOY_HAIR_STYLES = [
  'boy-swept',
  'boy-spiky',
  'boy-messy',
  'boy-bowl',
  'boy-locs',
] as const;

export const GIRL_HAIR_STYLES = [
  'girl-shoulder',
  'girl-bob',
  'girl-twintails',
  'girl-ponytail',
] as const;

export type BoyHairStyle = (typeof BOY_HAIR_STYLES)[number];
export type GirlHairStyle = (typeof GIRL_HAIR_STYLES)[number];
export type HairStyle = BoyHairStyle | GirlHairStyle;

export const ALL_HAIR_STYLES: readonly HairStyle[] = [
  ...BOY_HAIR_STYLES,
  ...GIRL_HAIR_STYLES,
];

/**
 * Deterministic hairstyle picker safe for Remotion renders (avoids Math.random).
 */
export function pickRandomHairStyle(
  group: 'boy' | 'girl' | 'any',
  seed: number
): HairStyle {
  const pool =
    group === 'boy'
      ? BOY_HAIR_STYLES
      : group === 'girl'
        ? GIRL_HAIR_STYLES
        : ALL_HAIR_STYLES;
  const hash = Math.abs(Math.sin(seed * 12.9898 + 78.233) * 43758.5453);
  return pool[Math.floor(hash) % pool.length];
}

export interface HairStyleMeshProps {
  style: HairStyle;
  color: string;
  accentColor?: string;
}

const SPIKY_CONES: ReadonlyArray<{
  pos: [number, number, number];
  rot: [number, number, number];
  scale: [number, number, number];
}> = [
  { pos: [0, 0.92, 0.08], rot: [0.32, 0, 0], scale: [0.24, 0.34, 0.24] },
  { pos: [-0.34, 0.84, 0.14], rot: [0.24, -0.18, 0.56], scale: [0.22, 0.32, 0.22] },
  { pos: [0.36, 0.84, 0.14], rot: [0.24, 0.18, -0.56], scale: [0.22, 0.32, 0.22] },
  { pos: [-0.18, 0.72, 0.44], rot: [0.75, -0.1, 0.28], scale: [0.2, 0.28, 0.2] },
  { pos: [0.2, 0.72, 0.44], rot: [0.75, 0.1, -0.28], scale: [0.2, 0.28, 0.2] },
  { pos: [-0.6, 0.64, 0.18], rot: [0.18, -0.32, 0.95], scale: [0.2, 0.28, 0.22] },
  { pos: [0.62, 0.64, 0.18], rot: [0.18, 0.32, -0.95], scale: [0.2, 0.28, 0.22] },
];

const MESSY_CURLS: ReadonlyArray<{
  pos: [number, number, number];
  scale: [number, number, number];
}> = [
  { pos: [-0.34, 0.56, 0.5], scale: [0.25, 0.22, 0.23] },
  { pos: [-0.02, 0.58, 0.56], scale: [0.28, 0.23, 0.24] },
  { pos: [0.34, 0.54, 0.5], scale: [0.26, 0.22, 0.22] },
  { pos: [-0.52, 0.66, 0.16], scale: [0.24, 0.22, 0.24] },
  { pos: [0.54, 0.65, 0.14], scale: [0.25, 0.23, 0.24] },
  { pos: [-0.18, 0.84, 0.12], scale: [0.27, 0.22, 0.25] },
  { pos: [0.2, 0.84, 0.06], scale: [0.28, 0.24, 0.25] },
  { pos: [0.02, 0.86, -0.22], scale: [0.3, 0.24, 0.26] },
];

// Chunky sculpted locs framing the forehead (z > 0.24) and cascading down the back (z < -0.26),
// intentionally leaving a clean channel near z = -0.06..0.16 so over-ear Headphones sit flush.
const LOC_STRANDS: ReadonlyArray<{
  pos: [number, number, number];
  rot: [number, number, number];
  scale: [number, number, number];
}> = [
  // Front brow fringe locs draped forward & downward cleanly over the forehead
  { pos: [-0.46, 0.53, 0.58], rot: [1.18, -0.34, 0.36], scale: [1.02, 0.92, 1.02] },
  { pos: [-0.28, 0.58, 0.66], rot: [1.24, -0.18, 0.18], scale: [1.08, 0.98, 1.08] },
  { pos: [-0.09, 0.6, 0.7], rot: [1.3, -0.06, 0.06], scale: [1.1, 1.02, 1.1] },
  { pos: [0.1, 0.6, 0.69], rot: [1.32, 0.06, -0.06], scale: [1.08, 1.0, 1.08] },
  { pos: [0.29, 0.57, 0.65], rot: [1.22, 0.18, -0.18], scale: [1.06, 0.96, 1.06] },
  { pos: [0.47, 0.52, 0.57], rot: [1.16, 0.36, -0.36], scale: [1.02, 0.9, 1.02] },
  // Upper forward crown locs arcing smoothly forward over the fringe
  { pos: [-0.26, 0.72, 0.42], rot: [1.36, -0.2, 0.18], scale: [1.12, 0.96, 1.12] },
  { pos: [0.01, 0.75, 0.44], rot: [1.38, 0.0, -0.02], scale: [1.16, 1.0, 1.16] },
  { pos: [0.28, 0.72, 0.41], rot: [1.34, 0.2, -0.2], scale: [1.12, 0.96, 1.12] },
  // Side-forward temple locs (above ear level)
  { pos: [-0.62, 0.44, 0.34], rot: [0.95, -0.42, 0.55], scale: [0.95, 0.86, 0.95] },
  { pos: [0.62, 0.44, 0.34], rot: [0.95, 0.42, -0.55], scale: [0.95, 0.86, 0.95] },
  // Cascading rear locs
  { pos: [-0.46, 0.54, -0.56], rot: [-0.52, -0.3, 0.24], scale: [0.98, 1.05, 0.98] },
  { pos: [-0.24, 0.62, -0.64], rot: [-0.56, -0.14, 0.12], scale: [1.02, 1.12, 1.02] },
  { pos: [0.0, 0.64, -0.68], rot: [-0.58, 0, 0], scale: [1.04, 1.16, 1.04] },
  { pos: [0.24, 0.62, -0.64], rot: [-0.56, 0.14, -0.12], scale: [1.02, 1.12, 1.02] },
  { pos: [0.46, 0.54, -0.56], rot: [-0.52, 0.3, -0.24], scale: [0.98, 1.05, 0.98] },
  // Lower rear drape locs
  { pos: [-0.28, 0.22, -0.78], rot: [-0.24, -0.12, 0.08], scale: [0.96, 1.08, 0.96] },
  { pos: [0.0, 0.2, -0.82], rot: [-0.2, 0, 0], scale: [1.0, 1.12, 1.0] },
  { pos: [0.28, 0.22, -0.78], rot: [-0.24, 0.12, -0.08], scale: [0.96, 1.08, 0.96] },
];

const SIDES = [-1, 1] as const;

const BaseHairCap: React.FC<{
  material: Material;
  backScale?: [number, number, number];
  domeTiltX?: number;
}> = ({ material, backScale = [0.85, 0.78, 0.73], domeTiltX = -0.66 }) => (
  <>
    <mesh
      rotation={[domeTiltX, 0, 0]}
      geometry={SHARED_GEO.hairCapDome}
      material={material}
      castShadow
      receiveShadow
    />
    <mesh
      position={[0, 0.05, -0.22]}
      scale={backScale}
      geometry={SHARED_GEO.unitSphereMed}
      material={material}
      castShadow
    />
    <mesh
      position={[0, 0.28, -0.04]}
      scale={[0.845, 0.68, 0.84]}
      geometry={SHARED_GEO.unitSphereMed}
      material={material}
      castShadow
    />
  </>
);

const Sideburns: React.FC<{ material: Material }> = ({ material }) => (
  <>
    {SIDES.map((side) => (
      <group key={side}>
        <mesh
          position={[side * 0.69, 0.32, 0.24]}
          rotation={[0.15, side * 0.25, side * -0.18]}
          scale={[0.18, 0.29, 0.24]}
          geometry={SHARED_GEO.unitSphereSm}
          material={material}
        />
        <mesh
          position={[side * 0.75, 0.08, 0.19]}
          rotation={[0.22, side * 0.15, side * -0.06]}
          scale={[0.095, 0.22, 0.14]}
          geometry={SHARED_GEO.unitSphereTiny}
          material={material}
        />
      </group>
    ))}
  </>
);

/**
 * Renders one of 8 stylized sculpted vinyl-toy hairstyles (4 boy, 4 girl)
 * using shared geometries and pooled materials for fast multi-character rendering.
 */
export const HairStyleMesh: React.FC<HairStyleMeshProps> = React.memo(
  ({ style, color, accentColor = '#ff7eb6' }) => {
    const hairMat = useMemo(() => getStandardMat(color, 0.46, 0.02), [color]);
    const accentMat = useMemo(
      () => getStandardMat(accentColor, 0.52, 0.03),
      [accentColor]
    );
    const clipMat = useMemo(
      () => getStandardMat(accentColor, 0.32, 0.05),
      [accentColor]
    );

    if (style === 'boy-spiky') {
      return (
        <group>
          <BaseHairCap material={hairMat} />
          <Sideburns material={hairMat} />
          {SPIKY_CONES.map((s, i) => (
            <mesh
              key={i}
              position={s.pos}
              rotation={s.rot}
              scale={s.scale}
              geometry={SHARED_GEO.hairSpikeCone}
              material={hairMat}
              castShadow
            />
          ))}
          <mesh
            position={[0.04, 0.52, 0.6]}
            rotation={[0.28, 0.08, -0.15]}
            scale={[0.42, 0.18, 0.2]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
        </group>
      );
    }

    if (style === 'boy-messy') {
      return (
        <group>
          <BaseHairCap material={hairMat} domeTiltX={-0.62} />
          <Sideburns material={hairMat} />
          {MESSY_CURLS.map((curl, i) => (
            <mesh
              key={i}
              position={curl.pos}
              scale={curl.scale}
              geometry={SHARED_GEO.unitSphereSm}
              material={hairMat}
              castShadow
            />
          ))}
        </group>
      );
    }

    if (style === 'boy-locs') {
      return (
        <group>
          <BaseHairCap material={hairMat} domeTiltX={-0.64} backScale={[0.84, 0.74, 0.72]} />
          <Sideburns material={hairMat} />
          {LOC_STRANDS.map((loc, i) => (
            <group key={i} position={loc.pos} rotation={loc.rot} scale={loc.scale}>
              <mesh
                geometry={SHARED_GEO.hairLocStrand}
                material={hairMat}
                castShadow
                receiveShadow
              />
              <mesh
                position={[0, -0.17, 0]}
                geometry={SHARED_GEO.hairLocTip}
                material={hairMat}
              />
            </group>
          ))}
        </group>
      );
    }

    if (style === 'boy-bowl') {
      return (
        <group>
          <BaseHairCap
            material={hairMat}
            backScale={[0.88, 0.78, 0.8]}
            domeTiltX={-0.6}
          />
          <mesh
            position={[0, 0.53, 0.42]}
            rotation={[0.18, 0, 0]}
            scale={[0.76, 0.23, 0.42]}
            geometry={SHARED_GEO.unitSphereMed}
            material={hairMat}
            castShadow
          />
          {SIDES.map((side) => (
            <mesh
              key={side}
              position={[side * 0.72, 0.24, 0.16]}
              scale={[0.2, 0.34, 0.36]}
              geometry={SHARED_GEO.unitSphereSm}
              material={hairMat}
            />
          ))}
        </group>
      );
    }

    if (style === 'girl-shoulder') {
      return (
        <group>
          <BaseHairCap
            material={hairMat}
            backScale={[0.88, 0.82, 0.78]}
            domeTiltX={-0.65}
          />
          <mesh
            position={[0.18, 0.52, 0.58]}
            rotation={[0.28, 0.22, -0.2]}
            scale={[0.42, 0.21, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.26, 0.52, 0.56]}
            rotation={[0.28, -0.26, 0.26]}
            scale={[0.36, 0.2, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[0, -0.42, -0.58]}
            scale={[0.86, 0.74, 0.34]}
            geometry={SHARED_GEO.unitSphereMed}
            material={hairMat}
            castShadow
          />
          {SIDES.map((side) => (
            <group key={side}>
              <mesh
                position={[side * 0.72, 0.04, -0.02]}
                rotation={[0.04, side * 0.08, side * -0.04]}
                scale={[0.22, 0.58, 0.32]}
                geometry={SHARED_GEO.unitSphereSm}
                material={hairMat}
                castShadow
              />
              <mesh
                position={[side * 0.69, -0.56, -0.14]}
                rotation={[0.04, 0, side * 0.12]}
                scale={[0.23, 0.5, 0.3]}
                geometry={SHARED_GEO.unitSphereSm}
                material={hairMat}
                castShadow
              />
            </group>
          ))}
          <mesh
            position={[0.42, 0.45, 0.74]}
            rotation={[0.16, 0.46, -0.28]}
            geometry={SHARED_GEO.hairClipCapsule}
            material={clipMat}
          />
        </group>
      );
    }

    if (style === 'girl-bob') {
      return (
        <group>
          <BaseHairCap
            material={hairMat}
            backScale={[0.88, 0.82, 0.78]}
            domeTiltX={-0.65}
          />
          <mesh
            position={[0.1, 0.52, 0.58]}
            rotation={[0.26, 0.16, -0.18]}
            scale={[0.44, 0.2, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.28, 0.52, 0.56]}
            rotation={[0.26, -0.22, 0.24]}
            scale={[0.32, 0.19, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[0, -0.24, -0.34]}
            scale={[0.84, 0.48, 0.48]}
            geometry={SHARED_GEO.unitSphereMed}
            material={hairMat}
            castShadow
          />
          {SIDES.map((side) => (
            <mesh
              key={side}
              position={[side * 0.72, -0.06, 0.08]}
              rotation={[0.1, 0, side * 0.16]}
              scale={[0.24, 0.54, 0.36]}
              geometry={SHARED_GEO.unitSphereSm}
              material={hairMat}
              castShadow
            />
          ))}
        </group>
      );
    }

    if (style === 'girl-twintails') {
      return (
        <group>
          <BaseHairCap material={hairMat} domeTiltX={-0.65} />
          <Sideburns material={hairMat} />
          <mesh
            position={[0.16, 0.52, 0.58]}
            rotation={[0.26, 0.18, -0.22]}
            scale={[0.38, 0.2, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.24, 0.52, 0.56]}
            rotation={[0.26, -0.2, 0.24]}
            scale={[0.36, 0.2, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          {SIDES.map((side) => (
            <group key={side} position={[side * 0.78, 0.38, -0.18]}>
              <mesh
                rotation={[0, 0, Math.PI / 2 + side * -0.45]}
                geometry={SHARED_GEO.hairTwintailScrunchie}
                material={accentMat}
              />
              <mesh
                position={[side * 0.26, -0.16, -0.06]}
                rotation={[0.1, 0, side * -0.55]}
                scale={[0.26, 0.34, 0.26]}
                geometry={SHARED_GEO.unitSphereSm}
                material={hairMat}
                castShadow
              />
              <mesh
                position={[side * 0.42, -0.58, -0.08]}
                rotation={[0.08, 0, side * -0.18]}
                scale={[0.24, 0.46, 0.24]}
                geometry={SHARED_GEO.unitSphereSm}
                material={hairMat}
                castShadow
              />
            </group>
          ))}
        </group>
      );
    }

    if (style === 'girl-ponytail') {
      return (
        <group>
          <BaseHairCap material={hairMat} domeTiltX={-0.65} />
          <Sideburns material={hairMat} />
          <mesh
            position={[0.14, 0.52, 0.58]}
            rotation={[0.26, 0.2, -0.22]}
            scale={[0.44, 0.2, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <mesh
            position={[-0.28, 0.52, 0.56]}
            rotation={[0.26, -0.26, 0.28]}
            scale={[0.32, 0.19, 0.22]}
            geometry={SHARED_GEO.unitSphereSm}
            material={hairMat}
          />
          <group position={[0, 0.58, -0.68]}>
            <mesh
              rotation={[Math.PI / 2 - 0.5, 0, 0]}
              geometry={SHARED_GEO.hairPonytailScrunchie}
              material={accentMat}
            />
            <mesh
              position={[0, -0.22, -0.28]}
              rotation={[0.55, 0, 0]}
              scale={[0.28, 0.42, 0.26]}
              geometry={SHARED_GEO.unitSphereSm}
              material={hairMat}
              castShadow
            />
            <mesh
              position={[0, -0.74, -0.44]}
              rotation={[0.15, 0, 0]}
              scale={[0.24, 0.46, 0.22]}
              geometry={SHARED_GEO.unitSphereSm}
              material={hairMat}
              castShadow
            />
          </group>
        </group>
      );
    }

    // Default: 'boy-swept'
    return (
      <group>
        <BaseHairCap material={hairMat} />
        <Sideburns material={hairMat} />
        <mesh
          position={[0.14, 0.52, 0.58]}
          rotation={[0.26, 0.22, -0.24]}
          scale={[0.46, 0.22, 0.24]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
        <mesh
          position={[0.42, 0.42, 0.56]}
          rotation={[0.3, 0.52, -0.58]}
          scale={[0.26, 0.14, 0.17]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
        <mesh
          position={[-0.3, 0.51, 0.56]}
          rotation={[0.28, -0.32, 0.34]}
          scale={[0.34, 0.18, 0.22]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
        <mesh
          position={[-0.08, 0.44, 0.69]}
          rotation={[0.42, -0.1, -0.28]}
          scale={[0.11, 0.19, 0.11]}
          geometry={SHARED_GEO.unitSphereTiny}
          material={hairMat}
        />
        <mesh
          position={[0.12, 0.85, 0.1]}
          rotation={[0.16, 0.18, -0.78]}
          scale={[0.14, 0.3, 0.18]}
          geometry={SHARED_GEO.unitSphereSm}
          material={hairMat}
        />
      </group>
    );
  }
);
