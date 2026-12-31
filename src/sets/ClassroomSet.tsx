import React, { useMemo } from 'react';
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import { Chalkboard } from './classroom/Chalkboard';
import { DepthOfField } from './classroom/DepthOfField';
import { DeskProp } from './classroom/DeskProp';
import { DigitalWallClock } from './classroom/DigitalWallClock';
import { OverheadStripLights } from './classroom/OverheadStripLights';

export interface ClassroomSetProps {
  /** Time shown on the glowing digital wall clock (default: '09:41') */
  clockTime?: string;
  /** Emissive LED color for the wall clock (default: '#ff784f') */
  clockGlowColor?: string;
  /** Enable subtle bokeh depth-of-field blur (default: true) */
  enableDof?: boolean;
  /** Focus distance from camera in world units (default: 4.8) */
  dofFocus?: number;
  /** Aperture falloff strength for DOF blur (default: 0.0024) */
  dofAperture?: number;
  /** Maximum bokeh blur radius in UV units (default: 0.009) */
  dofMaxBlur?: number;
  /** Render the default built-in desk layout (default: true) */
  showDesks?: boolean;
  /** Render the default chalkboard on the front wall (default: true) */
  showChalkboard?: boolean;
}

let cachedWoodFloorTex: CanvasTexture | null = null;

function getWoodFloorTexture(): CanvasTexture {
  if (cachedWoodFloorTex) {
    return cachedWoodFloorTex;
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#c89b6d';
    ctx.fillRect(0, 0, 512, 512);

    const rows = 8;
    const rowH = 512 / rows;
    const palette = ['#c99a6a', '#be8e5f', '#d1a475', '#c29263'];

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * 128;
      for (let c = -1; c < 3; c++) {
        ctx.fillStyle = palette[(r * 3 + c + 4) % palette.length];
        ctx.fillRect(c * 256 + offset, r * rowH, 256, rowH);

        // Subtle plank border seam
        ctx.strokeStyle = 'rgba(98, 63, 34, 0.25)';
        ctx.lineWidth = 3;
        ctx.strokeRect(c * 256 + offset, r * rowH, 256, rowH);

        // Soft wood grain streaks
        ctx.fillStyle = 'rgba(110, 72, 38, 0.06)';
        ctx.fillRect(c * 256 + offset + 12, r * rowH + rowH * 0.28, 220, 4);
        ctx.fillRect(c * 256 + offset + 48, r * rowH + rowH * 0.66, 175, 3);
      }
    }
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(6, 7);
  texture.needsUpdate = true;
  cachedWoodFloorTex = texture;
  return texture;
}

const DESK_LAYOUT: Array<{
  pos: [number, number, number];
  rotY: number;
  variant: 0 | 1 | 2;
  pencilColor: string;
}> = [
  // Foreground flanking desks (keeps center vertical aisle clear for hero)
  { pos: [-1.52, 0, 1.15], rotY: 0.05, variant: 0, pencilColor: '#f4b942' },
  { pos: [1.58, 0, 1.05], rotY: -0.06, variant: 1, pencilColor: '#6bbf8a' },
  // Midground row
  { pos: [-2.15, 0, -1.75], rotY: 0.02, variant: 2, pencilColor: '#f4b942' },
  { pos: [0.0, 0, -1.75], rotY: -0.02, variant: 0, pencilColor: '#f08a6b' },
  { pos: [2.15, 0, -1.75], rotY: 0.03, variant: 1, pencilColor: '#f4b942' },
  // Back row near chalkboard
  { pos: [-2.15, 0, -4.25], rotY: -0.03, variant: 1, pencilColor: '#6bbf8a' },
  { pos: [0.0, 0, -4.25], rotY: 0.01, variant: 2, pencilColor: '#f4b942' },
  { pos: [2.15, 0, -4.25], rotY: -0.02, variant: 0, pencilColor: '#5c9de6' },
];

const WINDOW_Z_POSITIONS = [-3.9, 0.2];

/**
 * Stylized low-poly 3D classroom set with warm key lighting, soft ambient fill,
 * wooden desks with pencils and erasers, chalkboard, glowing digital wall clock,
 * overhead strip lights, and subtle depth-of-field blur.
 */
export const ClassroomSet: React.FC<ClassroomSetProps> = React.memo(
  ({
    clockTime = '09:41',
    clockGlowColor = '#ff784f',
    enableDof = true,
    dofFocus = 4.8,
    dofAperture = 0.0024,
    dofMaxBlur = 0.009,
    showDesks = true,
    showChalkboard = true,
  }) => {
    const floorTexture = useMemo(() => getWoodFloorTexture(), []);

    const roomWidth = 13;
    const roomDepth = 17;
    const roomHeight = 6.2;
    const backZ = -7.5;
    const centerZ = 1.0;

    return (
      <group>
        {/* Warm cream background & gentle atmospheric depth haze */}
        <color attach="background" args={['#eadbc2']} />
        <fog attach="fog" args={['#ecdec6', 11.5, 25]} />

        {/* Warm key + soft ambient fill lighting rig */}
        <hemisphereLight args={['#fff3db', '#8f6f52', 0.95]} />
        <ambientLight color="#ffefd6" intensity={0.28} />
        <directionalLight
          position={[-5.5, 6.8, 4.8]}
          color="#ffd69c"
          intensity={2.05}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-camera-near={1}
          shadow-camera-far={26}
          shadow-bias={-0.0005}
          shadow-normalBias={0.03}
          shadow-radius={3}
        />
      {/* Subtle cool fill from opposite side for warm/cool separation */}
      <directionalLight position={[6, 4.2, -1.5]} color="#cbe2ff" intensity={0.5} />
      {/* Soft warm overhead classroom bounce */}
      <pointLight
        position={[0, 4.75, 1.4]}
        color="#ffecc7"
        intensity={1.15}
        distance={11}
        decay={2}
      />

      {/* Wood plank floor (y = 0) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, centerZ]} receiveShadow>
        <planeGeometry args={[roomWidth, roomDepth]} />
        <meshStandardMaterial map={floorTexture} roughness={0.78} metalness={0.02} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, roomHeight, centerZ]}>
        <planeGeometry args={[roomWidth, roomDepth]} />
        <meshStandardMaterial color="#f5ede0" roughness={0.9} />
      </mesh>

      {/* Back chalkboard wall (z = -7.5) */}
      <mesh position={[0, roomHeight / 2, backZ]} receiveShadow>
        <planeGeometry args={[roomWidth, roomHeight]} />
        <meshStandardMaterial color="#f2e6cf" roughness={0.88} />
      </mesh>
      {/* Sage lower wainscoting */}
      <mesh position={[0, 0.8, backZ + 0.01]} receiveShadow>
        <planeGeometry args={[roomWidth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      {/* Wooden dado rail & baseboard on back wall */}
      <mesh position={[0, 1.6, backZ + 0.035]}>
        <boxGeometry args={[roomWidth, 0.09, 0.07]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.09, backZ + 0.035]}>
        <boxGeometry args={[roomWidth, 0.18, 0.07]} />
        <meshStandardMaterial color="#9a683e" roughness={0.7} />
      </mesh>

      {/* Left wall with sunlit classroom windows */}
      <mesh
        position={[-roomWidth / 2, roomHeight / 2, centerZ]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[roomDepth, roomHeight]} />
        <meshStandardMaterial color="#f0e3cc" roughness={0.88} />
      </mesh>
      <mesh position={[-roomWidth / 2 + 0.01, 0.8, centerZ]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[roomDepth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      <mesh position={[-roomWidth / 2 + 0.035, 1.6, centerZ]}>
        <boxGeometry args={[0.07, 0.09, roomDepth]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>

      {WINDOW_Z_POSITIONS.map((wz) => (
        <group key={wz} position={[-roomWidth / 2 + 0.05, 3.35, wz]} rotation={[0, Math.PI / 2, 0]}>
          {/* Glowing golden sunlight window pane */}
          <mesh>
            <planeGeometry args={[2.9, 2.35]} />
            <meshBasicMaterial color="#fff0cb" toneMapped={false} />
          </mesh>
          {/* Outer frame */}
          <mesh position={[0, 1.22, 0.04]}>
            <boxGeometry args={[3.14, 0.14, 0.12]} />
            <meshStandardMaterial color="#b98352" roughness={0.62} />
          </mesh>
          <mesh position={[0, -1.22, 0.04]}>
            <boxGeometry args={[3.26, 0.16, 0.18]} />
            <meshStandardMaterial color="#b98352" roughness={0.62} />
          </mesh>
          <mesh position={[-1.5, 0, 0.04]}>
            <boxGeometry args={[0.14, 2.5, 0.12]} />
            <meshStandardMaterial color="#b98352" roughness={0.62} />
          </mesh>
          <mesh position={[1.5, 0, 0.04]}>
            <boxGeometry args={[0.14, 2.5, 0.12]} />
            <meshStandardMaterial color="#b98352" roughness={0.62} />
          </mesh>
          {/* Window mullions */}
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[0.08, 2.35, 0.08]} />
            <meshStandardMaterial color="#c99666" roughness={0.62} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[2.9, 0.08, 0.08]} />
            <meshStandardMaterial color="#c99666" roughness={0.62} />
          </mesh>
        </group>
      ))}

      {/* Right wall */}
      <mesh
        position={[roomWidth / 2, roomHeight / 2, centerZ]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[roomDepth, roomHeight]} />
        <meshStandardMaterial color="#efe0c8" roughness={0.88} />
      </mesh>
      <mesh position={[roomWidth / 2 - 0.01, 0.8, centerZ]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[roomDepth, 1.6]} />
        <meshStandardMaterial color="#96ad98" roughness={0.86} />
      </mesh>
      <mesh position={[roomWidth / 2 - 0.035, 1.6, centerZ]}>
        <boxGeometry args={[0.07, 0.09, roomDepth]} />
        <meshStandardMaterial color="#b47c4b" roughness={0.68} />
      </mesh>

      {/* Hero architectural props */}
      {showChalkboard && <Chalkboard position={[0, 2.58, backZ + 0.05]} />}
      <DigitalWallClock
        position={[0, 4.42, backZ + 0.12]}
        time={clockTime}
        glowColor={clockGlowColor}
      />
      <OverheadStripLights ceilingY={roomHeight} fixtureY={5.42} />

      {/* Low-poly wooden student desks with pencils, erasers, and chairs */}
      {showDesks &&
        DESK_LAYOUT.map((desk, i) => (
          <DeskProp
            key={i}
            position={desk.pos}
            rotation={[0, desk.rotY, 0]}
            supplyVariant={desk.variant}
            pencilColor={desk.pencilColor}
          />
        ))}

      {/* Subtle depth-of-field blur keeping background characters softly out of focus */}
      {enableDof && (
        <DepthOfField
          focus={dofFocus}
          aperture={dofAperture}
          maxblur={dofMaxBlur}
          enabled={enableDof}
        />
      )}
    </group>
  );
});
