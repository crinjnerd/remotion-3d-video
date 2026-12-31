export interface VoiceoverClip {
  fileName: string;
  startFrame: number;
  durationFrames: number;
  startFrom?: number;
  volume?: number;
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

// Exact durations & last-word timestamps from ElevenLabs Liam /with-timestamps + ffprobe:
// Clip 1: eleven_v3 "[cool, nonchalant, slightly slurred]" (mp3 = 2.4294s, onset ~0.14s,
//         trimmed 7 frames / 0.1167s at start, lastWordEnd = 2.401s, volume boosted to match Clips 2-3)
// Clip 2: eleven_multilingual_v2 "You're sitting in the back where the teacher can't see you." (mp3 = 2.5861s, lastWordEnd = 2.554s)
// Clip 3: eleven_multilingual_v2 "You've been ripping blinkers since 7." (mp3 = 2.1682s, lastWordEnd = 2.136s)
const CLIP1_START_FROM_FRAMES = 7;
const CLIP1_TRIM_SEC = CLIP1_START_FROM_FRAMES / FPS;
const CLIP1_MP3_SEC = 2.4294 - CLIP1_TRIM_SEC;
const CLIP1_LAST_WORD_END_SEC = 2.401 - CLIP1_TRIM_SEC;

const CLIP2_MP3_SEC = 2.5861;
const CLIP2_LAST_WORD_END_SEC = 2.554;

const CLIP3_MP3_SEC = 2.1682;
const CLIP3_LAST_WORD_END_SEC = 2.136;

const SHOT1_START = 0;
const SHOT1_END = Math.ceil(
  Math.min(CLIP1_MP3_SEC, CLIP1_LAST_WORD_END_SEC + 0.28) * FPS
); // 139

const SHOT2_START = SHOT1_END;
const SHOT2_END =
  SHOT2_START +
  Math.ceil(Math.min(CLIP2_MP3_SEC, CLIP2_LAST_WORD_END_SEC + 0.28) * FPS); // 295

const SHOT3_START = SHOT2_END;
const TOTAL_FRAMES =
  SHOT3_START +
  Math.ceil(Math.max(CLIP3_MP3_SEC, CLIP3_LAST_WORD_END_SEC + 0.65) * FPS); // 463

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
    durationFrames: Math.min(
      TOTAL_FRAMES - SHOT2_START,
      Math.ceil(CLIP2_MP3_SEC * FPS) + 6
    ),
  },
  {
    fileName: 'classroom-scene-3.mp3',
    startFrame: SHOT3_START,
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
  // Scene 1: "You're so fucking geeked in math" (eleven_v3 Take E, timestamps offset by CLIP1_TRIM_SEC)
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
  // Scene 2: "You're sitting in the back where the teacher can't see you"
  ...buildSceneChunks(SHOT2_END, [
    [
      absWord(SHOT2_START, "You're", 0.0, 0.232),
      absWord(SHOT2_START, 'sitting', 0.255, 0.453),
    ],
    [
      absWord(SHOT2_START, 'in', 0.476, 0.522),
      absWord(SHOT2_START, 'the', 0.557, 0.627),
      absWord(SHOT2_START, 'back', 0.662, 0.871),
    ],
    [
      absWord(SHOT2_START, 'where', 0.906, 1.022),
      absWord(SHOT2_START, 'the', 1.045, 1.115),
      absWord(SHOT2_START, 'teacher', 1.138, 1.37),
    ],
    [
      absWord(SHOT2_START, "can't", 1.416, 1.614),
      absWord(SHOT2_START, 'see', 1.66, 1.834),
      absWord(SHOT2_START, 'you', 1.869, 2.554),
    ],
  ]),
  // Scene 3: "You've been ripping blinkers since 7"
  ...buildSceneChunks(TOTAL_FRAMES, [
    [
      absWord(SHOT3_START, "You've", 0.0, 0.244),
      absWord(SHOT3_START, 'been', 0.267, 0.395),
    ],
    [
      absWord(SHOT3_START, 'ripping', 0.441, 0.697),
      absWord(SHOT3_START, 'blinkers', 0.755, 1.161),
    ],
    [
      absWord(SHOT3_START, 'since', 1.196, 1.44),
      absWord(SHOT3_START, '7', 1.486, 2.136),
    ],
  ]),
];
