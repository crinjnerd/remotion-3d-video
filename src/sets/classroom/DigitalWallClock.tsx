import React, { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export interface DigitalWallClockProps {
  position?: [number, number, number];
  /** Displayed HH:MM text (default: '09:41') */
  time?: string;
  /** Emissive LED glow color (default: '#ff784f') */
  glowColor?: string;
  /** Blink colon deterministically at 1Hz (default: true) */
  blinkColon?: boolean;
}

function createClockTexture(
  time: string,
  glowColor: string,
  showColon: boolean
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte glass screen background
    ctx.fillStyle = '#0d1016';
    ctx.fillRect(0, 0, 512, 192);

    // Very faint unlit segment grid for digital LED authenticity
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.font = 'bold 124px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('88:88', 256, 102);

    // Glowing digits with soft bloom halo
    const displayText = showColon ? time : time.replace(':', ' ');
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 24;
    ctx.fillStyle = glowColor;
    ctx.fillText(displayText, 256, 102);

    // Hot bright core pass
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#fff5ee';
    ctx.fillText(displayText, 256, 102);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Glowing digital classroom wall clock with deterministic Remotion-synced colon blink.
 */
export const DigitalWallClock: React.FC<DigitalWallClockProps> = ({
  position = [0, 4.42, -7.38],
  time = '09:41',
  glowColor = '#ff784f',
  blinkColon = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showColon = blinkColon ? Math.floor(frame / (fps * 0.5)) % 2 === 0 : true;

  const texture = useMemo(
    () => createClockTexture(time, glowColor, showColon),
    [time, glowColor, showColon]
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <group position={position}>
      {/* Matte charcoal bezel housing */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.56, 0.62, 0.16]} />
        <meshStandardMaterial color="#1f232d" roughness={0.42} metalness={0.35} />
      </mesh>

      {/* Recessed glowing LED screen face */}
      <mesh position={[0, 0, 0.084]}>
        <planeGeometry args={[1.38, 0.48]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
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
};
