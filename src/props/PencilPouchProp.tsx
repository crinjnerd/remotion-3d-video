import React, { useMemo } from 'react';
import { BoxGeometry, ConeGeometry, CylinderGeometry } from 'three';
import { getStandardMat } from '../characters/sharedResources';
import { VapeProp } from './VapeProp';

export interface PencilPouchPropProps {
  /** World position of the pouch base center */
  position?: [number, number, number];
  /** Rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier */
  scale?: number;
  /** Canvas fabric color of the pencil pouch */
  pouchColor?: string;
  /** Whether to tuck the glowing VapeProp visibly inside the open pouch */
  showVape?: boolean;
  /** Battery percentage shown on the tucked vape screen */
  vapeBatteryPercent?: number;
  /** Whether the tucked vape is subtly lit up inside the pouch */
  vapeLit?: boolean;
}

const POUCH_GEO = {
  base: new BoxGeometry(0.56, 0.11, 0.24),
  longWall: new BoxGeometry(0.56, 0.09, 0.032),
  endWall: new BoxGeometry(0.035, 0.095, 0.23),
  lining: new BoxGeometry(0.5, 0.016, 0.18),
  zipper: new BoxGeometry(0.55, 0.018, 0.016),
  pullTab: new BoxGeometry(0.08, 0.012, 0.028),
  pencilBody: new CylinderGeometry(0.016, 0.016, 0.26, 8),
  pencilTip: new ConeGeometry(0.016, 0.045, 8),
  penBody: new CylinderGeometry(0.017, 0.017, 0.25, 8),
  eraser: new BoxGeometry(0.06, 0.036, 0.085),
} as const;

/**
 * Open zippered canvas pencil pouch with brass zipper teeth, pull tab,
 * colored pencils/highlighter, and a VapeProp tucked visibly inside.
 */
export const PencilPouchProp: React.FC<PencilPouchPropProps> = React.memo<PencilPouchPropProps>(
  ({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    scale = 1,
    pouchColor = '#334e68',
    showVape = true,
    vapeBatteryPercent = 64,
    vapeLit = true,
  }) => {
    const pouchMat = useMemo(
      () => getStandardMat(pouchColor, 0.88, 0.02),
      [pouchColor]
    );
    const liningMat = useMemo(() => getStandardMat('#182230', 0.95, 0.01), []);
    const brassMat = useMemo(() => getStandardMat('#d4a756', 0.26, 0.83), []);
    const pencilMat = useMemo(() => getStandardMat('#f4b942', 0.55, 0.02), []);
    const tipMat = useMemo(() => getStandardMat('#e8c89e', 0.7, 0.02), []);
    const penMat = useMemo(() => getStandardMat('#2563eb', 0.4, 0.02), []);
    const eraserMat = useMemo(() => getStandardMat('#f472b6', 0.8, 0.02), []);

    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh
          position={[0, 0.055, 0]}
          geometry={POUCH_GEO.base}
          material={pouchMat}
          castShadow
          receiveShadow
        />
        <mesh
          position={[0, 0.115, 0.105]}
          geometry={POUCH_GEO.longWall}
          material={pouchMat}
          castShadow
        />
        <mesh
          position={[0, 0.115, -0.105]}
          geometry={POUCH_GEO.longWall}
          material={pouchMat}
          castShadow
        />
        {([-0.265, 0.265] as const).map((ex) => (
          <mesh
            key={ex}
            position={[ex, 0.11, 0]}
            geometry={POUCH_GEO.endWall}
            material={pouchMat}
          />
        ))}
        <mesh
          position={[0, 0.092, 0]}
          geometry={POUCH_GEO.lining}
          material={liningMat}
        />

        {([-0.096, 0.096] as const).map((zz) => (
          <mesh
            key={zz}
            position={[0, 0.16, zz]}
            geometry={POUCH_GEO.zipper}
            material={brassMat}
          />
        ))}
        <mesh
          position={[0.295, 0.135, 0.085]}
          rotation={[0.2, 0.3, -0.45]}
          geometry={POUCH_GEO.pullTab}
          material={brassMat}
        />

        <group
          position={[-0.14, 0.115, -0.02]}
          rotation={[0, 0.14, Math.PI / 2 - 0.12]}
        >
          <mesh geometry={POUCH_GEO.pencilBody} material={pencilMat} />
          <mesh
            position={[0, 0.145, 0]}
            geometry={POUCH_GEO.pencilTip}
            material={tipMat}
          />
        </group>
        <mesh
          position={[-0.11, 0.125, 0.04]}
          rotation={[0, -0.1, Math.PI / 2 - 0.06]}
          geometry={POUCH_GEO.penBody}
          material={penMat}
        />
        <mesh
          position={[-0.2, 0.125, 0.02]}
          rotation={[0.1, 0.25, 0.15]}
          geometry={POUCH_GEO.eraser}
          material={eraserMat}
        />

        {showVape && (
          <group
            position={[0.11, 0.135, 0.01]}
            rotation={[0, Math.PI + 0.15, 0]}
          >
            <group rotation={[-Math.PI / 2 + 0.34, 0, 0]} scale={0.14}>
              <VapeProp
                batteryPercent={vapeBatteryPercent}
                bodyColor="#2c3647"
                accentColor="#38bdf8"
                puffIntensity={vapeLit ? 0.65 : 0.08}
                showSmoke={false}
              />
            </group>
          </group>
        )}
      </group>
    );
  }
);
