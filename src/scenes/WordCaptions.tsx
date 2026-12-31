import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { CaptionChunk } from './classroomAllergyVoiceover';

export interface WordCaptionsProps {
  chunks: CaptionChunk[];
}

const OUTER_STYLE: React.CSSProperties = {
  pointerEvents: 'none',
  justifyContent: 'flex-end',
  alignItems: 'center',
  paddingBottom: 235,
  paddingLeft: 64,
  paddingRight: 64,
};

const FONT_FAMILY =
  "'Montserrat', 'Arial Black', 'Inter', system-ui, sans-serif";

/**
 * TikTok/Reels-style bold word-by-word caption overlay synchronized to
 * exact ElevenLabs character alignment timestamps.
 */
export const WordCaptions: React.FC<WordCaptionsProps> = React.memo(
  ({ chunks }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    let activeChunk: CaptionChunk | undefined;
    for (let i = 0; i < chunks.length; i++) {
      const c = chunks[i];
      if (frame >= c.startFrame && frame < c.endFrame) {
        activeChunk = c;
        break;
      }
    }
    if (!activeChunk) {
      return null;
    }

    const chunkSpring = spring({
      frame: frame - activeChunk.startFrame,
      fps,
      config: { damping: 14, stiffness: 280, mass: 0.6 },
    });
    const chunkScale = interpolate(chunkSpring, [0, 1], [0.88, 1.0]);

    let activeWordIdx = 0;
    for (let i = 0; i < activeChunk.words.length; i++) {
      const w = activeChunk.words[i];
      if (frame >= w.startFrame && frame < w.endFrame) {
        activeWordIdx = i;
        break;
      }
      if (frame >= w.startFrame) {
        activeWordIdx = i;
      }
    }

    return (
      <AbsoluteFill style={OUTER_STYLE}>
        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 34,
            transform: `scale(${chunkScale})`,
            textAlign: 'center',
          }}
        >
          {activeChunk.words.map((w, idx) => {
            const isActive = idx === activeWordIdx;
            const wordSpring = isActive
              ? spring({
                  frame: Math.max(0, frame - w.startFrame),
                  fps,
                  config: { damping: 14, stiffness: 300, mass: 0.55 },
                })
              : 0;
            const wordScale = isActive
              ? interpolate(wordSpring, [0, 1], [1.0, 1.12])
              : 1.0;

            return (
              <span
                key={`${w.word}-${w.startFrame}`}
                style={{
                  display: 'inline-block',
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 74,
                  lineHeight: 1.12,
                  letterSpacing: '-0.015em',
                  color: isActive ? '#fde047' : '#ffffff',
                  WebkitTextStroke: '14px #000000',
                  paintOrder: 'stroke fill',
                  textShadow: '0 10px 24px rgba(0, 0, 0, 0.72)',
                  transform: `scale(${wordScale})`,
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }
);
