import React, { useMemo } from 'react';
import { BoxGeometry, ConeGeometry, CylinderGeometry } from 'three';
import {
  getFlatStandardMat,
  getStandardMat,
} from '../../characters/sharedResources';

export const DESK_HEIGHT = 1.02;

const TOP_WIDTH = 1.38;
const TOP_DEPTH = 0.86;
const TOP_THICKNESS = 0.085;
const LEG_HALF_X = 0.59;
const LEG_HALF_Z = 0.34;
const LEG_HEIGHT = DESK_HEIGHT - TOP_THICKNESS;

const DESK_GEO = {
  pencilBody: new CylinderGeometry(0.022, 0.022, 0.36, 6),
  pencilWoodCone: new ConeGeometry(0.022, 0.072, 6),
  pencilLeadCone: new ConeGeometry(0.008, 0.022, 6),
  pencilFerrule: new CylinderGeometry(0.0235, 0.0235, 0.036, 6),
  pencilEraser: new CylinderGeometry(0.021, 0.021, 0.034, 6),

  eraserRubber: new BoxGeometry(0.145, 0.044, 0.072),
  eraserSleeve: new BoxGeometry(0.088, 0.048, 0.076),
  eraserStripe: new BoxGeometry(0.06, 0.002, 0.048),

  tabletop: new BoxGeometry(TOP_WIDTH, TOP_THICKNESS, TOP_DEPTH),
  apron: new BoxGeometry(TOP_WIDTH - 0.14, 0.15, TOP_DEPTH - 0.14),
  cubby: new BoxGeometry(TOP_WIDTH - 0.22, 0.035, TOP_DEPTH - 0.2),
  deskLeg: new CylinderGeometry(0.032, 0.032, LEG_HEIGHT, 8),
  deskFoot: new CylinderGeometry(0.04, 0.042, 0.04, 8),
  crossbar: new CylinderGeometry(0.022, 0.022, LEG_HALF_Z * 2, 6),

  notebookPages: new BoxGeometry(0.42, 0.032, 0.32),
  notebookCover: new BoxGeometry(0.43, 0.008, 0.33),
  textbook: new BoxGeometry(0.46, 0.04, 0.34),

  chairSeat: new BoxGeometry(0.64, 0.06, 0.56),
  chairLeg: new CylinderGeometry(0.025, 0.025, 0.54, 8),
  chairPost: new CylinderGeometry(0.024, 0.024, 0.56, 8),
  chairBack: new BoxGeometry(0.66, 0.26, 0.055),
} as const;

const DESK_CORNERS: ReadonlyArray<[number, number]> = [
  [-LEG_HALF_X, -LEG_HALF_Z],
  [LEG_HALF_X, -LEG_HALF_Z],
  [-LEG_HALF_X, LEG_HALF_Z],
  [LEG_HALF_X, LEG_HALF_Z],
];

const CHAIR_CORNERS: ReadonlyArray<[number, number]> = [
  [-0.26, -0.22],
  [0.26, -0.22],
  [-0.26, 0.22],
  [0.26, 0.22],
];

export interface PencilProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}

export const Pencil: React.FC<PencilProps> = React.memo<PencilProps>(
  ({ position = [0, 0.022, 0], rotation = [0, 0, 0], color = '#f4b942' }) => {
    const bodyMat = useMemo(() => getFlatStandardMat(color, 0.5), [color]);
    const woodMat = useMemo(() => getFlatStandardMat('#e8c391', 0.75), []);
    const leadMat = useMemo(() => getStandardMat('#2f3136', 0.45, 0.02), []);
    const ferruleMat = useMemo(() => getStandardMat('#d4a756', 0.35, 0.65), []);
    const eraserMat = useMemo(() => getStandardMat('#ef8a9b', 0.8, 0.02), []);

    return (
      <group position={position} rotation={rotation}>
        <mesh
          rotation={[0, 0, Math.PI / 2]}
          geometry={DESK_GEO.pencilBody}
          material={bodyMat}
        />
        <mesh
          position={[0.215, 0, 0]}
          rotation={[0, 0, -Math.PI / 2]}
          geometry={DESK_GEO.pencilWoodCone}
          material={woodMat}
        />
        <mesh
          position={[0.244, 0, 0]}
          rotation={[0, 0, -Math.PI / 2]}
          geometry={DESK_GEO.pencilLeadCone}
          material={leadMat}
        />
        <mesh
          position={[-0.195, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          geometry={DESK_GEO.pencilFerrule}
          material={ferruleMat}
        />
        <mesh
          position={[-0.228, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          geometry={DESK_GEO.pencilEraser}
          material={eraserMat}
        />
      </group>
    );
  }
);

export interface EraserProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  accentColor?: string;
}

export const Eraser: React.FC<EraserProps> = React.memo<EraserProps>(
  ({
    position = [0, 0.022, 0],
    rotation = [0, 0, 0],
    accentColor = '#4a8fe7',
  }) => {
    const rubberMat = useMemo(() => getStandardMat('#f49fb0', 0.82, 0.02), []);
    const sleeveMat = useMemo(
      () => getStandardMat(accentColor, 0.65, 0.02),
      [accentColor]
    );
    const stripeMat = useMemo(() => getStandardMat('#fff8ef', 0.7, 0.02), []);

    return (
      <group position={position} rotation={rotation}>
        <mesh
          position={[0.015, 0, 0]}
          geometry={DESK_GEO.eraserRubber}
          material={rubberMat}
        />
        <mesh
          position={[-0.022, 0, 0]}
          geometry={DESK_GEO.eraserSleeve}
          material={sleeveMat}
        />
        <mesh
          position={[-0.022, 0.025, 0]}
          geometry={DESK_GEO.eraserStripe}
          material={stripeMat}
        />
      </group>
    );
  }
);

export interface DeskPropProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  woodColor?: string;
  frameColor?: string;
  withChair?: boolean;
  withSupplies?: boolean;
  supplyVariant?: 0 | 1 | 2;
  pencilColor?: string;
}

/**
 * Stylized low-poly wooden classroom desk with shared geometries and pooled materials
 * across all desks in the classroom.
 */
export const DeskProp: React.FC<DeskPropProps> = React.memo<DeskPropProps>(
  ({
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    woodColor = '#c98e57',
    frameColor = '#3f4552',
    withChair = true,
    withSupplies = true,
    supplyVariant = 0,
    pencilColor = '#f4b942',
  }) => {
    const woodMat = useMemo(
      () => getStandardMat(woodColor, 0.62, 0.02),
      [woodColor]
    );
    const apronMat = useMemo(() => getStandardMat('#a76f3f', 0.7, 0.02), []);
    const cubbyMat = useMemo(() => getStandardMat('#b27846', 0.72, 0.02), []);
    const frameMat = useMemo(
      () => getStandardMat(frameColor, 0.49, 0.45),
      [frameColor]
    );
    const footMat = useMemo(() => getStandardMat('#23262f', 0.85, 0.02), []);
    const pagesMat = useMemo(() => getStandardMat('#f8f2e4', 0.85, 0.02), []);
    const coverMat = useMemo(() => getStandardMat('#e87a5d', 0.7, 0.02), []);
    const textbookMat = useMemo(
      () => getStandardMat('#6da4b8', 0.72, 0.02),
      []
    );

    return (
      <group position={position} rotation={rotation}>
        <mesh
          position={[0, DESK_HEIGHT - TOP_THICKNESS / 2, 0]}
          geometry={DESK_GEO.tabletop}
          material={woodMat}
          castShadow
          receiveShadow
        />
        <mesh
          position={[0, DESK_HEIGHT - TOP_THICKNESS - 0.075, 0]}
          geometry={DESK_GEO.apron}
          material={apronMat}
          castShadow
        />
        <mesh
          position={[0, DESK_HEIGHT - 0.23, 0.02]}
          geometry={DESK_GEO.cubby}
          material={cubbyMat}
        />

        {DESK_CORNERS.map(([x, z], idx) => (
          <group key={idx} position={[x, 0, z]}>
            <mesh
              position={[0, LEG_HEIGHT / 2, 0]}
              geometry={DESK_GEO.deskLeg}
              material={frameMat}
              castShadow
            />
            <mesh
              position={[0, 0.02, 0]}
              geometry={DESK_GEO.deskFoot}
              material={footMat}
            />
          </group>
        ))}

        {([-LEG_HALF_X, LEG_HALF_X] as const).map((x) => (
          <mesh
            key={x}
            position={[x, 0.22, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            geometry={DESK_GEO.crossbar}
            material={frameMat}
          />
        ))}

        {withSupplies && supplyVariant === 0 && (
          <group position={[0, DESK_HEIGHT, 0]}>
            <Pencil
              position={[0.24, 0.022, 0.16]}
              rotation={[0, 0.34, 0]}
              color={pencilColor}
            />
            <Pencil
              position={[0.18, 0.022, 0.25]}
              rotation={[0, 0.12, 0]}
              color="#6bbf8a"
            />
            <Eraser
              position={[0.42, 0.024, -0.02]}
              rotation={[0, -0.35, 0]}
              accentColor="#4a8fe7"
            />
            <mesh
              position={[-0.14, 0.016, -0.14]}
              rotation={[0, 0.06, 0]}
              geometry={DESK_GEO.notebookPages}
              material={pagesMat}
            />
            <mesh
              position={[-0.14, 0.034, -0.14]}
              rotation={[0, 0.06, 0]}
              geometry={DESK_GEO.notebookCover}
              material={coverMat}
            />
          </group>
        )}

        {withSupplies && supplyVariant === 1 && (
          <group position={[0, DESK_HEIGHT, 0]}>
            <Pencil
              position={[-0.24, 0.022, 0.14]}
              rotation={[0, -0.45, 0]}
              color={pencilColor}
            />
            <Eraser
              position={[-0.36, 0.024, 0.26]}
              rotation={[0, 0.42, 0]}
              accentColor="#e06c75"
            />
            <mesh
              position={[0.08, 0.02, -0.1]}
              rotation={[0, -0.08, 0]}
              geometry={DESK_GEO.textbook}
              material={textbookMat}
            />
          </group>
        )}

        {withSupplies && supplyVariant === 2 && (
          <group position={[0, DESK_HEIGHT, 0]}>
            <Pencil
              position={[-0.3, 0.022, 0.06]}
              rotation={[0, 1.12, 0]}
              color="#f4b942"
            />
            <Pencil
              position={[0.14, 0.022, 0.24]}
              rotation={[0, -0.12, 0]}
              color="#e6846e"
            />
            <Eraser
              position={[0.36, 0.024, -0.12]}
              rotation={[0, 0.2, 0]}
              accentColor="#58a57a"
            />
          </group>
        )}

        {withChair && (
          <group position={[0, 0, 0.72]}>
            <mesh
              position={[0, 0.56, 0]}
              geometry={DESK_GEO.chairSeat}
              material={woodMat}
              castShadow
              receiveShadow
            />
            {CHAIR_CORNERS.map(([x, z], idx) => (
              <mesh
                key={idx}
                position={[x, 0.27, z]}
                geometry={DESK_GEO.chairLeg}
                material={frameMat}
                castShadow
              />
            ))}
            {([-0.26, 0.26] as const).map((x) => (
              <mesh
                key={x}
                position={[x, 0.84, 0.22]}
                geometry={DESK_GEO.chairPost}
                material={frameMat}
              />
            ))}
            <mesh
              position={[0, 1.0, 0.22]}
              geometry={DESK_GEO.chairBack}
              material={woodMat}
              castShadow
            />
          </group>
        )}
      </group>
    );
  }
);
