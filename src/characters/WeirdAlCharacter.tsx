import React, { useEffect, useMemo } from 'react';
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  GlossyBlueEye,
  HeadSurfaceAnchor,
  Mouth,
  type MouthShape,
} from './ChibiCharacter';
import { computeAutoBlink } from './eyeTextures';

export interface WeirdAlCharacterProps {
  /** World-space position of the character's feet origin */
  position?: [number, number, number];
  /** World-space rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier (default: 1) */
  scale?: number;
  /** Eye size multiplier for reactions (default: 1) */
  eyeScale?: number;
  /** Expression shape for the mouth (default: 'open-oval') */
  mouthShape?: MouthShape;
  /** Head tilt in radians: single Z roll or [pitchX, yawY, rollZ] */
  headTilt?: number | [number, number, number];
  /** Enable subtle deterministic idle bounce & accordion squeeze (default: true) */
  idleBounce?: boolean;
  /** Bounce speed multiplier in cycles per second (default: 1.05) */
  bounceSpeed?: number;
  /** Vertical bounce height in world units (default: 0.055) */
  bounceAmplitude?: number;
  /** Skin vinyl color (default: '#f2ccb0') */
  skinColor?: string;
  /** Cheek blush color (default: '#f28b92') */
  blushColor?: string;
  /** Iris color (default: '#6b4326' warm hazel-brown) */
  eyeColor?: string;
  /** Curly hair vinyl color (default: '#3b2416' rich dark brown) */
  hairColor?: string;
  /** Hawaiian shirt base color (default: '#0d7377' tropical teal) */
  shirtBaseColor?: string;
  /** Casual pants/jeans color (default: '#283448') */
  pantsColor?: string;
  /** Retro sneaker upper color (default: '#d62828') */
  shoeColor?: string;
  /** Toggle signature red mini accordion (default: true) */
  showAccordion?: boolean;
  /** Toggle classic 1980s mustache (default: false) */
  showMustache?: boolean;
  /** Toggle classic 1980s round-square glasses (default: false) */
  showGlasses?: boolean;
  /** Upper eyelid blink closure 0..1 (default: 0) */
  eyelidClose?: number;
  /** Symmetric squint 0..1 (default: 0) */
  squint?: number;
  /** Enable deterministic frame-driven periodic blinking (default: true) */
  autoBlink?: boolean;
  /** Seed offset for deterministic autoBlink timing (default: 5) */
  blinkSeed?: number;
}

const HEAD_RADIUS = 0.82;
const BODY_Y_OFFSET = 0.22;

/**
 * Generates a vibrant tropical Hawaiian floral button-up shirt texture
 * with hibiscus flowers, palm fronds, and subtle fabric weave.
 */
function createHawaiianShirtTexture(baseHex: string): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle palm leaves
    const leaves = [
      { x: 90, y: 110, r: 0.4, c: '#16a34a' },
      { x: 340, y: 80, r: -0.6, c: '#22c55e' },
      { x: 210, y: 260, r: 0.9, c: '#15803d' },
      { x: 430, y: 290, r: -0.3, c: '#16a34a' },
      { x: 80, y: 390, r: -0.9, c: '#22c55e' },
      { x: 310, y: 430, r: 0.5, c: '#15803d' },
    ];
    for (const lf of leaves) {
      ctx.save();
      ctx.translate(lf.x, lf.y);
      ctx.rotate(lf.r);
      ctx.fillStyle = lf.c;
      ctx.beginPath();
      ctx.ellipse(0, 0, 54, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(26, -18, 34, 10, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-20, 18, 34, 10, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Vibrant hibiscus flowers
    const flowers = [
      { x: 140, y: 95, r: 34, c: '#ff5d5d', core: '#fde047' },
      { x: 390, y: 150, r: 38, c: '#facc15', core: '#ef4444' },
      { x: 70, y: 250, r: 32, c: '#ffffff', core: '#f97316' },
      { x: 275, y: 215, r: 40, c: '#fb7185', core: '#fef08a' },
      { x: 455, y: 410, r: 35, c: '#ff5d5d', core: '#fde047' },
      { x: 190, y: 415, r: 36, c: '#facc15', core: '#dc2626' },
      { x: 45, y: 460, r: 28, c: '#ffffff', core: '#ec4899' },
    ];
    for (const fl of flowers) {
      ctx.save();
      ctx.translate(fl.x, fl.y);
      ctx.fillStyle = fl.c;
      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -fl.r * 0.56, fl.r * 0.36, fl.r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = fl.core;
      ctx.beginPath();
      ctx.arc(0, 0, fl.r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Voluminous shoulder-length curly brown hair mane — Weird Al's signature look.
 */
const CurlyManeHair: React.FC<{ hairColor: string }> = ({ hairColor }) => {
  // Hand-placed curl clusters around the crown, temples, sides, and back for lush silhouette
  const crownCurls: Array<[number, number, number, number]> = [
    [0, 0.78, -0.05, 0.28],
    [-0.28, 0.74, 0.08, 0.26],
    [0.28, 0.74, 0.08, 0.26],
    [-0.5, 0.62, 0.04, 0.26],
    [0.5, 0.62, 0.04, 0.26],
    [-0.24, 0.72, -0.32, 0.28],
    [0.24, 0.72, -0.32, 0.28],
    [0, 0.68, -0.5, 0.29],
    [-0.5, 0.54, -0.34, 0.27],
    [0.5, 0.54, -0.34, 0.27],
    // Playful forehead bangs curl wave (leaving eyes & eyebrows completely visible)
    [-0.18, 0.68, 0.42, 0.21],
    [0.18, 0.68, 0.42, 0.21],
    [-0.42, 0.58, 0.44, 0.22],
    [0.42, 0.58, 0.44, 0.22],
  ];

  // Cascading shoulder-length side & back curls
  const sideCurls: Array<[number, number, number, number]> = [];
  const rows = [
    { y: 0.36, rXZ: 0.84, sz: 0.25 },
    { y: 0.08, rXZ: 0.88, sz: 0.27 },
    { y: -0.22, rXZ: 0.9, sz: 0.28 },
    { y: -0.52, rXZ: 0.86, sz: 0.28 },
    { y: -0.8, rXZ: 0.78, sz: 0.26 },
  ];
  for (const row of rows) {
    // Wrap from left temple around the back to right temple (skipping front face opening)
    const count = 9;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      // Angle around Y: +112° (left cheek) -> 180° (back) -> +248° (right cheek)
      const angle = (Math.PI * 0.58) + t * (Math.PI * 0.84);
      const jitter = ((i % 2 === 0 ? 1 : -1) * 0.045);
      const x = Math.sin(angle) * (row.rXZ + jitter);
      const z = Math.cos(angle) * (row.rXZ + jitter);
      // Keep bottom rows slightly tucked behind cheeks so face reads crisp
      const pullBack = Math.abs(x) > 0.65 && row.y < 0 ? -0.1 : 0;
      sideCurls.push([x, row.y + (i % 2) * 0.05, z + pullBack, row.sz]);
    }
  }

  return (
    <group>
      {/* Inner skull dome cap so no skin gaps show between curls */}
      <mesh position={[0, 0.14, -0.18]} castShadow>
        <sphereGeometry args={[HEAD_RADIUS * 0.96, 24, 18]} />
        <meshStandardMaterial color={hairColor} roughness={0.62} />
      </mesh>
      {/* Crown & forehead curls */}
      {crownCurls.map(([x, y, z, r], i) => (
        <mesh key={`cr-${i}`} position={[x, y, z]} castShadow receiveShadow>
          <sphereGeometry args={[r, 14, 12]} />
          <meshStandardMaterial color={hairColor} roughness={0.55} />
        </mesh>
      ))}
      {/* Cascading shoulder-length curls */}
      {sideCurls.map(([x, y, z, r], i) => (
        <mesh key={`sd-${i}`} position={[x, y, z]} castShadow receiveShadow>
          <sphereGeometry args={[r, 12, 10]} />
          <meshStandardMaterial color={hairColor} roughness={0.58} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Stylized mini red-pearl accordion strapped across Weird Al's torso.
 * Gently squeezes/expands in sync with the idle bounce animation.
 */
const MiniAccordion: React.FC<{ squeeze: number }> = ({ squeeze }) => {
  const bellowsScale = 0.88 + squeeze * 0.18;
  return (
    <group position={[0, 0.04, 0.56]} rotation={[0.08, -0.12, 0.14]}>
      {/* Pleated white bellows in the middle */}
      <group scale={[bellowsScale, 1, 1]}>
        {[-0.14, -0.07, 0, 0.07, 0.14].map((bx, i) => (
          <mesh key={bx} position={[bx, 0, 0]} castShadow>
            <boxGeometry args={[0.055, 0.58, 0.36]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#f5f0e6' : '#cbd5e1'}
              roughness={0.65}
            />
          </mesh>
        ))}
      </group>

      {/* Right treble casing (viewer's left) — glossy pearl red */}
      <group position={[-0.29 * bellowsScale - 0.05, 0, 0.02]}>
        <mesh castShadow>
          <boxGeometry args={[0.18, 0.64, 0.42]} />
          <meshStandardMaterial
            color="#b91c1c"
            metalness={0.35}
            roughness={0.28}
          />
        </mesh>
        {/* Chrome treble grille accent */}
        <mesh position={[-0.092, 0, 0.02]}>
          <boxGeometry args={[0.025, 0.48, 0.24]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* White piano keyboard keys along front edge */}
        <mesh position={[-0.02, 0, 0.225]}>
          <boxGeometry args={[0.14, 0.54, 0.05]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        {/* Black sharp/flat keys */}
        {[-0.18, -0.08, 0.06, 0.16].map((ky) => (
          <mesh key={ky} position={[-0.035, ky, 0.258]}>
            <boxGeometry args={[0.08, 0.05, 0.025]} />
            <meshStandardMaterial color="#111827" roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Left bass casing (viewer's right) — glossy pearl red */}
      <group position={[0.29 * bellowsScale + 0.05, 0, 0.02]}>
        <mesh castShadow>
          <boxGeometry args={[0.18, 0.64, 0.42]} />
          <meshStandardMaterial
            color="#b91c1c"
            metalness={0.35}
            roughness={0.28}
          />
        </mesh>
        {/* White bass button dots */}
        {[-0.16, -0.06, 0.04, 0.14].map((by) =>
          [-0.06, 0.06].map((bz) => (
            <mesh
              key={`${by}-${bz}`}
              position={[0.095, by, bz]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.024, 0.024, 0.02, 10]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.3} />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
};

/**
 * Stylized chibi vinyl-toy Weird Al Yankovic character matching the project's
 * aesthetic:
 * - Oversized spherical head with glossy cartoon eyes & dynamic blinking eyelids
 * - Lush shoulder-length sculpted curly dark-brown hair
 * - Vibrant tropical floral Hawaiian button-up shirt with open collar
 * - Signature mini red-pearl accordion strapped across the front (toggleable)
 * - Optional retro 80s mustache & glasses toggles
 */
export const WeirdAlCharacter: React.FC<WeirdAlCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  eyeScale = 1,
  mouthShape = 'open-oval',
  headTilt = 0.06,
  idleBounce = true,
  bounceSpeed = 1.05,
  bounceAmplitude = 0.055,
  skinColor = '#f2ccb0',
  blushColor = '#f28b92',
  eyeColor = '#6b4326',
  hairColor = '#3b2416',
  shirtBaseColor = '#0d7377',
  pantsColor = '#283448',
  shoeColor = '#d62828',
  showAccordion = true,
  showMustache = false,
  showGlasses = false,
  eyelidClose = 0,
  squint = 0,
  autoBlink = true,
  blinkSeed = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = (frame / fps) * Math.PI * 2 * bounceSpeed;
  const bounceY = idleBounce ? Math.abs(Math.sin(phase)) * bounceAmplitude : 0;
  const squashY = idleBounce ? 1 - Math.sin(phase * 2) * 0.02 : 1;
  const accordionSqueeze = idleBounce ? 0.5 + Math.sin(phase) * 0.5 : 0.5;

  const autoBlinkValue = autoBlink
    ? computeAutoBlink(frame, fps, blinkSeed)
    : 0;
  const effectiveUpper = Math.max(0, Math.min(1, Math.max(eyelidClose, autoBlinkValue, squint * 0.55)));
  const effectiveLower = Math.max(0, Math.min(1, squint * 0.55));

  const [headPitch, headYaw, headRoll] = Array.isArray(headTilt)
    ? headTilt
    : [0, 0, headTilt];

  const shirtTex = useMemo(
    () => createHawaiianShirtTexture(shirtBaseColor),
    [shirtBaseColor],
  );
  useEffect(() => {
    return () => shirtTex.dispose();
  }, [shirtTex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* --- PROPER CHIBI LEGS & RETRO SNEAKERS --- */}
      {[-0.2, 0.2].map((lx) => (
        <group key={lx} position={[lx, 0, 0]}>
          {/* Leg cylinder */}
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.135, 0.125, 0.72, 16]} />
            <meshStandardMaterial color={pantsColor} roughness={0.65} />
          </mesh>
          {/* Sneaker upper */}
          <mesh position={[0, 0.12, 0.08]} castShadow receiveShadow>
            <boxGeometry args={[0.25, 0.16, 0.42]} />
            <meshStandardMaterial color={shoeColor} roughness={0.45} />
          </mesh>
          {/* Cream rubber toe cap & sole */}
          <mesh position={[0, 0.04, 0.09]}>
            <boxGeometry args={[0.27, 0.065, 0.44]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.11, 0.25]} scale={[1.02, 0.68, 0.82]}>
            <sphereGeometry args={[0.118, 12, 10]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.45} />
          </mesh>
        </group>
      ))}

      {/* --- BOUNCING UPPER BODY --- */}
      <group position={[0, BODY_Y_OFFSET + bounceY, 0]} scale={[1, squashY, 1]}>
        {/* Hawaiian button-up shirt capsule torso */}
        <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.46, 0.48, 12, 24]} />
          <meshStandardMaterial map={shirtTex} roughness={0.58} />
        </mesh>

        {/* Open camp collar flaps */}
        {[-0.17, 0.17].map((cx, i) => (
          <mesh
            key={cx}
            position={[cx, 1.44, 0.36]}
            rotation={[0.28, i === 0 ? -0.35 : 0.35, i === 0 ? 0.25 : -0.25]}
            castShadow
          >
            <boxGeometry args={[0.24, 0.14, 0.08]} />
            <meshStandardMaterial color={shirtBaseColor} roughness={0.55} />
          </mesh>
        ))}

        {/* Small white shirt buttons down the center placket */}
        {[1.22, 1.02, 0.82].map((by) => (
          <mesh key={by} position={[0, by, 0.455]}>
            <sphereGeometry args={[0.028, 10, 8]} />
            <meshStandardMaterial color="#fefce8" roughness={0.35} />
          </mesh>
        ))}

        {/* Black leather accordion shoulder straps */}
        {showAccordion &&
          [-0.28, 0.28].map((sx) => (
            <mesh
              key={sx}
              position={[sx, 1.24, 0.36]}
              rotation={[0.38, 0, sx > 0 ? -0.18 : 0.18]}
            >
              <boxGeometry args={[0.075, 0.62, 0.04]} />
              <meshStandardMaterial color="#18181b" roughness={0.55} />
            </mesh>
          ))}

        {/* Mini stylized red accordion */}
        {showAccordion && (
          <group position={[0, 1.0, 0]}>
            <MiniAccordion squeeze={accordionSqueeze} />
          </group>
        )}

        {/* Floating sphere hands (positioned to play accordion when equipped) */}
        <mesh
          position={showAccordion ? [-0.46, 0.98, 0.62] : [-0.72, 0.96, 0.08]}
          castShadow
        >
          <sphereGeometry args={[0.165, 20, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.38} />
        </mesh>
        <mesh
          position={showAccordion ? [0.46, 1.02, 0.6] : [0.72, 0.96, 0.08]}
          castShadow
        >
          <sphereGeometry args={[0.165, 20, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.38} />
        </mesh>

        {/* --- HEAD --- */}
        <group
          position={[0, 2.24, 0]}
          rotation={[headPitch, headYaw, headRoll]}
        >
          {/* Spherical vinyl head */}
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[HEAD_RADIUS, 36, 28]} />
            <meshStandardMaterial color={skinColor} roughness={0.35} />
          </mesh>

          {/* Iconic voluminous curly brown hair */}
          <CurlyManeHair hairColor={hairColor} />

          {/* Oversized glossy cartoon chibi eyes */}
          <HeadSurfaceAnchor yaw={-0.31} pitch={-0.06} radius={HEAD_RADIUS * 0.98}>
            <GlossyBlueEye
              eyeScale={eyeScale}
              irisColor={eyeColor}
              side={-1}
              skinColor={skinColor}
              showEyelashes={false}
              upperLid={effectiveUpper}
              lowerLid={effectiveLower}
              bloodshot={0}
              bloodshotSeed={1}
            />
          </HeadSurfaceAnchor>
          <HeadSurfaceAnchor yaw={0.31} pitch={-0.06} radius={HEAD_RADIUS * 0.98}>
            <GlossyBlueEye
              eyeScale={eyeScale}
              irisColor={eyeColor}
              side={1}
              skinColor={skinColor}
              showEyelashes={false}
              upperLid={effectiveUpper}
              lowerLid={effectiveLower}
              bloodshot={0}
              bloodshotSeed={2}
            />
          </HeadSurfaceAnchor>

          {/* Expressive raised dark brown eyebrows */}
          {[-0.31, 0.31].map((yaw, i) => (
            <HeadSurfaceAnchor
              key={yaw}
              yaw={yaw}
              pitch={-0.34}
              radius={HEAD_RADIUS * 0.995}
            >
              <mesh rotation={[0, 0, Math.PI / 2 + (i === 0 ? -0.16 : 0.16)]}>
                <capsuleGeometry args={[0.028, 0.17, 4, 8]} />
                <meshStandardMaterial color={hairColor} roughness={0.6} />
              </mesh>
            </HeadSurfaceAnchor>
          ))}

          {/* Optional retro 1980s wire glasses */}
          {showGlasses && (
            <group position={[0, 0.08, HEAD_RADIUS * 0.98]}>
              {[-0.27, 0.27].map((gx) => (
                <mesh key={gx} position={[gx, 0, 0]}>
                  <torusGeometry args={[0.185, 0.018, 10, 28]} />
                  <meshStandardMaterial
                    color="#c9a25e"
                    metalness={0.85}
                    roughness={0.22}
                  />
                </mesh>
              ))}
              {/* Nose bridge */}
              <mesh position={[0, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.014, 0.014, 0.18, 8]} />
                <meshStandardMaterial
                  color="#c9a25e"
                  metalness={0.85}
                  roughness={0.22}
                />
              </mesh>
            </group>
          )}

          {/* Soft rosy cheek blush */}
          {[-0.46, 0.46].map((yaw) => (
            <HeadSurfaceAnchor
              key={yaw}
              yaw={yaw}
              pitch={0.18}
              radius={HEAD_RADIUS * 0.995}
            >
              <mesh scale={[1.35, 0.72, 0.2]}>
                <sphereGeometry args={[0.085, 12, 10]} />
                <meshStandardMaterial
                  color={blushColor}
                  transparent
                  opacity={0.48}
                  roughness={0.9}
                />
              </mesh>
            </HeadSurfaceAnchor>
          ))}

          {/* Optional classic 1980s mustache */}
          {showMustache && (
            <HeadSurfaceAnchor yaw={0} pitch={0.17} radius={HEAD_RADIUS * 1.0}>
              <group>
                <mesh position={[-0.085, 0, 0]} rotation={[0, 0, 1.32]}>
                  <capsuleGeometry args={[0.042, 0.12, 6, 10]} />
                  <meshStandardMaterial color={hairColor} roughness={0.6} />
                </mesh>
                <mesh position={[0.085, 0, 0]} rotation={[0, 0, -1.32]}>
                  <capsuleGeometry args={[0.042, 0.12, 6, 10]} />
                  <meshStandardMaterial color={hairColor} roughness={0.6} />
                </mesh>
              </group>
            </HeadSurfaceAnchor>
          )}

          {/* Expressive mouth */}
          <HeadSurfaceAnchor yaw={0} pitch={0.29} radius={HEAD_RADIUS * 0.995}>
            <Mouth shape={mouthShape} />
          </HeadSurfaceAnchor>
        </group>
      </group>
    </group>
  );
};
