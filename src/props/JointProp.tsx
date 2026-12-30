import React, { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface JointPropProps {
  /** World position of the bottom filter tip center */
  position?: [number, number, number];
  /** Rotation in radians */
  rotation?: [number, number, number];
  /** Uniform scale multiplier */
  scale?: number;
  /** Whether the tip is currently lit, glowing red, and producing smoke */
  isLit?: boolean;
  /** Manual override for ember glow & smoke intensity (0..1). Defaults to animated pulse when isLit=true */
  emberIntensity?: number;
  /** Burn progress from 0 (fresh full cone) to 0.7 (mostly smoked down) */
  burnProgress?: number;
  /** Emit rising wispy smoke from the burning tip */
  showSmoke?: boolean;
  /** Show subtle printed label on the tan filter tip */
  showTipLabel?: boolean;
}

/**
 * Generates an unbleached translucent cream rolling-paper texture with subtle
 * natural fiber grain and faint diagonal watermark bands.
 */
function createRollingPaperTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Warm off-white / unbleached cream base
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, '#ebe5d5');
    grad.addColorStop(0.5, '#f2ede0');
    grad.addColorStop(1, '#e6dfd0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle organic fiber grain
    for (let i = 0; i < 1600; i++) {
      const x = (i * 197 + 13) % 512;
      const y = (i * 313 + 29) % 512;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(176, 154, 122, 0.08)' : 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(x, y, (i % 4) + 1, 1);
    }

    // Very faint crisscross watermark lines characteristic of unbleached cones
    ctx.strokeStyle = 'rgba(165, 145, 118, 0.06)';
    ctx.lineWidth = 2;
    for (let y = -512; y < 1024; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + 256);
      ctx.stroke();
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates the warm tan kraft-paper crutch/filter tip texture with vertical
 * muted terracotta-red serif lettering.
 */
function createFilterTipTexture(showLabel: boolean): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Warm golden-tan kraft paper gradient matching reference cone
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#edd4a4');
    grad.addColorStop(0.5, '#e8ca94');
    grad.addColorStop(1, '#dfc085');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle paper grain
    for (let i = 0; i < 650; i++) {
      const x = (i * 151 + 7) % 512;
      const y = (i * 227 + 19) % 256;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(148, 108, 56, 0.07)' : 'rgba(255, 248, 224, 0.14)';
      ctx.fillRect(x, y, 2, 2);
    }

    // Subtle vertical overlapping seam shadow
    ctx.fillStyle = 'rgba(150, 108, 55, 0.12)';
    ctx.fillRect(46, 0, 6, 256);

    if (showLabel) {
      // Muted vertical printed mark along the front face (u ~ 0.25 and 0.75)
      [256].forEach((cx) => {
        ctx.save();
        ctx.translate(cx, 134);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = 'rgba(186, 86, 78, 0.56)';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAW', 0, 0);
        ctx.restore();
      });
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a mottled charred ash and glowing red-orange ember texture for the lit cherry.
 */
function createEmberTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#3b1510';
    ctx.fillRect(0, 0, 256, 256);

    // Hot red-orange center radiating outward
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, '#ff4500');
    grad.addColorStop(0.45, '#dc2626');
    grad.addColorStop(0.78, '#7f1d1d');
    grad.addColorStop(1, '#272322');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Mottled gray-black ash flecks across the cherry
    for (let i = 0; i < 420; i++) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const r = Math.sqrt(i / 420) * 116;
      const x = 128 + Math.cos(angle) * r;
      const y = 128 + Math.sin(angle) * r;
      const sz = 4 + (i % 9);
      ctx.fillStyle =
        i % 4 === 0
          ? 'rgba(255, 110, 40, 0.5)'
          : i % 3 === 0
            ? 'rgba(26, 22, 22, 0.55)'
            : 'rgba(120, 116, 114, 0.25)';
      ctx.beginPath();
      ctx.arc(x, y, sz * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft radial-gradient wispy smoke billboard texture.
 */
function createSmokeSpriteTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, 'rgba(235, 238, 242, 0.88)');
    grad.addColorStop(0.35, 'rgba(210, 214, 220, 0.5)');
    grad.addColorStop(0.7, 'rgba(182, 186, 194, 0.16)');
    grad.addColorStop(1, 'rgba(182, 186, 194, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const SMOKE_PUFFS = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  phaseOffset: i / 24,
  driftX: ((i % 5) - 2) * 0.16 + Math.sin(i * 2.1) * 0.12,
  driftZ: (((i * 3) % 5) - 2) * 0.1 + Math.cos(i * 1.6) * 0.08,
  baseScale: 0.42 + (i % 4) * 0.14,
}));

/**
 * Tapered pre-rolled smokable joint cone matching the unbleached cream & tan
 * filter-tip reference style, featuring:
 * - Warm tan kraft-paper crutch/filter tip with subtle vertical print
 * - Gently flared unbleached translucent cream rolling paper body
 * - Glowing red-orange burning ember cherry with charred ash rim
 * - Deterministic soft wispy smoke rising from the lit tip
 */
export const JointProp: React.FC<JointPropProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  isLit = true,
  emberIntensity,
  burnProgress = 0,
  showSmoke = true,
  showTipLabel = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clampedBurn = Math.max(0, Math.min(0.7, burnProgress));
  const glow =
    emberIntensity !== undefined
      ? Math.max(0, Math.min(1, emberIntensity))
      : isLit
        ? 0.65 + Math.sin((frame / fps) * Math.PI * 3.8) * 0.35
        : 0;

  // Reference cone proportions (total fresh height = 3.8 units)
  const tipH = 0.86;
  const tipRBottom = 0.145;
  const tipRTop = 0.178;

  const fullPaperH = 2.94;
  const paperH = fullPaperH * (1 - clampedBurn);
  const paperRBottom = tipRTop;
  const fullPaperRTop = 0.305;
  const paperRTop =
    paperRBottom + (fullPaperRTop - paperRBottom) * (1 - clampedBurn);

  const ashRimH = 0.11;
  const paperTopY = tipH + paperH;

  const paperTex = useMemo(() => createRollingPaperTexture(), []);
  const tipTex = useMemo(
    () => createFilterTipTexture(showTipLabel),
    [showTipLabel],
  );
  const emberTex = useMemo(() => createEmberTexture(), []);
  const smokeTex = useMemo(() => createSmokeSpriteTexture(), []);

  useEffect(() => {
    return () => {
      paperTex.dispose();
      tipTex.dispose();
      emberTex.dispose();
      smokeTex.dispose();
    };
  }, [paperTex, tipTex, emberTex, smokeTex]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Tan kraft-paper filter / crutch tip (rotated PI so u=0.5 label faces +Z camera) */}
      <mesh
        position={[0, tipH / 2, 0]}
        rotation={[0, Math.PI, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[tipRTop, tipRBottom, tipH, 32]} />
        <meshStandardMaterial map={tipTex} roughness={0.82} metalness={0.02} />
      </mesh>

      {/* Recessed cardboard crutch bottom end */}
      <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[tipRBottom * 0.96, 24]} />
        <meshStandardMaterial color="#cbb07a" roughness={0.95} />
      </mesh>

      {/* Unbleached cream conical rolling-paper body */}
      <mesh position={[0, tipH + paperH / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[paperRTop, paperRBottom, paperH, 32]} />
        <meshStandardMaterial map={paperTex} roughness={0.88} metalness={0.0} />
      </mesh>

      {/* Thin scorched brown transition ring right behind the ash line */}
      {isLit && (
        <mesh position={[0, paperTopY - 0.025, 0]}>
          <cylinderGeometry
            args={[paperRTop * 1.008, paperRTop * 0.996, 0.055, 32]}
          />
          <meshStandardMaterial
            color="#2b1910"
            emissive="#5c1506"
            emissiveIntensity={0.22 + glow * 0.35}
            roughness={0.95}
          />
        </mesh>
      )}

      {/* Charred gray-black ash rim */}
      {isLit && (
        <mesh position={[0, paperTopY + ashRimH / 2, 0]} castShadow>
          <cylinderGeometry
            args={[paperRTop * 0.96, paperRTop * 1.01, ashRimH, 28]}
          />
          <meshStandardMaterial
            color="#3d3a38"
            emissive="#b91c1c"
            emissiveIntensity={0.25 + glow * 0.75}
            roughness={0.98}
          />
        </mesh>
      )}

      {/* Glowing red-orange burning ember cherry dome */}
      {isLit ? (
        <group position={[0, paperTopY + ashRimH, 0]}>
          <mesh scale={[1, 0.44, 1]}>
            <sphereGeometry args={[paperRTop * 0.95, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              map={emberTex}
              color="#ff3b1f"
              emissive="#ef4444"
              emissiveIntensity={1.1 + glow * 2.1}
              roughness={0.85}
            />
          </mesh>
          {/* Inner hotter orange-red glow core */}
          <mesh position={[0, 0.02, 0]} scale={[1, 0.38, 1]}>
            <sphereGeometry args={[paperRTop * 0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#ff6b2b"
              emissive="#ff2d1a"
              emissiveIntensity={1.4 + glow * 2.4}
              roughness={0.7}
            />
          </mesh>
          {/* Subtle red-orange point light illuminating the ash & upper paper */}
          <pointLight
            position={[0, 0.22, 0.16]}
            color="#ff4422"
            intensity={1.1 + glow * 2.0}
            distance={3.8}
          />
        </group>
      ) : (
        /* Unlit closed/packed paper top */
        <mesh position={[0, paperTopY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[paperRTop * 0.98, 28]} />
          <meshStandardMaterial color="#d8cfb8" roughness={0.95} />
        </mesh>
      )}

      {/* --- SOFT RISING WISPY SMOKE --- */}
      {isLit && showSmoke && glow > 0.05 && (
        <group position={[0, paperTopY + ashRimH + 0.12, 0]}>
          {SMOKE_PUFFS.map((puff) => {
            const cycleSpeed = 0.32;
            const life = ((frame / fps) * cycleSpeed + puff.phaseOffset) % 1;

            const y = life * 3.1;
            const spread = Math.pow(life, 1.2);
            const x =
              puff.driftX * spread * 2.0 +
              Math.sin(life * Math.PI * 2.2 + puff.id) * 0.18 * spread;
            const z =
              puff.driftZ * spread * 1.6 +
              Math.cos(life * Math.PI * 1.7 + puff.id) * 0.1 * spread;

            const fadeIn = Math.min(1, life * 7.0);
            const fadeOut = Math.pow(1 - life, 1.5);
            const opacity = fadeIn * fadeOut * (0.28 + glow * 0.22);
            const puffScale = puff.baseScale * (0.85 + life * 3.0);

            return (
              <sprite
                key={puff.id}
                position={[x, y, z]}
                scale={[puffScale, puffScale, 1]}
              >
                <spriteMaterial
                  map={smokeTex}
                  color="#eef2f6"
                  transparent
                  opacity={opacity}
                  depthWrite={false}
                />
              </sprite>
            );
          })}
        </group>
      )}
    </group>
  );
};
