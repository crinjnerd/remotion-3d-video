import React from 'react';

export const BOY_HAIR_STYLES = [
  'boy-swept',
  'boy-spiky',
  'boy-messy',
  'boy-bowl',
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

const HEAD_RADIUS = 0.82;

/**
 * Shared high-set crown & back cap base keeping the forehead, eyebrows,
 * and wide-eyed shocked expressions completely unobstructed.
 */
const BaseHairCap: React.FC<{
  matProps: {
    color: string;
    roughness: number;
    metalness: number;
    clearcoat: number;
    clearcoatRoughness: number;
  };
  backScale?: [number, number, number];
  domeTiltX?: number;
}> = ({ matProps, backScale = [0.85, 0.78, 0.73], domeTiltX = -0.66 }) => (
  <>
    <mesh rotation={[domeTiltX, 0, 0]} castShadow receiveShadow>
      <sphereGeometry
        args={[HEAD_RADIUS + 0.055, 44, 32, 0, Math.PI * 2, 0, Math.PI * 0.52]}
      />
      <meshPhysicalMaterial {...matProps} />
    </mesh>
    <mesh position={[0, 0.05, -0.22]} scale={backScale} castShadow receiveShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshPhysicalMaterial {...matProps} />
    </mesh>
    <mesh position={[0, 0.28, -0.04]} scale={[0.845, 0.68, 0.84]} castShadow receiveShadow>
      <sphereGeometry args={[1, 32, 24]} />
      <meshPhysicalMaterial {...matProps} />
    </mesh>
  </>
);

const Sideburns: React.FC<{
  matProps: {
    color: string;
    roughness: number;
    metalness: number;
    clearcoat: number;
    clearcoatRoughness: number;
  };
}> = ({ matProps }) => (
  <>
    {[-1, 1].map((side) => (
      <group key={side}>
        <mesh
          position={[side * 0.69, 0.32, 0.24]}
          rotation={[0.15, side * 0.25, side * -0.18]}
          scale={[0.18, 0.29, 0.24]}
          castShadow
        >
          <sphereGeometry args={[1, 18, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[side * 0.75, 0.08, 0.19]}
          rotation={[0.22, side * 0.15, side * -0.06]}
          scale={[0.095, 0.22, 0.14]}
          castShadow
        >
          <sphereGeometry args={[1, 16, 14]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
      </group>
    ))}
  </>
);

/**
 * Renders one of 8 stylized sculpted vinyl-toy hairstyles (4 boy, 4 girl).
 */
export const HairStyleMesh: React.FC<HairStyleMeshProps> = ({
  style,
  color,
  accentColor = '#ff7eb6',
}) => {
  const matProps = {
    color,
    roughness: 0.5,
    metalness: 0.02,
    clearcoat: 0.16,
    clearcoatRoughness: 0.42,
  };

  if (style === 'boy-spiky') {
    return (
      <group>
        <BaseHairCap matProps={matProps} />
        <Sideburns matProps={matProps} />
        {/* Chunky stylized anime-chibi spikes fanning upward */}
        {[
          { pos: [0, 0.92, 0.08], rot: [0.32, 0, 0], scale: [0.24, 0.34, 0.24] },
          { pos: [-0.34, 0.84, 0.14], rot: [0.24, -0.18, 0.56], scale: [0.22, 0.32, 0.22] },
          { pos: [0.36, 0.84, 0.14], rot: [0.24, 0.18, -0.56], scale: [0.22, 0.32, 0.22] },
          { pos: [-0.18, 0.72, 0.44], rot: [0.75, -0.1, 0.28], scale: [0.2, 0.28, 0.2] },
          { pos: [0.2, 0.72, 0.44], rot: [0.75, 0.1, -0.28], scale: [0.2, 0.28, 0.2] },
          { pos: [-0.6, 0.64, 0.18], rot: [0.18, -0.32, 0.95], scale: [0.2, 0.28, 0.22] },
          { pos: [0.62, 0.64, 0.18], rot: [0.18, 0.32, -0.95], scale: [0.2, 0.28, 0.22] },
        ].map((s, i) => (
          <mesh
            key={i}
            position={s.pos as [number, number, number]}
            rotation={s.rot as [number, number, number]}
            scale={s.scale as [number, number, number]}
            castShadow
          >
            <coneGeometry args={[1, 1.35, 16]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        ))}
        {/* Crisp front spiky fringe */}
        <mesh
          position={[0.04, 0.52, 0.6]}
          rotation={[0.28, 0.08, -0.15]}
          scale={[0.42, 0.18, 0.2]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 16]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
      </group>
    );
  }

  if (style === 'boy-messy') {
    return (
      <group>
        <BaseHairCap matProps={matProps} domeTiltX={-0.62} />
        <Sideburns matProps={matProps} />
        {/* Soft wavy messy curls clustered around crown & browline */}
        {[
          { pos: [-0.34, 0.56, 0.5], scale: [0.25, 0.22, 0.23] },
          { pos: [-0.02, 0.58, 0.56], scale: [0.28, 0.23, 0.24] },
          { pos: [0.34, 0.54, 0.5], scale: [0.26, 0.22, 0.22] },
          { pos: [-0.52, 0.66, 0.16], scale: [0.24, 0.22, 0.24] },
          { pos: [0.54, 0.65, 0.14], scale: [0.25, 0.23, 0.24] },
          { pos: [-0.18, 0.84, 0.12], scale: [0.27, 0.22, 0.25] },
          { pos: [0.2, 0.84, 0.06], scale: [0.28, 0.24, 0.25] },
          { pos: [0.02, 0.86, -0.22], scale: [0.3, 0.24, 0.26] },
        ].map((curl, i) => (
          <mesh
            key={i}
            position={curl.pos as [number, number, number]}
            scale={curl.scale as [number, number, number]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 20, 18]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        ))}
      </group>
    );
  }

  if (style === 'boy-bowl') {
    return (
      <group>
        <BaseHairCap matProps={matProps} backScale={[0.88, 0.78, 0.8]} domeTiltX={-0.6} />
        {/* Clean rounded bowl fringe curving smoothly across forehead */}
        <mesh
          position={[0, 0.53, 0.42]}
          rotation={[0.18, 0, 0]}
          scale={[0.76, 0.23, 0.42]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 32, 20]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* Tidy side flaps tucked cleanly behind forehead line */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.72, 0.24, 0.16]}
            scale={[0.2, 0.34, 0.36]}
            castShadow
          >
            <sphereGeometry args={[1, 20, 18]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        ))}
      </group>
    );
  }

  if (style === 'girl-shoulder') {
    return (
      <group>
        <BaseHairCap matProps={matProps} backScale={[0.88, 0.82, 0.78]} domeTiltX={-0.65} />

        {/* Soft layered front bangs with natural side parting */}
        <mesh
          position={[0.18, 0.52, 0.58]}
          rotation={[0.28, 0.22, -0.2]}
          scale={[0.42, 0.21, 0.22]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 24, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[-0.26, 0.52, 0.56]}
          rotation={[0.28, -0.26, 0.26]}
          scale={[0.36, 0.2, 0.22]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>

        {/* Smooth rounded back hair falling gracefully BEHIND head & neck to shoulders */}
        <mesh position={[0, -0.42, -0.58]} scale={[0.86, 0.74, 0.34]} castShadow receiveShadow>
          <sphereGeometry args={[1, 32, 24]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>

        {/* Tapered shoulder-length cheek-framing locks curving gently inward */}
        {[-1, 1].map((side) => (
          <group key={side}>
            {/* Upper side curtain framing temple and ear */}
            <mesh
              position={[side * 0.72, 0.04, -0.02]}
              rotation={[0.04, side * 0.08, side * -0.04]}
              scale={[0.22, 0.58, 0.32]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[1, 24, 18]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
            {/* Smooth lower shoulder-length drape tapering gently past jawline */}
            <mesh
              position={[side * 0.69, -0.56, -0.14]}
              rotation={[0.04, 0, side * 0.12]}
              scale={[0.23, 0.5, 0.3]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[1, 24, 18]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
          </group>
        ))}

        {/* Clean proud hair clip accent resting neatly on the right fringe */}
        <mesh position={[0.42, 0.45, 0.74]} rotation={[0.16, 0.46, -0.28]} castShadow>
          <capsuleGeometry args={[0.036, 0.13, 8, 12]} />
          <meshStandardMaterial color={accentColor} roughness={0.32} metalness={0.05} />
        </mesh>
      </group>
    );
  }

  if (style === 'girl-bob') {
    return (
      <group>
        <BaseHairCap matProps={matProps} backScale={[0.88, 0.82, 0.78]} domeTiltX={-0.65} />
        {/* Wispy curved bob bangs */}
        <mesh
          position={[0.1, 0.52, 0.58]}
          rotation={[0.26, 0.16, -0.18]}
          scale={[0.44, 0.2, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[-0.28, 0.52, 0.56]}
          rotation={[0.26, -0.22, 0.24]}
          scale={[0.32, 0.19, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* Rounded chin-length bob back */}
        <mesh position={[0, -0.24, -0.34]} scale={[0.84, 0.48, 0.48]} castShadow receiveShadow>
          <sphereGeometry args={[1, 28, 20]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* Tucked-in chin-length side bob cups */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.72, -0.06, 0.08]}
            rotation={[0.1, 0, side * 0.16]}
            scale={[0.24, 0.54, 0.36]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 24, 18]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        ))}
      </group>
    );
  }

  if (style === 'girl-twintails') {
    return (
      <group>
        <BaseHairCap matProps={matProps} domeTiltX={-0.65} />
        <Sideburns matProps={matProps} />
        {/* Soft split bangs */}
        <mesh
          position={[0.16, 0.52, 0.58]}
          rotation={[0.26, 0.18, -0.22]}
          scale={[0.38, 0.2, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[-0.24, 0.52, 0.56]}
          rotation={[0.26, -0.2, 0.24]}
          scale={[0.36, 0.2, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>

        {/* Bouncy twin pigtails with cute scrunchies */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.78, 0.38, -0.18]}>
            {/* Hair tie scrunchie */}
            <mesh rotation={[0, 0, Math.PI / 2 + side * -0.45]} castShadow>
              <torusGeometry args={[0.14, 0.06, 12, 20]} />
              <meshStandardMaterial color={accentColor} roughness={0.55} />
            </mesh>
            {/* Upper tail puff */}
            <mesh
              position={[side * 0.26, -0.16, -0.06]}
              rotation={[0.1, 0, side * -0.55]}
              scale={[0.26, 0.34, 0.26]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[1, 22, 18]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
            {/* Lower bouncy tail */}
            <mesh
              position={[side * 0.42, -0.58, -0.08]}
              rotation={[0.08, 0, side * -0.18]}
              scale={[0.24, 0.46, 0.24]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[1, 22, 18]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (style === 'girl-ponytail') {
    return (
      <group>
        <BaseHairCap matProps={matProps} domeTiltX={-0.65} />
        <Sideburns matProps={matProps} />
        {/* Sweeping bangs */}
        <mesh
          position={[0.14, 0.52, 0.58]}
          rotation={[0.26, 0.2, -0.22]}
          scale={[0.44, 0.2, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 22, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        <mesh
          position={[-0.28, 0.52, 0.56]}
          rotation={[0.26, -0.26, 0.28]}
          scale={[0.32, 0.19, 0.22]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 18]} />
          <meshPhysicalMaterial {...matProps} />
        </mesh>
        {/* High sporty scrunchie & flowing ponytail behind crown */}
        <group position={[0, 0.58, -0.68]}>
          <mesh rotation={[Math.PI / 2 - 0.5, 0, 0]} castShadow>
            <torusGeometry args={[0.18, 0.068, 12, 22]} />
            <meshStandardMaterial color={accentColor} roughness={0.55} />
          </mesh>
          <mesh
            position={[0, -0.22, -0.28]}
            rotation={[0.55, 0, 0]}
            scale={[0.28, 0.42, 0.26]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 22, 18]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
          <mesh
            position={[0, -0.74, -0.44]}
            rotation={[0.15, 0, 0]}
            scale={[0.24, 0.46, 0.22]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 22, 18]} />
            <meshPhysicalMaterial {...matProps} />
          </mesh>
        </group>
      </group>
    );
  }

  // Default: 'boy-swept'
  return (
    <group>
      <BaseHairCap matProps={matProps} />
      <Sideburns matProps={matProps} />
      {/* Smooth side-parted boyish fringe sweeping across the upper forehead */}
      <mesh
        position={[0.14, 0.52, 0.58]}
        rotation={[0.26, 0.22, -0.24]}
        scale={[0.46, 0.22, 0.24]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1, 24, 18]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <mesh
        position={[0.42, 0.42, 0.56]}
        rotation={[0.3, 0.52, -0.58]}
        scale={[0.26, 0.14, 0.17]}
        castShadow
      >
        <sphereGeometry args={[1, 20, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <mesh
        position={[-0.3, 0.51, 0.56]}
        rotation={[0.28, -0.32, 0.34]}
        scale={[0.34, 0.18, 0.22]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1, 22, 18]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <mesh
        position={[-0.08, 0.44, 0.69]}
        rotation={[0.42, -0.1, -0.28]}
        scale={[0.11, 0.19, 0.11]}
        castShadow
      >
        <sphereGeometry args={[1, 18, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      {/* Subtle sculpted boyish side swoop along the top part */}
      <mesh
        position={[0.12, 0.85, 0.1]}
        rotation={[0.16, 0.18, -0.78]}
        scale={[0.14, 0.3, 0.18]}
        castShadow
      >
        <sphereGeometry args={[1, 18, 16]} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
    </group>
  );
};
