import type { CaptionChunk, BeatRange } from './classroomAllergyVoiceover';

export type SupermarketRole = 'narrator' | 'hero' | 'friend' | 'grandma' | 'cashier' | 'manager';

export interface SupermarketVoiceoverClip {
  fileName: string;
  startFrame: number;
  durationFrames: number;
  startFrom?: number;
  volume?: number;
  playbackRate?: number;
  beat: number;
  role: SupermarketRole;
}

export interface VapeHitWindow {
  start: number;
  duration: number;
  character: 'hero' | 'friend' | 'manager';
}

// Full 22-beat SupermarketMunchies script @ 60fps (7136 frames = 118.93s)
// Voices: Narrator=Eric, Hero=Liam, Friend=Will, Grandma=Matilda, Cashier=Laura, Manager=Bill
export const SUPERMARKET_TIMINGS = {
  totalFrames: 7136,
  bgmStopFrame: 4501,
  bgmResumeFrame: 6101,
} as const;

export const BEAT_TIMINGS: Record<number, BeatRange> = {
  "1": {
    "start": 0,
    "end": 372
  },
  "2": {
    "start": 372,
    "end": 868
  },
  "3": {
    "start": 868,
    "end": 1103
  },
  "4": {
    "start": 1103,
    "end": 1254
  },
  "5": {
    "start": 1254,
    "end": 1519
  },
  "6": {
    "start": 1519,
    "end": 1972
  },
  "7": {
    "start": 1972,
    "end": 2384
  },
  "8": {
    "start": 2384,
    "end": 2671
  },
  "9": {
    "start": 2671,
    "end": 3013
  },
  "10": {
    "start": 3013,
    "end": 3419
  },
  "11": {
    "start": 3419,
    "end": 3759
  },
  "12": {
    "start": 3759,
    "end": 4002
  },
  "13": {
    "start": 4002,
    "end": 4245
  },
  "14": {
    "start": 4245,
    "end": 4501
  },
  "15": {
    "start": 4501,
    "end": 4699
  },
  "16": {
    "start": 4699,
    "end": 4857
  },
  "17": {
    "start": 4857,
    "end": 5171
  },
  "18": {
    "start": 5171,
    "end": 5358
  },
  "19": {
    "start": 5358,
    "end": 5710
  },
  "20": {
    "start": 5710,
    "end": 6101
  },
  "21": {
    "start": 6101,
    "end": 6565
  },
  "22": {
    "start": 6565,
    "end": 7136
  }
};

export const VAPE_HIT_WINDOWS: Record<string, VapeHitWindow> = {
  "b01Hero": {
    "start": 18,
    "duration": 165,
    "character": "hero"
  },
  "b02Friend": {
    "start": 384,
    "duration": 155,
    "character": "friend"
  },
  "b06Friend": {
    "start": 1537,
    "duration": 155,
    "character": "friend"
  },
  "b11Hero": {
    "start": 3514,
    "duration": 155,
    "character": "hero"
  },
  "b20Manager": {
    "start": 5788,
    "duration": 170,
    "character": "manager"
  },
  "b22Hero": {
    "start": 6879,
    "duration": 155,
    "character": "hero"
  }
};

export const SUPERMARKET_CLIPS: SupermarketVoiceoverClip[] = [
  {
    "fileName": "sm-beat-01.mp3",
    "startFrame": 0,
    "durationFrames": 303,
    "volume": 1.0,
    "beat": 1,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-02a.mp3",
    "startFrame": 372,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 2,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-02b.mp3",
    "startFrame": 709,
    "durationFrames": 137,
    "volume": 1.0,
    "beat": 2,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-03.mp3",
    "startFrame": 868,
    "durationFrames": 215,
    "volume": 1.0,
    "beat": 3,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-04.mp3",
    "startFrame": 1103,
    "durationFrames": 131,
    "volume": 1.0,
    "beat": 4,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-05.mp3",
    "startFrame": 1254,
    "durationFrames": 245,
    "volume": 1.0,
    "beat": 5,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-06a.mp3",
    "startFrame": 1519,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 6,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-06b.mp3",
    "startFrame": 1780,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 6,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-07.mp3",
    "startFrame": 1972,
    "durationFrames": 392,
    "volume": 1.0,
    "beat": 7,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-08.mp3",
    "startFrame": 2384,
    "durationFrames": 267,
    "volume": 1.0,
    "beat": 8,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09a.mp3",
    "startFrame": 2671,
    "durationFrames": 167,
    "volume": 1.0,
    "beat": 9,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09b.mp3",
    "startFrame": 2848,
    "durationFrames": 145,
    "volume": 1.0,
    "beat": 9,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-10a.mp3",
    "startFrame": 3013,
    "durationFrames": 173,
    "volume": 1.0,
    "beat": 10,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-10b.mp3",
    "startFrame": 3196,
    "durationFrames": 201,
    "volume": 1.0,
    "beat": 10,
    "role": "grandma"
  },
  {
    "fileName": "sm-beat-11.mp3",
    "startFrame": 3419,
    "durationFrames": 273,
    "volume": 1.0,
    "beat": 11,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-12.mp3",
    "startFrame": 3759,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 12,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-13.mp3",
    "startFrame": 4002,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 13,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-14.mp3",
    "startFrame": 4245,
    "durationFrames": 234,
    "volume": 1.0,
    "beat": 14,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-15.mp3",
    "startFrame": 4501,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 15,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-16.mp3",
    "startFrame": 4699,
    "durationFrames": 140,
    "volume": 1.0,
    "beat": 16,
    "role": "cashier"
  },
  {
    "fileName": "sm-beat-17.mp3",
    "startFrame": 4857,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 17,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-18.mp3",
    "startFrame": 5171,
    "durationFrames": 167,
    "volume": 1.0,
    "beat": 18,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-19.mp3",
    "startFrame": 5358,
    "durationFrames": 328,
    "volume": 1.0,
    "beat": 19,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-20.mp3",
    "startFrame": 5710,
    "durationFrames": 312,
    "volume": 1.0,
    "beat": 20,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-21.mp3",
    "startFrame": 6101,
    "durationFrames": 442,
    "volume": 1.0,
    "beat": 21,
    "role": "manager"
  },
  {
    "fileName": "sm-beat-22a.mp3",
    "startFrame": 6565,
    "durationFrames": 278,
    "volume": 1.0,
    "beat": 22,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-22b.mp3",
    "startFrame": 6855,
    "durationFrames": 176,
    "volume": 1.0,
    "beat": 22,
    "role": "hero"
  }
];

export const CAPTION_CHUNKS: CaptionChunk[] = [
  {
    "startFrame": 0,
    "endFrame": 65,
    "words": [
      {
        "word": "You're",
        "startFrame": 0,
        "endFrame": 17
      },
      {
        "word": "so",
        "startFrame": 22,
        "endFrame": 36
      },
      {
        "word": "fucking",
        "startFrame": 41,
        "endFrame": 61
      }
    ]
  },
  {
    "startFrame": 64,
    "endFrame": 92,
    "words": [
      {
        "word": "fried",
        "startFrame": 64,
        "endFrame": 78
      },
      {
        "word": "in",
        "startFrame": 79,
        "endFrame": 82
      },
      {
        "word": "the",
        "startFrame": 84,
        "endFrame": 88
      }
    ]
  },
  {
    "startFrame": 91,
    "endFrame": 189,
    "words": [
      {
        "word": "Supermart",
        "startFrame": 91,
        "endFrame": 118
      },
      {
        "word": "parking",
        "startFrame": 121,
        "endFrame": 139
      },
      {
        "word": "lot,",
        "startFrame": 143,
        "endFrame": 161
      }
    ]
  },
  {
    "startFrame": 192,
    "endFrame": 230,
    "words": [
      {
        "word": "you",
        "startFrame": 192,
        "endFrame": 197
      },
      {
        "word": "forgot",
        "startFrame": 202,
        "endFrame": 218
      },
      {
        "word": "why",
        "startFrame": 220,
        "endFrame": 226
      }
    ]
  },
  {
    "startFrame": 228,
    "endFrame": 269,
    "words": [
      {
        "word": "you",
        "startFrame": 228,
        "endFrame": 233
      },
      {
        "word": "even",
        "startFrame": 237,
        "endFrame": 247
      },
      {
        "word": "drove",
        "startFrame": 249,
        "endFrame": 265
      }
    ]
  },
  {
    "startFrame": 267,
    "endFrame": 305,
    "words": [
      {
        "word": "here.",
        "startFrame": 267,
        "endFrame": 301
      }
    ]
  },
  {
    "startFrame": 372,
    "endFrame": 424,
    "words": [
      {
        "word": "Your",
        "startFrame": 372,
        "endFrame": 385
      },
      {
        "word": "friend",
        "startFrame": 388,
        "endFrame": 401
      },
      {
        "word": "rips",
        "startFrame": 405,
        "endFrame": 420
      }
    ]
  },
  {
    "startFrame": 423,
    "endFrame": 493,
    "words": [
      {
        "word": "a",
        "startFrame": 423,
        "endFrame": 426
      },
      {
        "word": "blinker,",
        "startFrame": 429,
        "endFrame": 462
      },
      {
        "word": "blows",
        "startFrame": 471,
        "endFrame": 489
      }
    ]
  },
  {
    "startFrame": 492,
    "endFrame": 529,
    "words": [
      {
        "word": "a",
        "startFrame": 492,
        "endFrame": 495
      },
      {
        "word": "cloud",
        "startFrame": 497,
        "endFrame": 513
      },
      {
        "word": "into",
        "startFrame": 516,
        "endFrame": 525
      }
    ]
  },
  {
    "startFrame": 529,
    "endFrame": 581,
    "words": [
      {
        "word": "the",
        "startFrame": 529,
        "endFrame": 533
      },
      {
        "word": "sky,",
        "startFrame": 535,
        "endFrame": 564
      },
      {
        "word": "and",
        "startFrame": 568,
        "endFrame": 577
      }
    ]
  },
  {
    "startFrame": 580,
    "endFrame": 618,
    "words": [
      {
        "word": "looks",
        "startFrame": 580,
        "endFrame": 591
      },
      {
        "word": "dead",
        "startFrame": 596,
        "endFrame": 609
      },
      {
        "word": "in",
        "startFrame": 610,
        "endFrame": 614
      }
    ]
  },
  {
    "startFrame": 616,
    "endFrame": 666,
    "words": [
      {
        "word": "your",
        "startFrame": 616,
        "endFrame": 623
      },
      {
        "word": "soul.",
        "startFrame": 626,
        "endFrame": 662
      }
    ]
  },
  {
    "startFrame": 709,
    "endFrame": 742,
    "words": [
      {
        "word": "Hey...",
        "startFrame": 709,
        "endFrame": 732
      }
    ]
  },
  {
    "startFrame": 742,
    "endFrame": 767,
    "words": [
      {
        "word": "do",
        "startFrame": 742,
        "endFrame": 747
      },
      {
        "word": "you",
        "startFrame": 749,
        "endFrame": 753
      },
      {
        "word": "think",
        "startFrame": 755,
        "endFrame": 763
      }
    ]
  },
  {
    "startFrame": 765,
    "endFrame": 808,
    "words": [
      {
        "word": "they",
        "startFrame": 765,
        "endFrame": 771
      },
      {
        "word": "sell",
        "startFrame": 774,
        "endFrame": 784
      },
      {
        "word": "chips",
        "startFrame": 788,
        "endFrame": 804
      }
    ]
  },
  {
    "startFrame": 807,
    "endFrame": 847,
    "words": [
      {
        "word": "here?",
        "startFrame": 807,
        "endFrame": 843
      }
    ]
  },
  {
    "startFrame": 868,
    "endFrame": 908,
    "words": [
      {
        "word": "Isn't",
        "startFrame": 868,
        "endFrame": 883
      },
      {
        "word": "that",
        "startFrame": 885,
        "endFrame": 893
      },
      {
        "word": "why",
        "startFrame": 895,
        "endFrame": 904
      }
    ]
  },
  {
    "startFrame": 907,
    "endFrame": 979,
    "words": [
      {
        "word": "we",
        "startFrame": 907,
        "endFrame": 911
      },
      {
        "word": "came",
        "startFrame": 915,
        "endFrame": 927
      },
      {
        "word": "here?",
        "startFrame": 930,
        "endFrame": 951
      }
    ]
  },
  {
    "startFrame": 987,
    "endFrame": 1040,
    "words": [
      {
        "word": "It's",
        "startFrame": 987,
        "endFrame": 999
      },
      {
        "word": "down",
        "startFrame": 1002,
        "endFrame": 1017
      },
      {
        "word": "Aisle",
        "startFrame": 1021,
        "endFrame": 1036
      }
    ]
  },
  {
    "startFrame": 1038,
    "endFrame": 1084,
    "words": [
      {
        "word": "Two...",
        "startFrame": 1038,
        "endFrame": 1080
      }
    ]
  },
  {
    "startFrame": 1103,
    "endFrame": 1152,
    "words": [
      {
        "word": "And",
        "startFrame": 1103,
        "endFrame": 1113
      },
      {
        "word": "the",
        "startFrame": 1116,
        "endFrame": 1120
      },
      {
        "word": "munchies",
        "startFrame": 1124,
        "endFrame": 1148
      }
    ]
  },
  {
    "startFrame": 1150,
    "endFrame": 1180,
    "words": [
      {
        "word": "hit",
        "startFrame": 1150,
        "endFrame": 1160
      },
      {
        "word": "like",
        "startFrame": 1163,
        "endFrame": 1172
      },
      {
        "word": "a",
        "startFrame": 1173,
        "endFrame": 1176
      }
    ]
  },
  {
    "startFrame": 1179,
    "endFrame": 1235,
    "words": [
      {
        "word": "freight",
        "startFrame": 1179,
        "endFrame": 1194
      },
      {
        "word": "train.",
        "startFrame": 1195,
        "endFrame": 1231
      }
    ]
  },
  {
    "startFrame": 1254,
    "endFrame": 1306,
    "words": [
      {
        "word": "Wait...",
        "startFrame": 1254,
        "endFrame": 1279
      }
    ]
  },
  {
    "startFrame": 1306,
    "endFrame": 1337,
    "words": [
      {
        "word": "why",
        "startFrame": 1306,
        "endFrame": 1315
      },
      {
        "word": "do",
        "startFrame": 1317,
        "endFrame": 1321
      },
      {
        "word": "these",
        "startFrame": 1324,
        "endFrame": 1333
      }
    ]
  },
  {
    "startFrame": 1337,
    "endFrame": 1388,
    "words": [
      {
        "word": "nacho",
        "startFrame": 1337,
        "endFrame": 1355
      },
      {
        "word": "chips",
        "startFrame": 1358,
        "endFrame": 1373
      },
      {
        "word": "look",
        "startFrame": 1376,
        "endFrame": 1384
      }
    ]
  },
  {
    "startFrame": 1387,
    "endFrame": 1428,
    "words": [
      {
        "word": "like",
        "startFrame": 1387,
        "endFrame": 1394
      },
      {
        "word": "they're",
        "startFrame": 1395,
        "endFrame": 1406
      },
      {
        "word": "calling",
        "startFrame": 1408,
        "endFrame": 1424
      }
    ]
  },
  {
    "startFrame": 1427,
    "endFrame": 1500,
    "words": [
      {
        "word": "my",
        "startFrame": 1427,
        "endFrame": 1431
      },
      {
        "word": "government",
        "startFrame": 1436,
        "endFrame": 1457
      },
      {
        "word": "name?",
        "startFrame": 1460,
        "endFrame": 1496
      }
    ]
  },
  {
    "startFrame": 1519,
    "endFrame": 1564,
    "words": [
      {
        "word": "Your",
        "startFrame": 1519,
        "endFrame": 1532
      },
      {
        "word": "friend",
        "startFrame": 1534,
        "endFrame": 1546
      },
      {
        "word": "isn't",
        "startFrame": 1549,
        "endFrame": 1560
      }
    ]
  },
  {
    "startFrame": 1563,
    "endFrame": 1607,
    "words": [
      {
        "word": "helping.",
        "startFrame": 1563,
        "endFrame": 1592
      }
    ]
  },
  {
    "startFrame": 1607,
    "endFrame": 1655,
    "words": [
      {
        "word": "He's",
        "startFrame": 1607,
        "endFrame": 1618
      },
      {
        "word": "already",
        "startFrame": 1620,
        "endFrame": 1635
      },
      {
        "word": "ripping",
        "startFrame": 1637,
        "endFrame": 1651
      }
    ]
  },
  {
    "startFrame": 1654,
    "endFrame": 1689,
    "words": [
      {
        "word": "the",
        "startFrame": 1654,
        "endFrame": 1658
      },
      {
        "word": "pen",
        "startFrame": 1660,
        "endFrame": 1669
      },
      {
        "word": "behind",
        "startFrame": 1672,
        "endFrame": 1685
      }
    ]
  },
  {
    "startFrame": 1688,
    "endFrame": 1743,
    "words": [
      {
        "word": "the",
        "startFrame": 1688,
        "endFrame": 1692
      },
      {
        "word": "Cheetos.",
        "startFrame": 1693,
        "endFrame": 1739
      }
    ]
  },
  {
    "startFrame": 1780,
    "endFrame": 1838,
    "words": [
      {
        "word": "Get",
        "startFrame": 1780,
        "endFrame": 1793
      },
      {
        "word": "four",
        "startFrame": 1797,
        "endFrame": 1810
      },
      {
        "word": "bags,",
        "startFrame": 1814,
        "endFrame": 1834
      }
    ]
  },
  {
    "startFrame": 1835,
    "endFrame": 1856,
    "words": [
      {
        "word": "bro.",
        "startFrame": 1835,
        "endFrame": 1852
      }
    ]
  },
  {
    "startFrame": 1854,
    "endFrame": 1900,
    "words": [
      {
        "word": "It's",
        "startFrame": 1854,
        "endFrame": 1864
      },
      {
        "word": "basically",
        "startFrame": 1866,
        "endFrame": 1891
      },
      {
        "word": "a",
        "startFrame": 1893,
        "endFrame": 1896
      }
    ]
  },
  {
    "startFrame": 1898,
    "endFrame": 1951,
    "words": [
      {
        "word": "vegetable.",
        "startFrame": 1898,
        "endFrame": 1947
      }
    ]
  },
  {
    "startFrame": 1972,
    "endFrame": 2023,
    "words": [
      {
        "word": "Two",
        "startFrame": 1972,
        "endFrame": 1985
      },
      {
        "word": "minutes",
        "startFrame": 1988,
        "endFrame": 2002
      },
      {
        "word": "later,",
        "startFrame": 2005,
        "endFrame": 2019
      }
    ]
  },
  {
    "startFrame": 2021,
    "endFrame": 2064,
    "words": [
      {
        "word": "you've",
        "startFrame": 2021,
        "endFrame": 2031
      },
      {
        "word": "got",
        "startFrame": 2033,
        "endFrame": 2042
      },
      {
        "word": "six",
        "startFrame": 2046,
        "endFrame": 2060
      }
    ]
  },
  {
    "startFrame": 2064,
    "endFrame": 2136,
    "words": [
      {
        "word": "bags",
        "startFrame": 2064,
        "endFrame": 2081
      },
      {
        "word": "of",
        "startFrame": 2083,
        "endFrame": 2086
      },
      {
        "word": "chips,",
        "startFrame": 2090,
        "endFrame": 2121
      }
    ]
  },
  {
    "startFrame": 2136,
    "endFrame": 2189,
    "words": [
      {
        "word": "three",
        "startFrame": 2136,
        "endFrame": 2150
      },
      {
        "word": "boxes",
        "startFrame": 2152,
        "endFrame": 2178
      },
      {
        "word": "of",
        "startFrame": 2181,
        "endFrame": 2184
      }
    ]
  },
  {
    "startFrame": 2189,
    "endFrame": 2251,
    "words": [
      {
        "word": "cereal,",
        "startFrame": 2189,
        "endFrame": 2225
      },
      {
        "word": "and",
        "startFrame": 2233,
        "endFrame": 2241
      },
      {
        "word": "a",
        "startFrame": 2244,
        "endFrame": 2247
      }
    ]
  },
  {
    "startFrame": 2251,
    "endFrame": 2316,
    "words": [
      {
        "word": "family-size",
        "startFrame": 2251,
        "endFrame": 2293
      },
      {
        "word": "tub",
        "startFrame": 2295,
        "endFrame": 2306
      },
      {
        "word": "of",
        "startFrame": 2308,
        "endFrame": 2312
      }
    ]
  },
  {
    "startFrame": 2316,
    "endFrame": 2366,
    "words": [
      {
        "word": "ice",
        "startFrame": 2316,
        "endFrame": 2326
      },
      {
        "word": "cream.",
        "startFrame": 2328,
        "endFrame": 2362
      }
    ]
  },
  {
    "startFrame": 2384,
    "endFrame": 2424,
    "words": [
      {
        "word": "You",
        "startFrame": 2384,
        "endFrame": 2393
      },
      {
        "word": "didn't",
        "startFrame": 2397,
        "endFrame": 2408
      },
      {
        "word": "even",
        "startFrame": 2410,
        "endFrame": 2420
      }
    ]
  },
  {
    "startFrame": 2424,
    "endFrame": 2449,
    "words": [
      {
        "word": "make",
        "startFrame": 2424,
        "endFrame": 2433
      },
      {
        "word": "it",
        "startFrame": 2436,
        "endFrame": 2440
      },
      {
        "word": "to",
        "startFrame": 2441,
        "endFrame": 2445
      }
    ]
  },
  {
    "startFrame": 2448,
    "endFrame": 2504,
    "words": [
      {
        "word": "checkout.",
        "startFrame": 2448,
        "endFrame": 2477
      }
    ]
  },
  {
    "startFrame": 2504,
    "endFrame": 2558,
    "words": [
      {
        "word": "You're",
        "startFrame": 2504,
        "endFrame": 2518
      },
      {
        "word": "already",
        "startFrame": 2519,
        "endFrame": 2539
      },
      {
        "word": "eating",
        "startFrame": 2541,
        "endFrame": 2554
      }
    ]
  },
  {
    "startFrame": 2557,
    "endFrame": 2585,
    "words": [
      {
        "word": "a",
        "startFrame": 2557,
        "endFrame": 2560
      },
      {
        "word": "bag",
        "startFrame": 2562,
        "endFrame": 2574
      },
      {
        "word": "you",
        "startFrame": 2577,
        "endFrame": 2581
      }
    ]
  },
  {
    "startFrame": 2585,
    "endFrame": 2653,
    "words": [
      {
        "word": "haven't",
        "startFrame": 2585,
        "endFrame": 2598
      },
      {
        "word": "paid",
        "startFrame": 2600,
        "endFrame": 2612
      },
      {
        "word": "for.",
        "startFrame": 2615,
        "endFrame": 2649
      }
    ]
  },
  {
    "startFrame": 2671,
    "endFrame": 2711,
    "words": [
      {
        "word": "An",
        "startFrame": 2671,
        "endFrame": 2679
      },
      {
        "word": "old",
        "startFrame": 2682,
        "endFrame": 2691
      },
      {
        "word": "lady",
        "startFrame": 2693,
        "endFrame": 2707
      }
    ]
  },
  {
    "startFrame": 2711,
    "endFrame": 2761,
    "words": [
      {
        "word": "rolls",
        "startFrame": 2711,
        "endFrame": 2724
      },
      {
        "word": "up",
        "startFrame": 2727,
        "endFrame": 2732
      },
      {
        "word": "beside",
        "startFrame": 2735,
        "endFrame": 2757
      }
    ]
  },
  {
    "startFrame": 2759,
    "endFrame": 2779,
    "words": [
      {
        "word": "you.",
        "startFrame": 2759,
        "endFrame": 2772
      }
    ]
  },
  {
    "startFrame": 2779,
    "endFrame": 2839,
    "words": [
      {
        "word": "You",
        "startFrame": 2779,
        "endFrame": 2787
      },
      {
        "word": "freeze.",
        "startFrame": 2792,
        "endFrame": 2835
      }
    ]
  },
  {
    "startFrame": 2848,
    "endFrame": 2917,
    "words": [
      {
        "word": "Act",
        "startFrame": 2848,
        "endFrame": 2863
      },
      {
        "word": "normal,",
        "startFrame": 2867,
        "endFrame": 2886
      },
      {
        "word": "bro.",
        "startFrame": 2888,
        "endFrame": 2906
      }
    ]
  },
  {
    "startFrame": 2917,
    "endFrame": 2994,
    "words": [
      {
        "word": "She",
        "startFrame": 2917,
        "endFrame": 2925
      },
      {
        "word": "definitely",
        "startFrame": 2929,
        "endFrame": 2952
      },
      {
        "word": "knows.",
        "startFrame": 2954,
        "endFrame": 2990
      }
    ]
  },
  {
    "startFrame": 3013,
    "endFrame": 3047,
    "words": [
      {
        "word": "Then",
        "startFrame": 3013,
        "endFrame": 3024
      },
      {
        "word": "you",
        "startFrame": 3027,
        "endFrame": 3031
      },
      {
        "word": "look",
        "startFrame": 3035,
        "endFrame": 3043
      }
    ]
  },
  {
    "startFrame": 3045,
    "endFrame": 3094,
    "words": [
      {
        "word": "at",
        "startFrame": 3045,
        "endFrame": 3048
      },
      {
        "word": "her",
        "startFrame": 3050,
        "endFrame": 3054
      },
      {
        "word": "eyes.",
        "startFrame": 3059,
        "endFrame": 3079
      }
    ]
  },
  {
    "startFrame": 3094,
    "endFrame": 3136,
    "words": [
      {
        "word": "Grandma",
        "startFrame": 3094,
        "endFrame": 3114
      },
      {
        "word": "is",
        "startFrame": 3117,
        "endFrame": 3121
      },
      {
        "word": "on",
        "startFrame": 3125,
        "endFrame": 3131
      }
    ]
  },
  {
    "startFrame": 3136,
    "endFrame": 3187,
    "words": [
      {
        "word": "Mars.",
        "startFrame": 3136,
        "endFrame": 3183
      }
    ]
  },
  {
    "startFrame": 3196,
    "endFrame": 3259,
    "words": [
      {
        "word": "Sweetie...",
        "startFrame": 3196,
        "endFrame": 3233
      }
    ]
  },
  {
    "startFrame": 3259,
    "endFrame": 3310,
    "words": [
      {
        "word": "do",
        "startFrame": 3259,
        "endFrame": 3266
      },
      {
        "word": "these",
        "startFrame": 3270,
        "endFrame": 3280
      },
      {
        "word": "frosted",
        "startFrame": 3282,
        "endFrame": 3306
      }
    ]
  },
  {
    "startFrame": 3308,
    "endFrame": 3346,
    "words": [
      {
        "word": "flakes",
        "startFrame": 3308,
        "endFrame": 3326
      },
      {
        "word": "come",
        "startFrame": 3328,
        "endFrame": 3337
      },
      {
        "word": "in",
        "startFrame": 3339,
        "endFrame": 3342
      }
    ]
  },
  {
    "startFrame": 3344,
    "endFrame": 3398,
    "words": [
      {
        "word": "spicy?",
        "startFrame": 3344,
        "endFrame": 3394
      }
    ]
  },
  {
    "startFrame": 3419,
    "endFrame": 3451,
    "words": [
      {
        "word": "You",
        "startFrame": 3419,
        "endFrame": 3428
      },
      {
        "word": "hit",
        "startFrame": 3433,
        "endFrame": 3440
      },
      {
        "word": "the",
        "startFrame": 3443,
        "endFrame": 3447
      }
    ]
  },
  {
    "startFrame": 3450,
    "endFrame": 3483,
    "words": [
      {
        "word": "bakery.",
        "startFrame": 3450,
        "endFrame": 3479
      }
    ]
  },
  {
    "startFrame": 3482,
    "endFrame": 3511,
    "words": [
      {
        "word": "You",
        "startFrame": 3482,
        "endFrame": 3489
      },
      {
        "word": "hit",
        "startFrame": 3494,
        "endFrame": 3500
      },
      {
        "word": "the",
        "startFrame": 3503,
        "endFrame": 3507
      }
    ]
  },
  {
    "startFrame": 3510,
    "endFrame": 3554,
    "words": [
      {
        "word": "freezer.",
        "startFrame": 3510,
        "endFrame": 3540
      }
    ]
  },
  {
    "startFrame": 3554,
    "endFrame": 3608,
    "words": [
      {
        "word": "You",
        "startFrame": 3554,
        "endFrame": 3562
      },
      {
        "word": "sneak",
        "startFrame": 3566,
        "endFrame": 3583
      },
      {
        "word": "one",
        "startFrame": 3590,
        "endFrame": 3604
      }
    ]
  },
  {
    "startFrame": 3606,
    "endFrame": 3648,
    "words": [
      {
        "word": "more",
        "startFrame": 3606,
        "endFrame": 3616
      },
      {
        "word": "blinker",
        "startFrame": 3618,
        "endFrame": 3636
      },
      {
        "word": "by",
        "startFrame": 3638,
        "endFrame": 3644
      }
    ]
  },
  {
    "startFrame": 3647,
    "endFrame": 3693,
    "words": [
      {
        "word": "the",
        "startFrame": 3647,
        "endFrame": 3651
      },
      {
        "word": "milk.",
        "startFrame": 3653,
        "endFrame": 3689
      }
    ]
  },
  {
    "startFrame": 3759,
    "endFrame": 3816,
    "words": [
      {
        "word": "You",
        "startFrame": 3759,
        "endFrame": 3769
      },
      {
        "word": "finally",
        "startFrame": 3776,
        "endFrame": 3798
      },
      {
        "word": "roll",
        "startFrame": 3801,
        "endFrame": 3812
      }
    ]
  },
  {
    "startFrame": 3815,
    "endFrame": 3858,
    "words": [
      {
        "word": "up",
        "startFrame": 3815,
        "endFrame": 3820
      },
      {
        "word": "to",
        "startFrame": 3822,
        "endFrame": 3826
      },
      {
        "word": "checkout",
        "startFrame": 3829,
        "endFrame": 3854
      }
    ]
  },
  {
    "startFrame": 3857,
    "endFrame": 3892,
    "words": [
      {
        "word": "with",
        "startFrame": 3857,
        "endFrame": 3865
      },
      {
        "word": "a",
        "startFrame": 3868,
        "endFrame": 3871
      },
      {
        "word": "cart",
        "startFrame": 3874,
        "endFrame": 3888
      }
    ]
  },
  {
    "startFrame": 3890,
    "endFrame": 3932,
    "words": [
      {
        "word": "that",
        "startFrame": 3890,
        "endFrame": 3897
      },
      {
        "word": "requires",
        "startFrame": 3900,
        "endFrame": 3923
      },
      {
        "word": "a",
        "startFrame": 3925,
        "endFrame": 3928
      }
    ]
  },
  {
    "startFrame": 3930,
    "endFrame": 3983,
    "words": [
      {
        "word": "forklift.",
        "startFrame": 3930,
        "endFrame": 3979
      }
    ]
  },
  {
    "startFrame": 4002,
    "endFrame": 4067,
    "words": [
      {
        "word": "The",
        "startFrame": 4002,
        "endFrame": 4011
      },
      {
        "word": "cashier",
        "startFrame": 4015,
        "endFrame": 4043
      },
      {
        "word": "starts",
        "startFrame": 4047,
        "endFrame": 4063
      }
    ]
  },
  {
    "startFrame": 4064,
    "endFrame": 4113,
    "words": [
      {
        "word": "scanning.",
        "startFrame": 4064,
        "endFrame": 4094
      }
    ]
  },
  {
    "startFrame": 4113,
    "endFrame": 4149,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4113,
        "endFrame": 4134
      }
    ]
  },
  {
    "startFrame": 4149,
    "endFrame": 4181,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4149,
        "endFrame": 4171
      }
    ]
  },
  {
    "startFrame": 4181,
    "endFrame": 4226,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4181,
        "endFrame": 4222
      }
    ]
  },
  {
    "startFrame": 4245,
    "endFrame": 4320,
    "words": [
      {
        "word": "You're",
        "startFrame": 4245,
        "endFrame": 4262
      },
      {
        "word": "so",
        "startFrame": 4267,
        "endFrame": 4282
      },
      {
        "word": "geeked,",
        "startFrame": 4289,
        "endFrame": 4313
      }
    ]
  },
  {
    "startFrame": 4320,
    "endFrame": 4386,
    "words": [
      {
        "word": "you",
        "startFrame": 4320,
        "endFrame": 4327
      },
      {
        "word": "accidentally",
        "startFrame": 4334,
        "endFrame": 4371
      },
      {
        "word": "put",
        "startFrame": 4373,
        "endFrame": 4382
      }
    ]
  },
  {
    "startFrame": 4384,
    "endFrame": 4415,
    "words": [
      {
        "word": "your",
        "startFrame": 4384,
        "endFrame": 4390
      },
      {
        "word": "vape",
        "startFrame": 4393,
        "endFrame": 4405
      },
      {
        "word": "on",
        "startFrame": 4407,
        "endFrame": 4411
      }
    ]
  },
  {
    "startFrame": 4413,
    "endFrame": 4480,
    "words": [
      {
        "word": "the",
        "startFrame": 4413,
        "endFrame": 4417
      },
      {
        "word": "conveyor",
        "startFrame": 4418,
        "endFrame": 4439
      },
      {
        "word": "belt.",
        "startFrame": 4443,
        "endFrame": 4476
      }
    ]
  },
  {
    "startFrame": 4501,
    "endFrame": 4567,
    "words": [
      {
        "word": "Everything",
        "startFrame": 4501,
        "endFrame": 4530
      },
      {
        "word": "stops.",
        "startFrame": 4536,
        "endFrame": 4563
      }
    ]
  },
  {
    "startFrame": 4564,
    "endFrame": 4603,
    "words": [
      {
        "word": "Even",
        "startFrame": 4564,
        "endFrame": 4574
      },
      {
        "word": "the",
        "startFrame": 4576,
        "endFrame": 4580
      },
      {
        "word": "store",
        "startFrame": 4582,
        "endFrame": 4599
      }
    ]
  },
  {
    "startFrame": 4601,
    "endFrame": 4672,
    "words": [
      {
        "word": "music",
        "startFrame": 4601,
        "endFrame": 4617
      },
      {
        "word": "cuts",
        "startFrame": 4619,
        "endFrame": 4633
      },
      {
        "word": "out.",
        "startFrame": 4636,
        "endFrame": 4668
      }
    ]
  },
  {
    "startFrame": 4699,
    "endFrame": 4729,
    "words": [
      {
        "word": "Sir...",
        "startFrame": 4699,
        "endFrame": 4725
      }
    ]
  },
  {
    "startFrame": 4728,
    "endFrame": 4782,
    "words": [
      {
        "word": "your",
        "startFrame": 4728,
        "endFrame": 4737
      },
      {
        "word": "mango",
        "startFrame": 4739,
        "endFrame": 4755
      },
      {
        "word": "blinker",
        "startFrame": 4757,
        "endFrame": 4778
      }
    ]
  },
  {
    "startFrame": 4781,
    "endFrame": 4840,
    "words": [
      {
        "word": "isn't",
        "startFrame": 4781,
        "endFrame": 4794
      },
      {
        "word": "ringing",
        "startFrame": 4796,
        "endFrame": 4811
      },
      {
        "word": "up.",
        "startFrame": 4815,
        "endFrame": 4836
      }
    ]
  },
  {
    "startFrame": 4857,
    "endFrame": 4890,
    "words": [
      {
        "word": "Uh...",
        "startFrame": 4857,
        "endFrame": 4877
      }
    ]
  },
  {
    "startFrame": 4890,
    "endFrame": 4980,
    "words": [
      {
        "word": "that's",
        "startFrame": 4890,
        "endFrame": 4906
      },
      {
        "word": "my",
        "startFrame": 4909,
        "endFrame": 4916
      },
      {
        "word": "inhaler.",
        "startFrame": 4920,
        "endFrame": 4952
      }
    ]
  },
  {
    "startFrame": 4994,
    "endFrame": 5068,
    "words": [
      {
        "word": "For",
        "startFrame": 4994,
        "endFrame": 5005
      },
      {
        "word": "my...",
        "startFrame": 5009,
        "endFrame": 5040
      }
    ]
  },
  {
    "startFrame": 5081,
    "endFrame": 5151,
    "words": [
      {
        "word": "snack",
        "startFrame": 5081,
        "endFrame": 5103
      },
      {
        "word": "asthma.",
        "startFrame": 5107,
        "endFrame": 5147
      }
    ]
  },
  {
    "startFrame": 5171,
    "endFrame": 5224,
    "words": [
      {
        "word": "Uh",
        "startFrame": 5171,
        "endFrame": 5184
      },
      {
        "word": "oh.",
        "startFrame": 5187,
        "endFrame": 5209
      }
    ]
  },
  {
    "startFrame": 5224,
    "endFrame": 5272,
    "words": [
      {
        "word": "The",
        "startFrame": 5224,
        "endFrame": 5232
      },
      {
        "word": "store",
        "startFrame": 5234,
        "endFrame": 5248
      },
      {
        "word": "manager",
        "startFrame": 5250,
        "endFrame": 5268
      }
    ]
  },
  {
    "startFrame": 5271,
    "endFrame": 5339,
    "words": [
      {
        "word": "walks",
        "startFrame": 5271,
        "endFrame": 5285
      },
      {
        "word": "straight",
        "startFrame": 5286,
        "endFrame": 5303
      },
      {
        "word": "over.",
        "startFrame": 5305,
        "endFrame": 5335
      }
    ]
  },
  {
    "startFrame": 5358,
    "endFrame": 5389,
    "words": [
      {
        "word": "He",
        "startFrame": 5358,
        "endFrame": 5366
      },
      {
        "word": "looks",
        "startFrame": 5368,
        "endFrame": 5380
      },
      {
        "word": "at",
        "startFrame": 5382,
        "endFrame": 5385
      }
    ]
  },
  {
    "startFrame": 5387,
    "endFrame": 5439,
    "words": [
      {
        "word": "the",
        "startFrame": 5387,
        "endFrame": 5391
      },
      {
        "word": "vape.",
        "startFrame": 5395,
        "endFrame": 5419
      }
    ]
  },
  {
    "startFrame": 5439,
    "endFrame": 5468,
    "words": [
      {
        "word": "He",
        "startFrame": 5439,
        "endFrame": 5444
      },
      {
        "word": "looks",
        "startFrame": 5447,
        "endFrame": 5458
      },
      {
        "word": "at",
        "startFrame": 5460,
        "endFrame": 5464
      }
    ]
  },
  {
    "startFrame": 5466,
    "endFrame": 5580,
    "words": [
      {
        "word": "your",
        "startFrame": 5466,
        "endFrame": 5476
      },
      {
        "word": "forty-two",
        "startFrame": 5486,
        "endFrame": 5514
      },
      {
        "word": "snacks.",
        "startFrame": 5518,
        "endFrame": 5557
      }
    ]
  },
  {
    "startFrame": 5580,
    "endFrame": 5623,
    "words": [
      {
        "word": "Then",
        "startFrame": 5580,
        "endFrame": 5589
      },
      {
        "word": "he",
        "startFrame": 5591,
        "endFrame": 5595
      },
      {
        "word": "locks",
        "startFrame": 5600,
        "endFrame": 5619
      }
    ]
  },
  {
    "startFrame": 5623,
    "endFrame": 5688,
    "words": [
      {
        "word": "eyes",
        "startFrame": 5623,
        "endFrame": 5635
      },
      {
        "word": "with",
        "startFrame": 5637,
        "endFrame": 5646
      },
      {
        "word": "you.",
        "startFrame": 5650,
        "endFrame": 5684
      }
    ]
  },
  {
    "startFrame": 5710,
    "endFrame": 5750,
    "words": [
      {
        "word": "He",
        "startFrame": 5710,
        "endFrame": 5718
      },
      {
        "word": "doesn't",
        "startFrame": 5721,
        "endFrame": 5736
      },
      {
        "word": "say",
        "startFrame": 5739,
        "endFrame": 5746
      }
    ]
  },
  {
    "startFrame": 5749,
    "endFrame": 5800,
    "words": [
      {
        "word": "a",
        "startFrame": 5749,
        "endFrame": 5752
      },
      {
        "word": "word.",
        "startFrame": 5753,
        "endFrame": 5773
      }
    ]
  },
  {
    "startFrame": 5800,
    "endFrame": 5838,
    "words": [
      {
        "word": "He",
        "startFrame": 5800,
        "endFrame": 5807
      },
      {
        "word": "pulls",
        "startFrame": 5810,
        "endFrame": 5826
      },
      {
        "word": "out",
        "startFrame": 5828,
        "endFrame": 5834
      }
    ]
  },
  {
    "startFrame": 5836,
    "endFrame": 5898,
    "words": [
      {
        "word": "his",
        "startFrame": 5836,
        "endFrame": 5841
      },
      {
        "word": "own",
        "startFrame": 5844,
        "endFrame": 5852
      },
      {
        "word": "vape...",
        "startFrame": 5856,
        "endFrame": 5879
      }
    ]
  },
  {
    "startFrame": 5898,
    "endFrame": 5941,
    "words": [
      {
        "word": "and",
        "startFrame": 5898,
        "endFrame": 5907
      },
      {
        "word": "rips",
        "startFrame": 5911,
        "endFrame": 5926
      },
      {
        "word": "an",
        "startFrame": 5929,
        "endFrame": 5934
      }
    ]
  },
  {
    "startFrame": 5941,
    "endFrame": 6023,
    "words": [
      {
        "word": "absolute",
        "startFrame": 5941,
        "endFrame": 5974
      },
      {
        "word": "blinker.",
        "startFrame": 5976,
        "endFrame": 6019
      }
    ]
  },
  {
    "startFrame": 6101,
    "endFrame": 6170,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 6101,
        "endFrame": 6147
      }
    ]
  },
  {
    "startFrame": 6170,
    "endFrame": 6215,
    "words": [
      {
        "word": "you",
        "startFrame": 6170,
        "endFrame": 6176
      },
      {
        "word": "forgot",
        "startFrame": 6182,
        "endFrame": 6203
      },
      {
        "word": "the",
        "startFrame": 6205,
        "endFrame": 6210
      }
    ]
  },
  {
    "startFrame": 6215,
    "endFrame": 6287,
    "words": [
      {
        "word": "Oreos.",
        "startFrame": 6215,
        "endFrame": 6264
      }
    ]
  },
  {
    "startFrame": 6287,
    "endFrame": 6371,
    "words": [
      {
        "word": "Grab",
        "startFrame": 6287,
        "endFrame": 6308
      },
      {
        "word": "two",
        "startFrame": 6312,
        "endFrame": 6323
      },
      {
        "word": "packs",
        "startFrame": 6328,
        "endFrame": 6357
      }
    ]
  },
  {
    "startFrame": 6371,
    "endFrame": 6417,
    "words": [
      {
        "word": "and",
        "startFrame": 6371,
        "endFrame": 6386
      },
      {
        "word": "I'll",
        "startFrame": 6390,
        "endFrame": 6400
      },
      {
        "word": "give",
        "startFrame": 6403,
        "endFrame": 6413
      }
    ]
  },
  {
    "startFrame": 6415,
    "endFrame": 6481,
    "words": [
      {
        "word": "you",
        "startFrame": 6415,
        "endFrame": 6421
      },
      {
        "word": "my",
        "startFrame": 6426,
        "endFrame": 6435
      },
      {
        "word": "employee",
        "startFrame": 6440,
        "endFrame": 6476
      }
    ]
  },
  {
    "startFrame": 6481,
    "endFrame": 6545,
    "words": [
      {
        "word": "discount.",
        "startFrame": 6481,
        "endFrame": 6541
      }
    ]
  },
  {
    "startFrame": 6565,
    "endFrame": 6602,
    "words": [
      {
        "word": "You",
        "startFrame": 6565,
        "endFrame": 6574
      },
      {
        "word": "walked",
        "startFrame": 6578,
        "endFrame": 6591
      },
      {
        "word": "in",
        "startFrame": 6594,
        "endFrame": 6598
      }
    ]
  },
  {
    "startFrame": 6601,
    "endFrame": 6653,
    "words": [
      {
        "word": "for",
        "startFrame": 6601,
        "endFrame": 6608
      },
      {
        "word": "one",
        "startFrame": 6613,
        "endFrame": 6623
      },
      {
        "word": "water.",
        "startFrame": 6626,
        "endFrame": 6649
      }
    ]
  },
  {
    "startFrame": 6653,
    "endFrame": 6697,
    "words": [
      {
        "word": "You're",
        "startFrame": 6653,
        "endFrame": 6665
      },
      {
        "word": "walking",
        "startFrame": 6667,
        "endFrame": 6685
      },
      {
        "word": "out",
        "startFrame": 6687,
        "endFrame": 6693
      }
    ]
  },
  {
    "startFrame": 6695,
    "endFrame": 6726,
    "words": [
      {
        "word": "with",
        "startFrame": 6695,
        "endFrame": 6702
      },
      {
        "word": "half",
        "startFrame": 6704,
        "endFrame": 6715
      },
      {
        "word": "the",
        "startFrame": 6718,
        "endFrame": 6722
      }
    ]
  },
  {
    "startFrame": 6724,
    "endFrame": 6771,
    "words": [
      {
        "word": "store...",
        "startFrame": 6724,
        "endFrame": 6752
      }
    ]
  },
  {
    "startFrame": 6771,
    "endFrame": 6801,
    "words": [
      {
        "word": "and",
        "startFrame": 6771,
        "endFrame": 6780
      },
      {
        "word": "a",
        "startFrame": 6784,
        "endFrame": 6787
      },
      {
        "word": "new",
        "startFrame": 6789,
        "endFrame": 6797
      }
    ]
  },
  {
    "startFrame": 6800,
    "endFrame": 6845,
    "words": [
      {
        "word": "plug.",
        "startFrame": 6800,
        "endFrame": 6841
      }
    ]
  },
  {
    "startFrame": 6855,
    "endFrame": 6915,
    "words": [
      {
        "word": "Honestly?",
        "startFrame": 6855,
        "endFrame": 6898
      }
    ]
  },
  {
    "startFrame": 6915,
    "endFrame": 6972,
    "words": [
      {
        "word": "Best",
        "startFrame": 6915,
        "endFrame": 6931
      },
      {
        "word": "grocery",
        "startFrame": 6934,
        "endFrame": 6957
      },
      {
        "word": "run",
        "startFrame": 6960,
        "endFrame": 6968
      }
    ]
  },
  {
    "startFrame": 6970,
    "endFrame": 7032,
    "words": [
      {
        "word": "of",
        "startFrame": 6970,
        "endFrame": 6973
      },
      {
        "word": "my",
        "startFrame": 6977,
        "endFrame": 6983
      },
      {
        "word": "life.",
        "startFrame": 6988,
        "endFrame": 7028
      }
    ]
  }
];
