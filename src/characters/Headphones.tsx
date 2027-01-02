import React, { useMemo } from 'react';
import { CylinderGeometry, SphereGeometry, TorusGeometry } from 'three';
import { getStandardMat } from './sharedResources';

export interface HeadphonesProps {
  /** Radius of the parent head sphere (default: 0.82 for ChibiCharacter) */
  headRadius?: number;
  /** Primary shell color for headband arch and earcup domes */
  color?: string;
  /** Cushion / earpad foam color */
  padColor?: string;
  /** Metallic accent ring & indicator button color */
  accentColor?: string;
}

const SIDES = [-1, 1] as const;

interface HeadphoneGeoSet {
  bandArch: TorusGeometry;
  crownPad: TorusGeometry;
  yokeStem: CylinderGeometry;
  earCup: CylinderGeometry;
  earPad: TorusGeometry;
  earDome: SphereGeometry;
  trimRing: TorusGeometry;
  accentButton: CylinderGeometry;
}

const geoCache = new Map<string, HeadphoneGeoSet>();

function getHeadphoneGeos(headRadius: number): HeadphoneGeoSet {
  const key = headRadius.toFixed(3);
  let set = geoCache.get(key);
  if (!set) {
    set = {
      bandArch: new TorusGeometry(headRadius + 0.135, 0.072, 12, 34, Math.PI * 1.06),
      crownPad: new TorusGeometry(headRadius + 0.072, 0.056, 10, 22, Math.PI * 0.42),
      yokeStem: new CylinderGeometry(0.036, 0.042, 0.24, 12),
      earCup: new CylinderGeometry(0.245, 0.275, 0.14, 24),
      earPad: new TorusGeometry(0.225, 0.082, 12, 24),
      earDome: new SphereGeometry(0.23, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
      trimRing: new TorusGeometry(0.215, 0.022, 10, 24),
      accentButton: new CylinderGeometry(0.058, 0.058, 0.045, 16),
    };
    geoCache.set(key, set);
  }
  return set;
}

/**
 * Chunky stylized over-ear headphones designed to mount inside a character's
 * head sphere group (centered at [0, 0, 0]) so they naturally follow head tilts.
 */
export const Headphones: React.FC<HeadphonesProps> = React.memo(
  ({
    headRadius = 0.82,
    color = '#f1f5f9',
    padColor = '#1e293b',
    accentColor = '#38bdf8',
  }) => {
    const geos = useMemo(() => getHeadphoneGeos(headRadius), [headRadius]);
    const shellMat = useMemo(() => getStandardMat(color, 0.28, 0.12), [color]);
    const padMat = useMemo(() => getStandardMat(padColor, 0.78, 0.04), [padColor]);
    const accentMat = useMemo(
      () => getStandardMat(accentColor, 0.24, 0.55),
      [accentColor]
    );
    const metalMat = useMemo(() => getStandardMat('#94a3b8', 0.22, 0.82), []);

    const bandR = headRadius + 0.135;
    const earX = headRadius + 0.055;
    const earY = -0.02;
    const earZ = 0.02;

    return (
      <group position={[0, 0.02, 0.02]}>
        {/* Slightly reclined headband arch sitting cleanly over locs/hair */}
        <group position={[0, 0.04, -0.06]} rotation={[-0.1, 0, -Math.PI * 0.03]}>
          <mesh geometry={geos.bandArch} material={shellMat} castShadow receiveShadow />
          {/* Inner plush crown cushion centered under top of headband */}
          <mesh
            rotation={[0, 0, Math.PI * 0.32]}
            geometry={geos.crownPad}
            material={padMat}
          />
        </group>

        {/* Left & right yoke stems + chunky over-ear cups */}
        {SIDES.map((side) => (
          <group key={side}>
            {/* Metallic yoke stem bridging headband tips down to earcup */}
            <mesh
              position={[side * (bandR - 0.04), 0.1, -0.01]}
              rotation={[0.08, 0, side * 0.26]}
              geometry={geos.yokeStem}
              material={metalMat}
              castShadow
            />

            {/* Over-ear cup assembly */}
            <group position={[side * earX, earY, earZ]}>
              {/* Plush dark earpad torus hugging head side */}
              <mesh
                position={[side * -0.03, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
                geometry={geos.earPad}
                material={padMat}
                castShadow
              />
              {/* Main cylindrical earcup housing */}
              <mesh
                position={[side * 0.06, 0, 0]}
                rotation={[0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2]}
                geometry={geos.earCup}
                material={shellMat}
                castShadow
                receiveShadow
              />
              {/* Rounded outer dome shell */}
              <mesh
                position={[side * 0.095, 0, 0]}
                rotation={[0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2]}
                scale={[1, 0.56, 1]}
                geometry={geos.earDome}
                material={shellMat}
                castShadow
              />
              {/* Glossy accent trim ring */}
              <mesh
                position={[side * 0.135, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
                geometry={geos.trimRing}
                material={accentMat}
              />
              {/* Center accent button */}
              <mesh
                position={[side * 0.21, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                geometry={geos.accentButton}
                material={accentMat}
              />
            </group>
          </group>
        ))}
      </group>
    );
  }
);
