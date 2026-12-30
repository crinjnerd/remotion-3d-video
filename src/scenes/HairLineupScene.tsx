import React, { useLayoutEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import {
  ChibiCharacter,
  EYE_COLORS,
  GirlCharacter,
  SKIN_TONES,
} from '../characters';

const CameraAim: React.FC<{ target: [number, number, number] }> = ({
  target: [x, y, z],
}) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.lookAt(x, y, z);
    camera.updateProjectionMatrix();
  }, [camera, x, y, z]);
  return null;
};

/**
 * Utility showcase composition displaying all 4 boy hairstyles (top 2 rows)
 * and all 4 girl hairstyles (bottom 2 rows) with diverse skin tones and eye colors.
 */
export const HairLineupScene: React.FC = () => {
  const { width, height } = useVideoConfig();

  const items: Array<{
    label: string;
    row: number;
    col: number;
    isGirl: boolean;
    style:
      | 'boy-swept'
      | 'boy-spiky'
      | 'boy-messy'
      | 'boy-bowl'
      | 'girl-shoulder'
      | 'girl-bob'
      | 'girl-twintails'
      | 'girl-ponytail';
    skin: { readonly skin: string; readonly blush: string };
    hairColor: string;
    topColor: string;
    hairAccent?: string;
    eyeColor: string;
  }> = [
    { label: 'boy-swept', row: 0, col: 0, isGirl: false, style: 'boy-swept', skin: SKIN_TONES.light, hairColor: '#4a3122', topColor: '#ff6b6b', eyeColor: EYE_COLORS.blue },
    { label: 'boy-spiky', row: 0, col: 1, isGirl: false, style: 'boy-spiky', skin: SKIN_TONES.tan, hairColor: '#1e1817', topColor: '#5d8aa8', eyeColor: EYE_COLORS.green },
    { label: 'boy-messy', row: 1, col: 0, isGirl: false, style: 'boy-messy', skin: SKIN_TONES.deep, hairColor: '#1a1412', topColor: '#e8ae48', eyeColor: EYE_COLORS.amber },
    { label: 'boy-bowl', row: 1, col: 1, isGirl: false, style: 'boy-bowl', skin: SKIN_TONES.eastAsian, hairColor: '#262126', topColor: '#6ab08d', eyeColor: EYE_COLORS.brown },
    { label: 'girl-shoulder', row: 2, col: 0, isGirl: true, style: 'girl-shoulder', skin: SKIN_TONES.brown, hairColor: '#241917', topColor: '#8b7ce8', hairAccent: '#ffd166', eyeColor: EYE_COLORS.hazel },
    { label: 'girl-bob', row: 2, col: 1, isGirl: true, style: 'girl-bob', skin: SKIN_TONES.fair, hairColor: '#6b3828', topColor: '#f080a5', eyeColor: EYE_COLORS.skyBlue },
    { label: 'girl-twintails', row: 3, col: 0, isGirl: true, style: 'girl-twintails', skin: SKIN_TONES.eastAsian, hairColor: '#1f1c24', topColor: '#5ec4a8', hairAccent: '#ff7eb6', eyeColor: EYE_COLORS.violet },
    { label: 'girl-ponytail', row: 3, col: 1, isGirl: true, style: 'girl-ponytail', skin: SKIN_TONES.tan, hairColor: '#4c2620', topColor: '#f4a261', hairAccent: '#72efdd', eyeColor: EYE_COLORS.teal },
  ];

  // World positions for the 2x4 grid (top row = 3, bottom row = 0)
  const rowY = [8.4, 5.7, 3.0, 0.3];
  const colX = [-1.45, 1.45];

  return (
    <AbsoluteFill style={{ backgroundColor: '#f5ede0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 44, position: [0, 5.3, 15.8], near: 0.2, far: 45 }}
      >
        <color attach="background" args={['#f5ede0']} />
        <CameraAim target={[0, 5.15, 0]} />
        <hemisphereLight args={['#fff5e1', '#9e8268', 1.15]} />
        <directionalLight
          position={[-6, 10, 8]}
          color="#ffe0b2"
          intensity={1.7}
          castShadow
        />
        <directionalLight position={[6, 5, 5]} color="#d4e8ff" intensity={0.6} />

        {items.map((item) => {
          const pos: [number, number, number] = [colX[item.col], rowY[item.row], 0];
          const rot: [number, number, number] = [0, item.col === 0 ? 0.14 : -0.14, 0];
          if (item.isGirl) {
            return (
              <GirlCharacter
                key={item.label}
                position={pos}
                rotation={rot}
                scale={0.62}
                skinColor={item.skin.skin}
                blushColor={item.skin.blush}
                hairStyle={item.style}
                hairColor={item.hairColor}
                hairAccentColor={item.hairAccent}
                hoodieColor={item.topColor}
                eyeColor={item.eyeColor}
                idleBounce={false}
              />
            );
          }
          return (
            <ChibiCharacter
              key={item.label}
              position={pos}
              rotation={rot}
              scale={0.62}
              skinColor={item.skin.skin}
              blushColor={item.skin.blush}
              hairStyle={item.style}
              hairColor={item.hairColor}
              hoodieColor={item.topColor}
              eyeColor={item.eyeColor}
              idleBounce={false}
            />
          );
        })}
      </ThreeCanvas>

      {/* Crisp label badges aligned directly beneath each character's feet */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          fontFamily: 'system-ui, sans-serif',
          fontWeight: 700,
          color: '#2d2420',
          fontSize: 28,
        }}
      >
        {items.map((item) => {
          const leftPct = item.col === 0 ? 29.8 : 70.2;
          const feetTopPct = ((11.53 - rowY[item.row]) / 12.767) * 100 + 1.2;
          return (
            <div
              key={item.label}
              style={{
                position: 'absolute',
                left: `${leftPct}%`,
                top: `${feetTopPct.toFixed(1)}%`,
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  background: 'rgba(255, 250, 242, 0.94)',
                  borderRadius: 999,
                  padding: '5px 18px',
                  border: '2px solid rgba(74, 49, 34, 0.16)',
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
