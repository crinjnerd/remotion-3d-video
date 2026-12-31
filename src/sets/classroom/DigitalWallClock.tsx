import React, { useMemo } from 'react';
import {
  BoxGeometry,
  CanvasTexture,
  PlaneGeometry,
  SRGBColorSpace,
} from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { getStandardMat } from '../../characters/sharedResources';

export interface DigitalWallClockProps {
  position?: [number, number, number];
  /** Displayed HH:MM text (default: '09:41') */
  time?: string;
  /** Emissive LED glow color (default: '#ff784f') */
  glowColor?: string;
  /** Blink colon deterministically at 1Hz (default: true) */
  blinkColon?: boolean;
}

const clockTextureCache = new Map<string, CanvasTexture>();
const BEZEL_GEO = new BoxGeometry(1.56, 0.62, 0.16);
const SCREEN_GEO = new PlaneGeometry(1.38, 0.48);

function getClockTexture(
  time: string,
  glowColor: string,
  showColon: boolean
): CanvasTexture {
  const key = `${time}|${glowColor}|${showColon ? '1' : '0'}`;
  const cached = clockTextureCache.get(key);
  if (cached) {
    return cached;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0d1016';
    ctx.fillRect(0, 0, 512, 192);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.font = 'bold 124px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('88:88', 256, 102);

    const displayText = showColon ? time : time.replace(':', ' ');
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 24;
    ctx.fillStyle = glowColor;
    ctx.fillText(displayText, 256, 102);

    ctx.shadowBlur = 6;
    ctx.fillStyle = '#fff5ee';
    ctx.fillText(displayText, 256, 102);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  clockTextureCache.set(key, texture);
  return texture;
}

/**
 * Glowing digital classroom wall clock with pre-cached colon blink textures
 * (zero per-second canvas redraws or GPU texture re-uploads during scrubbing).
 */
export const DigitalWallClock: React.FC<DigitalWallClockProps> = React.memo<DigitalWallClockProps>(
  ({
    position = [0, 4.42, -7.38],
    time = '09:41',
    glowColor = '#ff784f',
    blinkColon = true,
  }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const { onTex, offTex } = useMemo(
      () => ({
        onTex: getClockTexture(time, glowColor, true),
        offTex: getClockTexture(time, glowColor, false),
      }),
      [time, glowColor]
    );

    const showColon = blinkColon
      ? Math.floor(frame / (fps * 0.5)) % 2 === 0
      : true;
    const bezelMat = useMemo(() => getStandardMat('#1f232d', 0.42, 0.35), []);

    return (
      <group position={position}>
        {/* Matte charcoal bezel housing */}
        <mesh geometry={BEZEL_GEO} material={bezelMat} castShadow />

        {/* Recessed glowing LED screen face */}
        <mesh position={[0, 0, 0.084]} geometry={SCREEN_GEO}>
          <meshBasicMaterial
            map={showColon ? onTex : offTex}
            toneMapped={false}
          />
        </mesh>

        {/* Subtle warm wall halo light emitted by the clock */}
        <pointLight
          position={[0, 0, 0.55]}
          color={glowColor}
          intensity={0.9}
          distance={3.2}
          decay={2}
        />
      </group>
    );
  }
);
