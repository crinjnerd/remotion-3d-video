import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface HudPill {
  startFrame: number;
  endFrame: number;
  eyebrow?: string;
  title: string;
  tone?: 'dark' | 'alert' | 'success' | 'gold';
}

export interface FriedHudOverlayProps {
  pills: HudPill[];
}

const OUTER_STYLE: React.CSSProperties = {
  pointerEvents: 'none',
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingTop: 108,
  paddingLeft: 48,
  paddingRight: 48,
};

const FONT_FAMILY = "'Montserrat', 'Inter', system-ui, sans-serif";

const TONE_STYLES: Record<
  NonNullable<HudPill['tone']>,
  { bg: string; border: string; eyebrow: string; text: string }
> = {
  dark: {
    bg: 'rgba(15, 23, 42, 0.92)',
    border: 'rgba(148, 163, 184, 0.42)',
    eyebrow: '#fde047',
    text: '#f8fafc',
  },
  alert: {
    bg: 'rgba(185, 28, 28, 0.94)',
    border: 'rgba(254, 202, 202, 0.65)',
    eyebrow: '#fef08a',
    text: '#ffffff',
  },
  success: {
    bg: 'rgba(21, 128, 61, 0.94)',
    border: 'rgba(187, 247, 208, 0.65)',
    eyebrow: '#fde047',
    text: '#ffffff',
  },
  gold: {
    bg: 'rgba(15, 23, 42, 0.94)',
    border: '#facc15',
    eyebrow: '#facc15',
    text: '#fef9c3',
  },
};

/**
 * nicosfried-style top pill context HUD badge rendered cleanly above the frame
 * without obstructing captions at the bottom.
 */
export const FriedHudOverlay: React.FC<FriedHudOverlayProps> = React.memo(
  ({ pills }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const active = pills.find((p) => frame >= p.startFrame && frame < p.endFrame);
    if (!active) {
      return null;
    }

    const enter = spring({
      frame: frame - active.startFrame,
      fps,
      config: { damping: 14, stiffness: 260, mass: 0.65 },
    });
    const scale = interpolate(enter, [0, 1], [0.84, 1.0]);
    const translateY = interpolate(enter, [0, 1], [-18, 0]);
    const opacity = interpolate(
      frame,
      [active.startFrame, active.startFrame + 6, active.endFrame - 6, active.endFrame],
      [0, 1, 1, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const tone = TONE_STYLES[active.tone ?? 'dark'];

    return (
      <AbsoluteFill style={OUTER_STYLE}>
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            background: tone.bg,
            border: `3px solid ${tone.border}`,
            borderRadius: 24,
            padding: active.eyebrow ? '12px 34px 14px' : '14px 36px',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
            transform: `translateY(${translateY}px) scale(${scale})`,
            opacity,
            maxWidth: 920,
            textAlign: 'center',
          }}
        >
          {active.eyebrow && (
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: tone.eyebrow,
              }}
            >
              {active.eyebrow}
            </span>
          )}
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 38,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              color: tone.text,
            }}
          >
            {active.title}
          </span>
        </div>
      </AbsoluteFill>
    );
  }
);
