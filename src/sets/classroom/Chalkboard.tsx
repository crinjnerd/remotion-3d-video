import React, { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

export interface ChalkboardProps {
  position?: [number, number, number];
  width?: number;
  height?: number;
}

/**
 * Generates a stylized green chalkboard surface with soft chalk dust
 * and cute classroom doodles using an offscreen HTML canvas.
 */
function createChalkboardTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Rich matte slate-green gradient
    const grad = ctx.createLinearGradient(0, 0, 1024, 512);
    grad.addColorStop(0, '#27473a');
    grad.addColorStop(0.5, '#2c4f41');
    grad.addColorStop(1, '#233f34');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle chalk eraser smudge clouds
    ctx.fillStyle = 'rgba(235, 245, 238, 0.055)';
    for (let i = 0; i < 18; i++) {
      const x = 90 + ((i * 197) % 850);
      const y = 70 + ((i * 131) % 370);
      ctx.beginPath();
      ctx.ellipse(x, y, 70 + (i % 4) * 28, 28 + (i % 3) * 14, (i % 5) * 0.12 - 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Chalk typography & doodles
    ctx.strokeStyle = 'rgba(248, 246, 236, 0.78)';
    ctx.fillStyle = 'rgba(248, 246, 236, 0.82)';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Heading
    ctx.font = 'bold 48px "Comic Sans MS", "Chalkboard SE", sans-serif';
    ctx.fillText('POP QUIZ!', 76, 106);

    // Chalk underline
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(74, 122);
    ctx.quadraticCurveTo(210, 130, 326, 118);
    ctx.stroke();

    // Simple formulas
    ctx.font = '38px "Comic Sans MS", "Chalkboard SE", sans-serif';
    ctx.fillStyle = 'rgba(248, 246, 236, 0.72)';
    ctx.fillText('2 + 2 = ?', 86, 214);
    ctx.fillText('a² + b² = c²', 86, 294);
    ctx.fillText('1 + 1 = ???', 86, 376);

    // Yellow chalk star doodle
    ctx.strokeStyle = 'rgba(255, 228, 132, 0.78)';
    ctx.lineWidth = 4;
    const cx = 790;
    const cy = 175;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 48 : 20;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Small diagram box / arrow
    ctx.strokeStyle = 'rgba(173, 225, 255, 0.65)';
    ctx.strokeRect(560, 265, 290, 150);
    ctx.beginPath();
    ctx.moveTo(590, 385);
    ctx.lineTo(660, 315);
    ctx.lineTo(735, 355);
    ctx.lineTo(815, 292);
    ctx.stroke();

    // Soft pastel pink note
    ctx.fillStyle = 'rgba(255, 186, 198, 0.72)';
    ctx.font = 'italic 30px "Comic Sans MS", "Chalkboard SE", sans-serif';
    ctx.fillText('No sleeping!', 588, 128);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Framed green chalkboard with chalk tray, chalk sticks, and felt eraser.
 */
export const Chalkboard: React.FC<ChalkboardProps> = ({
  position = [0, 2.55, -7.42],
  width = 6.2,
  height = 2.65,
}) => {
  const texture = useMemo(() => createChalkboardTexture(), []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  const frameThickness = 0.14;
  const frameDepth = 0.1;

  return (
    <group position={position}>
      {/* Slate board face */}
      <mesh position={[0, 0, 0.025]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Dark backing plate */}
      <mesh position={[0, 0, -0.015]}>
        <boxGeometry args={[width + frameThickness * 2, height + frameThickness * 2, 0.06]} />
        <meshStandardMaterial color="#8d5d36" roughness={0.7} />
      </mesh>

      {/* Wooden oak frame rails */}
      <mesh position={[0, height / 2 + frameThickness / 2, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[width + frameThickness * 2, frameThickness, frameDepth]} />
        <meshStandardMaterial color="#b97d48" roughness={0.62} />
      </mesh>
      <mesh position={[0, -height / 2 - frameThickness / 2, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[width + frameThickness * 2, frameThickness, frameDepth]} />
        <meshStandardMaterial color="#b97d48" roughness={0.62} />
      </mesh>
      <mesh position={[-width / 2 - frameThickness / 2, 0, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
        <meshStandardMaterial color="#b97d48" roughness={0.62} />
      </mesh>
      <mesh position={[width / 2 + frameThickness / 2, 0, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
        <meshStandardMaterial color="#b97d48" roughness={0.62} />
      </mesh>

      {/* Chalk ledge tray */}
      <mesh position={[0, -height / 2 - frameThickness - 0.01, 0.14]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.18, 0.075, 0.24]} />
        <meshStandardMaterial color="#a66c3b" roughness={0.65} />
      </mesh>

      {/* Chalkboard felt eraser */}
      <group position={[-1.4, -height / 2 - frameThickness + 0.07, 0.15]} rotation={[0, 0.12, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.34, 0.06, 0.11]} />
          <meshStandardMaterial color="#d29f66" roughness={0.68} />
        </mesh>
        <mesh position={[0, -0.042, 0]}>
          <boxGeometry args={[0.34, 0.028, 0.11]} />
          <meshStandardMaterial color="#3c3f46" roughness={0.95} />
        </mesh>
      </group>

      {/* Colored chalk sticks on tray */}
      {[
        { x: -0.65, color: '#f8f6f0', rot: 0.08 },
        { x: -0.25, color: '#ffe07d', rot: -0.1 },
        { x: 0.12, color: '#ffadb8', rot: 0.05 },
      ].map((chalk, i) => (
        <mesh
          key={i}
          position={[chalk.x, -height / 2 - frameThickness + 0.042, 0.16]}
          rotation={[0, chalk.rot, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.18, 8]} />
          <meshStandardMaterial color={chalk.color} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
};
