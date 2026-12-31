export interface VoiceoverClip {
  fileName: string;
  startFrame: number;
  durationFrames: number;
  startFrom?: number;
  volume?: number;
  playbackRate?: number;
}

export interface CaptionWord {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface CaptionChunk {
  startFrame: number;
  endFrame: number;
  words: CaptionWord[];
}

const FPS = 60;

// Exact durations & word timestamps from Eric (cjVigY5qzO86Huf0OWal, eleven_multilingual_v2, speed=1.08):
// Scene 1 regenerated with "geeeeeked" (stretched "ee"), next_text into Scene 2, rising cadence on "math" (stability=0.45, style=0.35, gain=0.86).
// Scenes 2–3 from the continuous single take (stability=0.60, similarity_boost=0.85, style=0.22).
// Clip 1: mp3 = 2.5078s, lastWordEnd ("math") = 2.461s
// Clip 2: mp3 = 2.5861s, lastWordEnd ("you.") = 2.189s
// Clip 3: mp3 = 1.9853s, lastWordEnd ("7.") = 1.954s
const CLIP1_LAST_WORD_END_SEC = 2.461;
const CLIP2_LAST_WORD_END_SEC = 2.189;
const CLIP3_LAST_WORD_END_SEC = 1.954;

const CLIP1_MP3_SEC = 2.5078;
const CLIP2_MP3_SEC = 2.5861;
const CLIP3_MP3_SEC = 1.9853;

// Consistent, natural audible pause between sentences (matches the continuous take cadence)
const SCENE_GAP_SEC = 0.42; // 25 frames @ 60fps
const END_HOLD_SEC = 0.65; // Final hold after Scene 3 finishes (39 frames @ 60fps)

const SHOT1_START = 0;
const SHOT1_END = Math.ceil(
  Math.max(CLIP1_MP3_SEC, CLIP1_LAST_WORD_END_SEC + SCENE_GAP_SEC) * FPS
); // 173

const SHOT2_START = SHOT1_END;
const SHOT2_END =
  SHOT2_START +
  Math.ceil(
    Math.max(CLIP2_MP3_SEC, CLIP2_LAST_WORD_END_SEC + SCENE_GAP_SEC) * FPS
  ); // 330

const SHOT3_START = SHOT2_END;
const TOTAL_FRAMES =
  SHOT3_START +
  Math.ceil(
    (Math.max(CLIP3_MP3_SEC, CLIP3_LAST_WORD_END_SEC) + END_HOLD_SEC) * FPS
  ); // 487

export const CLASSROOM_ALLERGY_TIMINGS = {
  shot1End: SHOT1_END,
  shot2End: SHOT2_END,
  totalFrames: TOTAL_FRAMES,
} as const;

export const CLASSROOM_ALLERGY_CLIPS: VoiceoverClip[] = [
  {
    fileName: 'classroom-scene-1.mp3',
    startFrame: SHOT1_START,
    volume: 1.0,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT1_START,
      Math.ceil(CLIP1_MP3_SEC * FPS) + 4
    ),
  },
  {
    fileName: 'classroom-scene-2.mp3',
    startFrame: SHOT2_START,
    volume: 1.0,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT2_START,
      Math.ceil(CLIP2_MP3_SEC * FPS) + 4
    ),
  },
  {
    fileName: 'classroom-scene-3.mp3',
    startFrame: SHOT3_START,
    volume: 1.0,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT3_START,
      Math.ceil(CLIP3_MP3_SEC * FPS) + 4
    ),
  },
];

function absWord(
  sceneStartFrame: number,
  word: string,
  startSec: number,
  endSec: number
): CaptionWord {
  return {
    word,
    startFrame: sceneStartFrame + Math.round(startSec * FPS),
    endFrame: sceneStartFrame + Math.round(endSec * FPS),
  };
}

function buildSceneChunks(
  sceneEndFrame: number,
  groups: CaptionWord[][]
): CaptionChunk[] {
  return groups.map((words, idx) => {
    const startFrame = words[0].startFrame;
    const endFrame =
      idx < groups.length - 1 ? groups[idx + 1][0].startFrame : sceneEndFrame;
    return { startFrame, endFrame, words };
  });
}

export const CAPTION_CHUNKS: CaptionChunk[] = [
  // Scene 1: "You're so fucking geeked in math" (Eric, eleven_multilingual_v2, stretched "ee", rising cadence)
  ...buildSceneChunks(SHOT1_END, [
    [
      absWord(SHOT1_START, "You're", 0.0, 0.267),
      absWord(SHOT1_START, 'so', 0.302, 0.418),
    ],
    [
      absWord(SHOT1_START, 'fucking', 0.488, 0.836),
      absWord(SHOT1_START, 'geeked', 0.882, 1.393),
    ],
    [
      absWord(SHOT1_START, 'in', 1.463, 1.556),
      absWord(SHOT1_START, 'math', 1.625, 2.461),
    ],
  ]),
  // Scene 2: "You're sitting in the back so the teacher can't see you." (Eric, eleven_multilingual_v2)
  ...buildSceneChunks(SHOT2_END, [
    [
      absWord(SHOT2_START, "You're", 0.0, 0.203),
      absWord(SHOT2_START, 'sitting', 0.238, 0.482),
    ],
    [
      absWord(SHOT2_START, 'in', 0.517, 0.563),
      absWord(SHOT2_START, 'the', 0.598, 0.668),
      absWord(SHOT2_START, 'back', 0.703, 0.923),
    ],
    [
      absWord(SHOT2_START, 'so', 0.981, 1.086),
      absWord(SHOT2_START, 'the', 1.144, 1.213),
      absWord(SHOT2_START, 'teacher', 1.248, 1.504),
    ],
    [
      absWord(SHOT2_START, "can't", 1.55, 1.736),
      absWord(SHOT2_START, 'see', 1.782, 1.933),
      absWord(SHOT2_START, 'you', 1.968, 2.189),
    ],
  ]),
  // Scene 3: "You've been ripping blinkers since 7." (Eric, eleven_multilingual_v2)
  ...buildSceneChunks(TOTAL_FRAMES, [
    [
      absWord(SHOT3_START, "You've", 0.004, 0.189),
      absWord(SHOT3_START, 'been', 0.213, 0.329),
    ],
    [
      absWord(SHOT3_START, 'ripping', 0.375, 0.63),
      absWord(SHOT3_START, 'blinkers', 0.689, 1.072),
    ],
    [
      absWord(SHOT3_START, 'since', 1.106, 1.304),
      absWord(SHOT3_START, '7', 1.362, 1.954),
    ],
  ]),
];
