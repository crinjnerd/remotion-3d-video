# Remotion 3D Video

Remotion project with `@remotion/three`, React Three Fiber, and Three.js configured for **1080×1920 vertical video (9:16) at 60fps**.

## Structure

```text
remotion-3d-video/
├── public/
│   └── audio/                         # Local audio assets loaded via staticFile("audio/...")
├── src/
│   ├── audio/                         # Audio track wrapper components
│   │   ├── AudioTrack.tsx
│   │   └── index.ts
│   ├── characters/                    # Stylized 3D chibi vinyl-toy characters
│   │   ├── ChibiCharacter.tsx         # Configurable boy/girl base, eye color, pupils, lashes, outfit, legs
│   │   ├── GirlCharacter.tsx          # Clean t-shirt, shoulder-length hair, eyelashes preset
│   │   ├── HairStyles.tsx             # 4 boy + 4 girl hairstyles & pickRandomHairStyle()
│   │   ├── PlaceholderCharacter.tsx
│   │   └── index.ts
│   ├── scenes/                        # Compositions combining sets, characters, and audio
│   │   ├── IntroScene.tsx             # MainVideo: diverse classroom cast & expression beats
│   │   ├── HairLineupScene.tsx        # HairLineup: 2x4 showcase of all 8 hairstyles & presets
│   │   └── index.ts
│   ├── sets/                          # 3D environments, props, lighting, and DOF
│   │   ├── classroom/
│   │   │   ├── Chalkboard.tsx
│   │   │   ├── DepthOfField.tsx
│   │   │   ├── DeskProp.tsx
│   │   │   ├── DigitalWallClock.tsx
│   │   │   └── OverheadStripLights.tsx
│   │   ├── ClassroomSet.tsx
│   │   ├── StudioSet.tsx
│   │   └── index.ts
│   ├── constants.ts                   # 1080x1920, 60fps, and duration defaults
│   ├── Root.tsx                       # Registers MainVideo and HairLineup compositions
│   └── index.ts                       # Remotion entry point
├── remotion.config.ts
├── tsconfig.json
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

## Commands

- `npm run dev` — Open Remotion Studio
- `npm run typecheck` — Run TypeScript type checking
- `npm run build` — Bundle the Remotion project
- `npm run render` — Render `MainVideo` to `out/video.mp4`
