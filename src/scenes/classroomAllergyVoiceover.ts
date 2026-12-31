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

// Exact durations & last-word timestamps from ElevenLabs Liam (eleven_v3) /with-timestamps + ffprobe:
// All 3 clips use eleven_v3 with "[cool, nonchalant, slightly slurred]" (stability: 0.5, similarity_boost: 0.78)
// Clip 1: mp3 = 2.4294s, onset ~0.14s, trimmed 7 frames (0.1167s), lastWordEnd = 2.401s
// Clip 2 ("so"): mp3 = 2.5078s, firstWordStart = 0.133s, trimmed 8 frames (0.1333s), lastWordEnd = 2.513s
// Clip 3: mp3 = 2.1159s, onset ~0.10s, trimmed 3 frames (0.0500s), lastWordEnd = 2.115s
const CLIP1_START_FROM_FRAMES = 7;
const CLIP1_TRIM_SEC = CLIP1_START_FROM_FRAMES / FPS;
const CLIP1_MP3_SEC = 2.4294 - CLIP1_TRIM_SEC;
const CLIP1_LAST_WORD_END_SEC = 2.401 - CLIP1_TRIM_SEC;

const CLIP2_START_FROM_FRAMES = 8;
const CLIP2_TRIM_SEC = CLIP2_START_FROM_FRAMES / FPS;
const CLIP2_PLAYBACK_RATE = 1.0;
const CLIP2_MP3_SEC = (2.5078 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE;
const CLIP2_LAST_WORD_END_SEC = (2.513 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE;

const CLIP3_START_FROM_FRAMES = 3;
const CLIP3_TRIM_SEC = CLIP3_START_FROM_FRAMES / FPS;
const CLIP3_MP3_SEC = 2.1159 - CLIP3_TRIM_SEC;
const CLIP3_LAST_WORD_END_SEC = 2.115 - CLIP3_TRIM_SEC;

const SCENE_GAP_SEC = 0.45; // Breathing room pause between scenes (27 frames @ 60fps)
const END_HOLD_SEC = 0.7; // Final hold after Scene 3 finishes (42 frames @ 60fps)

const SHOT1_START = 0;
const SHOT1_END = Math.ceil(
  (Math.max(CLIP1_MP3_SEC, CLIP1_LAST_WORD_END_SEC) + SCENE_GAP_SEC) * FPS
); // 166

const SHOT2_START = SHOT1_END;
const SHOT2_END =
  SHOT2_START +
  Math.ceil(
    (Math.max(CLIP2_MP3_SEC, CLIP2_LAST_WORD_END_SEC) + SCENE_GAP_SEC) * FPS
  ); // 336

const SHOT3_START = SHOT2_END;
const TOTAL_FRAMES =
  SHOT3_START +
  Math.ceil(
    (Math.max(CLIP3_MP3_SEC, CLIP3_LAST_WORD_END_SEC) + END_HOLD_SEC) * FPS
  ); // 502

export const CLASSROOM_ALLERGY_TIMINGS = {
  shot1End: SHOT1_END,
  shot2End: SHOT2_END,
  totalFrames: TOTAL_FRAMES,
} as const;

export const CLASSROOM_ALLERGY_CLIPS: VoiceoverClip[] = [
  {
    fileName: 'classroom-scene-1.mp3',
    startFrame: SHOT1_START,
    startFrom: CLIP1_START_FROM_FRAMES,
    volume: 1.55,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT1_START,
      Math.ceil(CLIP1_MP3_SEC * FPS) + 6
    ),
  },
  {
    fileName: 'classroom-scene-2.mp3',
    startFrame: SHOT2_START,
    startFrom: CLIP2_START_FROM_FRAMES,
    volume: 1.33,
    playbackRate: CLIP2_PLAYBACK_RATE,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT2_START,
      Math.ceil(CLIP2_MP3_SEC * FPS) + 6
    ),
  },
  {
    fileName: 'classroom-scene-3.mp3',
    startFrame: SHOT3_START,
    startFrom: CLIP3_START_FROM_FRAMES,
    volume: 1.55,
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT3_START,
      Math.ceil(CLIP3_MP3_SEC * FPS) + 6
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
  // Scene 1: "You're so fucking geeked in math" (eleven_v3)
  ...buildSceneChunks(SHOT1_END, [
    [
      absWord(SHOT1_START, "You're", 0.0, 0.241 - CLIP1_TRIM_SEC),
      absWord(
        SHOT1_START,
        'so',
        0.321 - CLIP1_TRIM_SEC,
        0.481 - CLIP1_TRIM_SEC
      ),
    ],
    [
      absWord(
        SHOT1_START,
        'fucking',
        0.561 - CLIP1_TRIM_SEC,
        1.201 - CLIP1_TRIM_SEC
      ),
      absWord(
        SHOT1_START,
        'geeked',
        1.249 - CLIP1_TRIM_SEC,
        1.521 - CLIP1_TRIM_SEC
      ),
    ],
    [
      absWord(
        SHOT1_START,
        'in',
        1.574 - CLIP1_TRIM_SEC,
        1.681 - CLIP1_TRIM_SEC
      ),
      absWord(
        SHOT1_START,
        'math',
        1.809 - CLIP1_TRIM_SEC,
        2.401 - CLIP1_TRIM_SEC
      ),
    ],
  ]),
  // Scene 2: "You're sitting in the back so the teacher can't see you" (eleven_v3, natural 1.0x)
  ...buildSceneChunks(SHOT2_END, [
    [
      absWord(
        SHOT2_START,
        "You're",
        0.0,
        (0.273 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'sitting',
        (0.303 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (0.513 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
    ],
    [
      absWord(
        SHOT2_START,
        'in',
        (0.54 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (0.593 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'the',
        (0.633 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (0.753 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'back',
        (0.817 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (1.073 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
    ],
    [
      absWord(
        SHOT2_START,
        'so',
        (1.126 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (1.233 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'the',
        (1.273 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (1.393 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'teacher',
        (1.433 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (1.713 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
    ],
    [
      absWord(
        SHOT2_START,
        "can't",
        (1.773 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (2.033 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'see',
        (2.093 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (2.273 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
      absWord(
        SHOT2_START,
        'you',
        (2.313 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE,
        (2.513 - CLIP2_TRIM_SEC) / CLIP2_PLAYBACK_RATE
      ),
    ],
  ]),
  // Scene 3: "You've been ripping blinkers since 7" (eleven_v3)
  ...buildSceneChunks(TOTAL_FRAMES, [
    [
      absWord(SHOT3_START, "You've", 0.0, 0.195 - CLIP3_TRIM_SEC),
      absWord(
        SHOT3_START,
        'been',
        0.227 - CLIP3_TRIM_SEC,
        0.355 - CLIP3_TRIM_SEC
      ),
    ],
    [
      absWord(
        SHOT3_START,
        'ripping',
        0.405 - CLIP3_TRIM_SEC,
        0.755 - CLIP3_TRIM_SEC
      ),
      absWord(
        SHOT3_START,
        'blinkers',
        0.808 - CLIP3_TRIM_SEC,
        1.315 - CLIP3_TRIM_SEC
      ),
    ],
    [
      absWord(
        SHOT3_START,
        'since',
        1.355 - CLIP3_TRIM_SEC,
        1.555 - CLIP3_TRIM_SEC
      ),
      absWord(
        SHOT3_START,
        '7',
        1.635 - CLIP3_TRIM_SEC,
        2.115 - CLIP3_TRIM_SEC
      ),
    ],
  ]),
];
