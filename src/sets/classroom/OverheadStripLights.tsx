import React, { useMemo } from 'react';
import { BoxGeometry, CylinderGeometry, MeshStandardMaterial } from 'three';
import { getStandardMat } from '../../characters/sharedResources';

export interface OverheadStripLightsProps {
  ceilingY?: number;
  fixtureY?: number;
  lightColor?: string;
}

const FIXTURE_POSITIONS: ReadonlyArray<[number, number]> = [
  [-2.1, -4.6],
  [2.1, -4.6],
  [-2.1, -1.2],
  [2.1, -1.2],
  [-2.1, 2.2],
  [2.1, 2.2],
];

const HOUSING_GEO = new BoxGeometry(2.15, 0.1, 0.42);
const DIFFUSER_GEO = new BoxGeometry(2.0, 0.032, 0.31);
const ROD_UNIT_GEO = new CylinderGeometry(0.015, 0.015, 1, 6);
const diffuserMatCache = new Map<string, MeshStandardMaterial>();

function getDiffuserMat(lightColor: string): MeshStandardMaterial {
  let mat = diffuserMatCache.get(lightColor);
  if (!mat) {
    mat = new MeshStandardMaterial({
      color: '#fffaf0',
      emissive: lightColor,
      emissiveIntensity: 1.65,
      roughness: 0.2,
      toneMapped: false,
    });
    diffuserMatCache.set(lightColor, mat);
  }
  return mat;
}

/**
 * Suspended rectangular classroom ceiling strip lights with shared geometries
 * and pooled materials across all 6 fixtures.
 */
export const OverheadStripLights: React.FC<OverheadStripLightsProps> =
  React.memo(
    ({ ceilingY = 6.2, fixtureY = 5.42, lightColor = '#fff1d0' }) => {
      const rodLength = Math.max(0.2, ceilingY - fixtureY);
      const rodCenterY = fixtureY + rodLength / 2;

      const rodMat = useMemo(() => getStandardMat('#8d96a6', 0.4, 0.65), []);
      const housingMat = useMemo(
        () => getStandardMat('#ece7dd', 0.45, 0.18),
        []
      );
      const diffuserMat = useMemo(
        () => getDiffuserMat(lightColor),
        [lightColor]
      );

      return (
        <group>
          {FIXTURE_POSITIONS.map(([x, z], idx) => (
            <group key={idx} position={[x, 0, z]}>
              {([-0.85, 0.85] as const).map((rx) => (
                <mesh
                  key={rx}
                  position={[rx, rodCenterY, 0]}
                  scale={[1, rodLength, 1]}
                  geometry={ROD_UNIT_GEO}
                  material={rodMat}
                />
              ))}

              <mesh
                position={[0, fixtureY + 0.04, 0]}
                geometry={HOUSING_GEO}
                material={housingMat}
              />

              <mesh
                position={[0, fixtureY - 0.016, 0]}
                geometry={DIFFUSER_GEO}
                material={diffuserMat}
              />
            </group>
          ))}
        </group>
      );
    }
  );
