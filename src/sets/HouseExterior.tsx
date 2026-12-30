import React, { useEffect, useMemo } from 'react';
import {
  createGrassLawnTexture,
  createRoofShingleTexture,
  createVinylSidingTexture,
} from './house/textures';

export interface HouseExteriorProps {
  /** Vinyl siding base color (default: '#d8e1ea' soft suburban mist-blue) */
  sidingColor?: string;
  /** Decorative shutter & front door accent color (default: '#334861' classic slate navy) */
  shutterColor?: string;
  /** Toggle warm coach porch lights on/off (default: true) */
  porchLightOn?: boolean;
  /** Whether the white picket fence front gate sits slightly ajar (default: false) */
  gateOpen?: boolean;
}

const HOUSE_W = 19.0; // X: -9.5 to +9.5 (matches HouseSet)
const HOUSE_D = 15.4; // Z: -7.7 to +7.7
const SKIRT_H = 0.92; // Raised manufactured home crawlspace skirting
const WALL_H = 3.6;
const EAVE_Y = SKIRT_H + WALL_H; // 4.52
const RIDGE_H = 2.65; // Classic low-slope manufactured home gable (~3.5:12)

const TRIM_WHITE = '#f6f7f9';
const SKIRT_COLOR = '#adb4bc';
const WOOD_DECK = '#a8835c';
const CONCRETE_COLOR = '#d2cec6';

/**
 * Stylized double-hung suburban window with white casing, mullions, and optional shutters.
 */
const HouseWindow: React.FC<{
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  shutterColor: string;
  showShutters?: boolean;
}> = ({
  position,
  rotationY = 0,
  width = 1.9,
  height = 1.65,
  shutterColor,
  showShutters = true,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {/* Outer white casing frame (front face at z = 0.075) */}
    <mesh position={[0, 0, 0.035]} castShadow>
      <boxGeometry args={[width + 0.18, height + 0.18, 0.08]} />
      <meshStandardMaterial color={TRIM_WHITE} roughness={0.48} />
    </mesh>
    {/* Dark reflective sky-tinted glass pane clearly in front of casing */}
    <mesh position={[0, 0, 0.078]}>
      <planeGeometry args={[width - 0.06, height - 0.06]} />
      <meshPhysicalMaterial
        color="#5e87ae"
        roughness={0.08}
        metalness={0.18}
        clearcoat={1.0}
        clearcoatRoughness={0.06}
      />
    </mesh>
    {/* Subtle warm diagonal window reflection glint */}
    <mesh position={[-width * 0.14, height * 0.12, 0.082]} rotation={[0, 0, -0.65]}>
      <planeGeometry args={[width * 0.52, 0.14]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.32} />
    </mesh>
    {/* Horizontal meeting rail & vertical muntins */}
    <mesh position={[0, 0, 0.092]}>
      <boxGeometry args={[width, 0.08, 0.035]} />
      <meshStandardMaterial color={TRIM_WHITE} roughness={0.5} />
    </mesh>
    <mesh position={[0, 0, 0.088]}>
      <boxGeometry args={[0.05, height, 0.028]} />
      <meshStandardMaterial color={TRIM_WHITE} roughness={0.5} />
    </mesh>
    {/* Projecting bottom window sill */}
    <mesh position={[0, -(height / 2 + 0.09), 0.1]} castShadow>
      <boxGeometry args={[width + 0.3, 0.1, 0.16]} />
      <meshStandardMaterial color={TRIM_WHITE} roughness={0.5} />
    </mesh>
    {/* Classic louvered shutters */}
    {showShutters &&
      ([-1, 1] as const).map((side) => (
        <mesh
          key={side}
          position={[side * (width / 2 + 0.31), 0, 0.05]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.38, height + 0.08, 0.06]} />
          <meshStandardMaterial color={shutterColor} roughness={0.62} />
        </mesh>
      ))}
  </group>
);

/**
 * Reusable section of classic white wooden picket fence between (x1, z1) and (x2, z2).
 */
const PicketFenceRun: React.FC<{
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  includeEndPost?: boolean;
}> = ({ x1, z1, x2, z2, includeEndPost = true }) => {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const angleY = -Math.atan2(dz, dx);
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;

  const postSpacing = 3.2;
  const numPosts = Math.max(1, Math.round(len / postSpacing));
  const picketSpacing = 0.28;
  const numPickets = Math.max(2, Math.floor((len - 0.16) / picketSpacing));

  return (
    <group position={[cx, 0, cz]} rotation={[0, angleY, 0]}>
      {/* Upper & lower horizontal rails */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[len, 0.09, 0.06]} />
        <meshStandardMaterial color={TRIM_WHITE} roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[len, 0.09, 0.06]} />
        <meshStandardMaterial color={TRIM_WHITE} roughness={0.62} />
      </mesh>

      {/* Square fence posts with classic chamfered caps */}
      {Array.from({ length: includeEndPost ? numPosts + 1 : numPosts }, (_, i) => {
        const px = -len / 2 + (len / numPosts) * i;
        return (
          <group key={i} position={[px, 0, 0]}>
            <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.16, 1.56, 0.16]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.58} />
            </mesh>
            <mesh position={[0, 1.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.145, 0.12, 4]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.55} />
            </mesh>
          </group>
        );
      })}

      {/* Pointed vertical pickets */}
      {Array.from({ length: numPickets }, (_, i) => {
        const px = -len / 2 + 0.18 + ((len - 0.36) / Math.max(1, numPickets - 1)) * i;
        return (
          <group key={i} position={[px, 0, 0.045]}>
            <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.14, 1.24, 0.036]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.6} />
            </mesh>
            {/* Pointed picket tip */}
            <mesh position={[0, 1.355, 0]} scale={[1, 0.9, 0.25]} castShadow>
              <coneGeometry args={[0.1, 0.14, 4]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/**
 * Stylized leafy suburban shade tree.
 */
const YardTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.26, 0.38, 3.6, 12]} />
      <meshStandardMaterial color="#6e4a30" roughness={0.9} />
    </mesh>
    <mesh position={[0, 4.4, 0]} scale={[1.85, 1.65, 1.8]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#4e8f48" roughness={0.82} flatShading />
    </mesh>
    <mesh position={[0.95, 3.9, 0.4]} scale={[1.2, 1.15, 1.2]} castShadow>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#5ca153" roughness={0.82} flatShading />
    </mesh>
    <mesh position={[-0.85, 4.05, -0.35]} scale={[1.25, 1.1, 1.15]} castShadow>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#437d3d" roughness={0.82} flatShading />
    </mesh>
  </group>
);

/**
 * Exterior of a standard suburban manufactured home matching the 19.0 x 15.4
 * interior HouseSet footprint, complete with lap vinyl siding, perimeter
 * skirting, low-slope gable shingle roof, front porch deck & steps, shutters,
 * foundation landscaping, grassy striped lawn, walkway, mailbox, and white picket fence.
 */
export const HouseExterior: React.FC<HouseExteriorProps> = ({
  sidingColor = '#d8e1ea',
  shutterColor = '#334861',
  porchLightOn = true,
  gateOpen = false,
}) => {
  const sidingTex = useMemo(
    () => createVinylSidingTexture(sidingColor, '#aebbc8', 5, 2),
    [sidingColor]
  );
  const sideSidingTex = useMemo(
    () => createVinylSidingTexture(sidingColor, '#aebbc8', 4, 2),
    [sidingColor]
  );
  const roofTex = useMemo(() => createRoofShingleTexture(7, 4), []);
  const grassTex = useMemo(() => createGrassLawnTexture(8, 8), []);

  useEffect(() => {
    return () => {
      sidingTex.dispose();
      sideSidingTex.dispose();
      roofTex.dispose();
      grassTex.dispose();
    };
  }, [sidingTex, sideSidingTex, roofTex, grassTex]);

  // Roof slope geometry: low-slope double-wide gable running along X axis
  const overhangX = 0.75;
  const overhangZ = 0.85;
  const halfRun = HOUSE_D / 2 + overhangZ; // 8.55
  const slopeLen = Math.hypot(halfRun, RIDGE_H);
  const slopeAngle = Math.atan2(RIDGE_H, halfRun);

  return (
    <group>
      {/* Sunny suburban sky & soft horizon haze */}
      <color attach="background" args={['#b8daf5']} />
      <fog attach="fog" args={['#cfe6f8', 42, 105]} />

      {/* Warm afternoon sunlight + sky/grass hemisphere fill */}
      <hemisphereLight args={['#e8f4ff', '#6da853', 1.1]} />
      <ambientLight color="#fff6ea" intensity={0.28} />
      <directionalLight
        position={[-22, 26, 24]}
        color="#ffe8c4"
        intensity={1.95}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={20}
        shadow-camera-bottom={-18}
        shadow-camera-near={4}
        shadow-camera-far={72}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[18, 12, -16]} color="#cfe4ff" intensity={0.55} />

      {/* Lush grassy yard lawn */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow>
        <planeGeometry args={[95, 95]} />
        <meshStandardMaterial map={grassTex} roughness={0.94} />
      </mesh>

      {/* Suburban concrete sidewalk running across the front outside the fence */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 17.6]} receiveShadow>
        <planeGeometry args={[95, 2.2]} />
        <meshStandardMaterial color={CONCRETE_COLOR} roughness={0.88} />
      </mesh>

      {/* Driveway pad on the far right side */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[12.8, 0.018, 6.2]} receiveShadow>
        <planeGeometry args={[5.2, 24.5]} />
        <meshStandardMaterial color="#b9b7b2" roughness={0.9} />
      </mesh>

      {/* Concrete front walkway connecting porch steps through fence gate to sidewalk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.2, 0.02, 13.7]} receiveShadow>
        <planeGeometry args={[1.95, 7.2]} />
        <meshStandardMaterial color={CONCRETE_COLOR} roughness={0.88} />
      </mesh>

      {/* --- MANUFACTURED HOME BODY (X: -9.5..9.5, Z: -7.7..7.7) --- */}
      <group>
        {/* Raised perimeter crawlspace skirting (signature manufactured home detail) */}
        <mesh position={[0, SKIRT_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[HOUSE_W + 0.06, SKIRT_H, HOUSE_D + 0.06]} />
          <meshStandardMaterial color={SKIRT_COLOR} roughness={0.78} />
        </mesh>
        {/* Subtle dark foundation vents along front skirting */}
        {[-7.2, -4.4, 2.2, 5.2, 7.8].map((vx) => (
          <mesh key={vx} position={[vx, 0.42, HOUSE_D / 2 + 0.045]}>
            <boxGeometry args={[0.72, 0.34, 0.04]} />
            <meshStandardMaterial color="#424952" roughness={0.85} />
          </mesh>
        ))}

        {/* Main horizontal vinyl-siding house box */}
        <mesh position={[0, SKIRT_H + WALL_H / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[HOUSE_W, WALL_H, HOUSE_D]} />
          <meshStandardMaterial attach="material-0" map={sideSidingTex} roughness={0.62} />
          <meshStandardMaterial attach="material-1" map={sideSidingTex} roughness={0.62} />
          <meshStandardMaterial attach="material-2" color={TRIM_WHITE} roughness={0.7} />
          <meshStandardMaterial attach="material-3" color={SKIRT_COLOR} roughness={0.8} />
          <meshStandardMaterial attach="material-4" map={sidingTex} roughness={0.62} />
          <meshStandardMaterial attach="material-5" map={sidingTex} roughness={0.62} />
        </mesh>

        {/* Crisp white vertical corner trim boards on all 4 corners */}
        {[
          [-HOUSE_W / 2, HOUSE_D / 2],
          [HOUSE_W / 2, HOUSE_D / 2],
          [-HOUSE_W / 2, -HOUSE_D / 2],
          [HOUSE_W / 2, -HOUSE_D / 2],
        ].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, SKIRT_H + WALL_H / 2, cz]} castShadow>
            <boxGeometry args={[0.24, WALL_H + 0.08, 0.24]} />
            <meshStandardMaterial color={TRIM_WHITE} roughness={0.5} />
          </mesh>
        ))}

        {/* Clean flat gable end walls on left (-X) and right (+X) with attic vent louvers */}
        {([-1, 1] as const).map((side) => (
          <group
            key={`gable-${side}`}
            position={[side * (HOUSE_W / 2 + 0.01), EAVE_Y, 0]}
            rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <mesh
              position={[0, RIDGE_H * 0.42, 0]}
              scale={[HOUSE_D * 0.96, RIDGE_H * 0.85, 0.08]}
              castShadow
            >
              <coneGeometry args={[0.52, 1, 3]} />
              <meshStandardMaterial color={sidingColor} roughness={0.62} />
            </mesh>
            {/* Small gable attic vent louver */}
            <mesh position={[0, RIDGE_H * 0.46, 0.06]}>
              <boxGeometry args={[0.92, 0.56, 0.05]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.55} />
            </mesh>
            <mesh position={[0, RIDGE_H * 0.46, 0.09]}>
              <boxGeometry args={[0.72, 0.36, 0.03]} />
              <meshStandardMaterial color="#596472" roughness={0.8} />
            </mesh>
          </group>
        ))}

        {/* Low-slope asphalt shingle roof panels (front + back slopes) */}
        <mesh
          position={[0, EAVE_Y + RIDGE_H / 2 - 0.16, halfRun / 2]}
          rotation={[slopeAngle, 0, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[HOUSE_W + overhangX * 2, 0.24, slopeLen]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>
        <mesh
          position={[0, EAVE_Y + RIDGE_H / 2 - 0.16, -halfRun / 2]}
          rotation={[-slopeAngle, 0, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[HOUSE_W + overhangX * 2, 0.24, slopeLen]} />
          <meshStandardMaterial map={roofTex} roughness={0.86} />
        </mesh>

        {/* Roof ridge cap & crisp white front/back rain gutters */}
        <mesh position={[0, EAVE_Y + RIDGE_H - 0.02, 0]} castShadow>
          <boxGeometry args={[HOUSE_W + overhangX * 2 + 0.08, 0.18, 0.42]} />
          <meshStandardMaterial color="#2f353e" roughness={0.82} />
        </mesh>
        {([-1, 1] as const).map((dir) => (
          <mesh key={dir} position={[0, EAVE_Y - 0.22, dir * (HOUSE_D / 2 + overhangZ)]}>
            <boxGeometry args={[HOUSE_W + overhangX * 2, 0.18, 0.16]} />
            <meshStandardMaterial color={TRIM_WHITE} roughness={0.5} />
          </mesh>
        ))}

        {/* Subtle manufactured-home rooftop vent stack & flue pipe */}
        <mesh position={[4.2, EAVE_Y + RIDGE_H - 0.15, -2.0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.85, 12]} />
          <meshStandardMaterial color="#b4bcc6" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[4.2, EAVE_Y + RIDGE_H + 0.3, -2.0]}>
          <coneGeometry args={[0.24, 0.16, 12]} />
          <meshStandardMaterial color="#9ea7b2" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[-5.2, EAVE_Y + RIDGE_H - 0.55, -3.5]} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.65, 10]} />
          <meshStandardMaterial color="#58606c" roughness={0.65} />
        </mesh>

        {/* Front entry door (slate navy with half glass pane & brass knob) */}
        <group position={[-1.2, SKIRT_H + 1.24, HOUSE_D / 2 + 0.03]}>
          {/* White outer door frame */}
          <mesh position={[0, 0.03, 0]} castShadow>
            <boxGeometry args={[1.64, 2.52, 0.09]} />
            <meshStandardMaterial color={TRIM_WHITE} roughness={0.48} />
          </mesh>
          {/* Painted door leaf */}
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[1.38, 2.38, 0.08]} />
            <meshStandardMaterial color={shutterColor} roughness={0.52} />
          </mesh>
          {/* Decorative upper glass lite */}
          <mesh position={[0, 0.56, 0.076]}>
            <planeGeometry args={[0.72, 0.78]} />
            <meshPhysicalMaterial
              color="#7da3c4"
              roughness={0.08}
              clearcoat={1.0}
            />
          </mesh>
          {/* Brass doorknob */}
          <mesh position={[0.48, -0.08, 0.11]}>
            <sphereGeometry args={[0.068, 12, 12]} />
            <meshStandardMaterial color="#dfbc62" roughness={0.28} metalness={0.85} />
          </mesh>
          {/* Warm glowing coach porch light beside front door */}
          <group position={[1.15, 0.55, 0.08]}>
            <mesh>
              <boxGeometry args={[0.16, 0.28, 0.14]} />
              <meshStandardMaterial color="#242930" roughness={0.5} metalness={0.5} />
            </mesh>
            <mesh position={[0, -0.01, 0.04]}>
              <sphereGeometry args={[0.075, 10, 10]} />
              {porchLightOn ? (
                <meshBasicMaterial color="#ffe4a8" toneMapped={false} />
              ) : (
                <meshStandardMaterial color="#9aa4b0" roughness={0.4} />
              )}
            </mesh>
            {porchLightOn && (
              <pointLight
                position={[0, 0, 0.4]}
                color="#ffd38c"
                intensity={1.1}
                distance={5}
                decay={2}
              />
            )}
          </group>
        </group>

        {/* Front windows with classic shutters */}
        <HouseWindow position={[-6.8, SKIRT_H + 1.98, HOUSE_D / 2]} shutterColor={shutterColor} />
        <HouseWindow position={[-4.0, SKIRT_H + 1.98, HOUSE_D / 2]} shutterColor={shutterColor} />
        <HouseWindow position={[2.6, SKIRT_H + 1.98, HOUSE_D / 2]} shutterColor={shutterColor} />
        <HouseWindow position={[6.4, SKIRT_H + 1.98, HOUSE_D / 2]} shutterColor={shutterColor} />

        {/* Side & rear windows */}
        <HouseWindow
          position={[HOUSE_W / 2, SKIRT_H + 1.98, -2.2]}
          rotationY={Math.PI / 2}
          shutterColor={shutterColor}
        />
        <HouseWindow
          position={[HOUSE_W / 2, SKIRT_H + 1.98, 2.8]}
          rotationY={Math.PI / 2}
          width={1.5}
          height={1.4}
          shutterColor={shutterColor}
        />
        <HouseWindow
          position={[-HOUSE_W / 2, SKIRT_H + 1.98, 0]}
          rotationY={-Math.PI / 2}
          shutterColor={shutterColor}
        />
      </group>

      {/* --- FRONT ENTRY PORCH DECK & WOODEN STEPS --- */}
      <group position={[-1.2, 0, HOUSE_D / 2 + 1.3]}>
        {/* Porch platform deck flush with door threshold */}
        <mesh position={[0, SKIRT_H - 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.2, 2.6]} />
          <meshStandardMaterial color={WOOD_DECK} roughness={0.82} />
        </mesh>
        {/* 4 porch support posts underneath deck */}
        {[
          [-1.52, -1.12],
          [1.52, -1.12],
          [-1.52, 1.12],
          [1.52, 1.12],
        ].map(([px, pz], i) => (
          <mesh key={i} position={[px, (SKIRT_H - 0.1) / 2, pz]} castShadow>
            <boxGeometry args={[0.18, SKIRT_H - 0.1, 0.18]} />
            <meshStandardMaterial color="#876646" roughness={0.85} />
          </mesh>
        ))}
        {/* White porch railing posts & side railings */}
        {[-1.56, 1.56].map((rx) => (
          <group key={rx}>
            <mesh position={[rx, SKIRT_H + 0.55, 1.15]} castShadow>
              <boxGeometry args={[0.14, 1.1, 0.14]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.55} />
            </mesh>
            <mesh position={[rx, SKIRT_H + 1.0, 0]} castShadow>
              <boxGeometry args={[0.12, 0.1, 2.4]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.55} />
            </mesh>
            <mesh position={[rx, SKIRT_H + 0.3, 0]}>
              <boxGeometry args={[0.09, 0.08, 2.4]} />
              <meshStandardMaterial color={TRIM_WHITE} roughness={0.55} />
            </mesh>
          </group>
        ))}
        {/* 3 Wooden entry steps descending to front walkway */}
        {[
          { y: 0.58, z: 1.52 },
          { y: 0.35, z: 1.88 },
          { y: 0.12, z: 2.24 },
        ].map((step, i) => (
          <mesh key={i} position={[0, step.y, step.z]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 0.22, 0.4]} />
            <meshStandardMaterial color={WOOD_DECK} roughness={0.82} />
          </mesh>
        ))}
      </group>

      {/* --- FOUNDATION SHRUBS, FLOWERS & AC UNIT --- */}
      {/* Dark mulch bed strips along front skirting */}
      <mesh position={[-5.7, 0.02, HOUSE_D / 2 + 0.85]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.4, 1.5]} />
        <meshStandardMaterial color="#59412e" roughness={0.96} />
      </mesh>
      <mesh position={[4.5, 0.02, HOUSE_D / 2 + 0.85]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 1.5]} />
        <meshStandardMaterial color="#59412e" roughness={0.96} />
      </mesh>
      {/* Trimmed green boxwood shrubs */}
      {[-7.4, -5.7, -4.0, 2.2, 4.3, 6.4].map((sx, idx) => (
        <mesh
          key={sx}
          position={[sx, 0.42, HOUSE_D / 2 + 0.85]}
          scale={[0.62 + (idx % 2) * 0.1, 0.46, 0.55]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#3f7d40' : '#4f8f4b'}
            roughness={0.82}
            flatShading
          />
        </mesh>
      ))}
      {/* Cheerful tiny flower blossoms tucked near front porch */}
      {[
        [-3.2, '#f28482'],
        [-6.6, '#f6bd60'],
        [1.4, '#f6bd60'],
        [5.4, '#e07a9c'],
      ].map(([fx, col], idx) => (
        <mesh key={idx} position={[fx as number, 0.25, HOUSE_D / 2 + 1.25]} castShadow>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color={col as string} roughness={0.75} />
        </mesh>
      ))}

      {/* Classic side AC condenser unit */}
      <group position={[HOUSE_W / 2 + 0.85, 0, -4.8]}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[1.1, 0.16, 1.1]} />
          <meshStandardMaterial color="#a6a49e" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshStandardMaterial color="#bcc2c9" roughness={0.55} metalness={0.25} />
        </mesh>
        <mesh position={[0, 1.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.34, 18]} />
          <meshStandardMaterial color="#2a2f36" roughness={0.65} />
        </mesh>
      </group>

      {/* --- WHITE PICKET FENCE ENCLOSING THE YARD --- */}
      {/* Front fence left of gate */}
      <PicketFenceRun x1={-14.5} z1={15.2} x2={-2.25} z2={15.2} />
      {/* Front fence right of gate */}
      <PicketFenceRun x1={-0.15} z1={15.2} x2={10.1} z2={15.2} />
      {/* Left side fence */}
      <PicketFenceRun x1={-14.5} z1={-11.2} x2={-14.5} z2={15.2} includeEndPost={false} />
      {/* Right side fence */}
      <PicketFenceRun x1={10.1} z1={-11.2} x2={10.1} z2={15.2} includeEndPost={false} />
      {/* Back fence */}
      <PicketFenceRun x1={-14.5} z1={-11.2} x2={10.1} z2={-11.2} includeEndPost={false} />

      {/* Cute swinging white picket front gate */}
      <group position={[-2.25, 0, 15.2]} rotation={[0, gateOpen ? -0.85 : 0, 0]}>
        <PicketFenceRun x1={0} z1={0} x2={2.1} z2={0} includeEndPost={false} />
      </group>

      {/* Classic suburban mailbox right outside the front fence gate */}
      <group position={[0.95, 0, 16.05]}>
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[0.14, 1.44, 0.14]} />
          <meshStandardMaterial color={TRIM_WHITE} roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.48, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.54, 12]} />
          <meshStandardMaterial color="#363c44" roughness={0.45} metalness={0.35} />
        </mesh>
        {/* Little red mail flag */}
        <mesh position={[0.2, 1.56, 0.1]}>
          <boxGeometry args={[0.025, 0.22, 0.1]} />
          <meshStandardMaterial color="#c9433b" roughness={0.5} />
        </mesh>
      </group>

      {/* Flanking leafy suburban shade trees */}
      <YardTree position={[-12.2, 0, 11.4]} scale={1.15} />
      <YardTree position={[-11.8, 0, -8.5]} scale={1.05} />
      <YardTree position={[13.8, 0, -9.2]} scale={1.2} />

      {/* Soft stylized puffy clouds drifting high in the sky */}
      {[
        [-14, 16, -24, 1.4],
        [10, 18.5, -26, 1.8],
        [2, 14.5, -28, 1.15],
      ].map(([cx, cy, cz, s], idx) => (
        <group key={idx} position={[cx, cy, cz]} scale={s}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[1.4, 16, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-1.3, -0.25, 0.1]}>
            <sphereGeometry args={[1.05, 14, 10]} />
            <meshBasicMaterial color="#f8fbff" />
          </mesh>
          <mesh position={[1.3, -0.2, -0.1]}>
            <sphereGeometry args={[1.15, 14, 10]} />
            <meshBasicMaterial color="#f8fbff" />
          </mesh>
        </group>
      ))}
    </group>
  );
};
