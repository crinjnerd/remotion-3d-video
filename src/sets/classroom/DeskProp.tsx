import React from 'react';

export const DESK_HEIGHT = 1.02;

export interface PencilProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}

/**
 * Low-poly hexagonal wooden pencil resting horizontally along the X axis.
 */
export const Pencil: React.FC<PencilProps> = ({
  position = [0, 0.022, 0],
  rotation = [0, 0, 0],
  color = '#f4b942',
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Hexagonal painted body */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.36, 6]} />
        <meshStandardMaterial color={color} roughness={0.5} flatShading />
      </mesh>
      {/* Wood-shaved cone tip */}
      <mesh position={[0.215, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.022, 0.072, 6]} />
        <meshStandardMaterial color="#e8c391" roughness={0.75} flatShading />
      </mesh>
      {/* Graphite tip */}
      <mesh position={[0.244, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.008, 0.022, 6]} />
        <meshStandardMaterial color="#2f3136" roughness={0.45} />
      </mesh>
      {/* Brass ferrule */}
      <mesh position={[-0.195, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.0235, 0.0235, 0.036, 8]} />
        <meshStandardMaterial color="#d4a756" roughness={0.35} metalness={0.65} />
      </mesh>
      {/* Pink eraser cap */}
      <mesh position={[-0.228, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.021, 0.021, 0.034, 8]} />
        <meshStandardMaterial color="#ef8a9b" roughness={0.8} />
      </mesh>
    </group>
  );
};

export interface EraserProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  accentColor?: string;
}

/**
 * Low-poly rectangular school eraser with a two-tone paper sleeve.
 */
export const Eraser: React.FC<EraserProps> = ({
  position = [0, 0.022, 0],
  rotation = [0, 0, 0],
  accentColor = '#4a8fe7',
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Soft pink rubber block */}
      <mesh position={[0.015, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.145, 0.044, 0.072]} />
        <meshStandardMaterial color="#f49fb0" roughness={0.82} />
      </mesh>
      {/* Paper sleeve band */}
      <mesh position={[-0.022, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.088, 0.048, 0.076]} />
        <meshStandardMaterial color={accentColor} roughness={0.65} />
      </mesh>
      {/* White stripe label on sleeve */}
      <mesh position={[-0.022, 0.025, 0]}>
        <boxGeometry args={[0.06, 0.002, 0.048]} />
        <meshStandardMaterial color="#fff8ef" roughness={0.7} />
      </mesh>
    </group>
  );
};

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
 * Stylized low-poly wooden classroom desk with tubular steel frame,
 * under-desk cubby shelf, optional matching chair, pencils, and erasers.
 * Bottom of legs rests flush at y = 0.
 */
export const DeskProp: React.FC<DeskPropProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  woodColor = '#c98e57',
  frameColor = '#3f4552',
  withChair = true,
  withSupplies = true,
  supplyVariant = 0,
  pencilColor = '#f4b942',
}) => {
  const topWidth = 1.38;
  const topDepth = 0.86;
  const topThickness = 0.085;
  const legHalfX = 0.59;
  const legHalfZ = 0.34;
  const legHeight = DESK_HEIGHT - topThickness;

  return (
    <group position={position} rotation={rotation}>
      {/* Wooden tabletop */}
      <mesh position={[0, DESK_HEIGHT - topThickness / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[topWidth, topThickness, topDepth]} />
        <meshStandardMaterial color={woodColor} roughness={0.62} metalness={0.02} />
      </mesh>

      {/* Subtle darker chamfer rim / apron below tabletop */}
      <mesh position={[0, DESK_HEIGHT - topThickness - 0.075, 0]} castShadow receiveShadow>
        <boxGeometry args={[topWidth - 0.14, 0.15, topDepth - 0.14]} />
        <meshStandardMaterial color="#a76f3f" roughness={0.7} />
      </mesh>

      {/* Lower wooden book cubby shelf */}
      <mesh position={[0, DESK_HEIGHT - 0.23, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[topWidth - 0.22, 0.035, topDepth - 0.2]} />
        <meshStandardMaterial color="#b27846" roughness={0.72} />
      </mesh>

      {/* Steel tubular legs */}
      {[
        [-legHalfX, -legHalfZ],
        [legHalfX, -legHalfZ],
        [-legHalfX, legHalfZ],
        [legHalfX, legHalfZ],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, legHeight / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.032, 0.032, legHeight, 8]} />
            <meshStandardMaterial color={frameColor} roughness={0.48} metalness={0.45} />
          </mesh>
          {/* Rubber floor foot */}
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.04, 0.042, 0.04, 8]} />
            <meshStandardMaterial color="#23262f" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Side crossbars */}
      {[-legHalfX, legHalfX].map((x) => (
        <mesh key={x} position={[x, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, legHalfZ * 2, 8]} />
          <meshStandardMaterial color={frameColor} roughness={0.5} metalness={0.45} />
        </mesh>
      ))}

      {/* Optional pencils & eraser props resting flush on the tabletop */}
      {withSupplies && supplyVariant === 0 && (
        <group position={[0, DESK_HEIGHT, 0]}>
          <Pencil position={[0.24, 0.022, 0.16]} rotation={[0, 0.34, 0]} color={pencilColor} />
          <Pencil position={[0.18, 0.022, 0.25]} rotation={[0, 0.12, 0]} color="#6bbf8a" />
          <Eraser position={[0.42, 0.024, -0.02]} rotation={[0, -0.35, 0]} accentColor="#4a8fe7" />
          {/* Little notebook */}
          <mesh position={[-0.14, 0.016, -0.14]} rotation={[0, 0.06, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.032, 0.32]} />
            <meshStandardMaterial color="#f8f2e4" roughness={0.85} />
          </mesh>
          <mesh position={[-0.14, 0.034, -0.14]} rotation={[0, 0.06, 0]} castShadow>
            <boxGeometry args={[0.43, 0.008, 0.33]} />
            <meshStandardMaterial color="#e87a5d" roughness={0.7} />
          </mesh>
        </group>
      )}

      {withSupplies && supplyVariant === 1 && (
        <group position={[0, DESK_HEIGHT, 0]}>
          <Pencil position={[-0.24, 0.022, 0.14]} rotation={[0, -0.45, 0]} color={pencilColor} />
          <Eraser position={[-0.36, 0.024, 0.26]} rotation={[0, 0.42, 0]} accentColor="#e06c75" />
          <mesh position={[0.08, 0.02, -0.1]} rotation={[0, -0.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.46, 0.04, 0.34]} />
            <meshStandardMaterial color="#6da4b8" roughness={0.72} />
          </mesh>
        </group>
      )}

      {withSupplies && supplyVariant === 2 && (
        <group position={[0, DESK_HEIGHT, 0]}>
          <Pencil position={[-0.3, 0.022, 0.06]} rotation={[0, 1.12, 0]} color="#f4b942" />
          <Pencil position={[0.14, 0.022, 0.24]} rotation={[0, -0.12, 0]} color="#e6846e" />
          <Eraser position={[0.36, 0.024, -0.12]} rotation={[0, 0.2, 0]} accentColor="#58a57a" />
        </group>
      )}

      {/* Matching stylized wooden student chair positioned behind desk (+Z facing -Z chalkboard) */}
      {withChair && (
        <group position={[0, 0, 0.72]}>
          {/* Seat */}
          <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.64, 0.06, 0.56]} />
            <meshStandardMaterial color={woodColor} roughness={0.62} />
          </mesh>
          {/* Chair legs */}
          {[
            [-0.26, -0.22],
            [0.26, -0.22],
            [-0.26, 0.22],
            [0.26, 0.22],
          ].map(([x, z], idx) => (
            <mesh key={idx} position={[x, 0.27, z]} castShadow receiveShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.54, 8]} />
              <meshStandardMaterial color={frameColor} roughness={0.5} metalness={0.45} />
            </mesh>
          ))}
          {/* Backrest posts */}
          {[-0.26, 0.26].map((x) => (
            <mesh key={x} position={[x, 0.84, 0.22]} castShadow>
              <cylinderGeometry args={[0.024, 0.024, 0.56, 8]} />
              <meshStandardMaterial color={frameColor} roughness={0.5} metalness={0.45} />
            </mesh>
          ))}
          {/* Wooden backrest slat */}
          <mesh position={[0, 1.0, 0.22]} castShadow receiveShadow>
            <boxGeometry args={[0.66, 0.26, 0.055]} />
            <meshStandardMaterial color={woodColor} roughness={0.62} />
          </mesh>
        </group>
      )}
    </group>
  );
};
