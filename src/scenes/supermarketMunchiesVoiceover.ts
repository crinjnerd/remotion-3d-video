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

// Full 22-beat SupermarketMunchies script @ 60fps (6759 frames = 112.65s)
// Voices: Narrator=Eric, Hero=Liam, Friend=Will, Grandma=Matilda, Cashier=Laura, Manager=Bill
export const SUPERMARKET_TIMINGS = {
  totalFrames: 6759,
  bgmStopFrame: 4340,
  bgmResumeFrame: 5754,
} as const;

export const BEAT_TIMINGS: Record<number, BeatRange> = {
  "1": {
    "start": 0,
    "end": 361
  },
  "2": {
    "start": 361,
    "end": 849
  },
  "3": {
    "start": 849,
    "end": 1047
  },
  "4": {
    "start": 1047,
    "end": 1326
  },
  "5": {
    "start": 1326,
    "end": 1591
  },
  "6": {
    "start": 1591,
    "end": 2044
  },
  "7": {
    "start": 2044,
    "end": 2381
  },
  "8": {
    "start": 2381,
    "end": 2668
  },
  "9": {
    "start": 2668,
    "end": 2974
  },
  "10": {
    "start": 2974,
    "end": 3360
  },
  "11": {
    "start": 3360,
    "end": 3689
  },
  "12": {
    "start": 3689,
    "end": 3921
  },
  "13": {
    "start": 3921,
    "end": 4103
  },
  "14": {
    "start": 4103,
    "end": 4340
  },
  "15": {
    "start": 4340,
    "end": 4544
  },
  "16": {
    "start": 4544,
    "end": 4702
  },
  "17": {
    "start": 4702,
    "end": 5016
  },
  "18": {
    "start": 5016,
    "end": 5189
  },
  "19": {
    "start": 5189,
    "end": 5433
  },
  "20": {
    "start": 5433,
    "end": 5754
  },
  "21": {
    "start": 5754,
    "end": 6218
  },
  "22": {
    "start": 6218,
    "end": 6759
  }
};

export const VAPE_HIT_WINDOWS: Record<string, VapeHitWindow> = {
  "b01Hero": {
    "start": 18,
    "duration": 165,
    "character": "hero"
  },
  "b02Friend": {
    "start": 373,
    "duration": 155,
    "character": "friend"
  },
  "b06Friend": {
    "start": 1609,
    "duration": 155,
    "character": "friend"
  },
  "b11Hero": {
    "start": 3455,
    "duration": 155,
    "character": "hero"
  },
  "b20Manager": {
    "start": 5511,
    "duration": 170,
    "character": "manager"
  },
  "b22Hero": {
    "start": 6502,
    "duration": 155,
    "character": "hero"
  }
};

export const SUPERMARKET_CLIPS: SupermarketVoiceoverClip[] = [
  {
    "fileName": "sm-beat-01.mp3",
    "startFrame": 0,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 1,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-02a.mp3",
    "startFrame": 361,
    "durationFrames": 248,
    "volume": 1.0,
    "beat": 2,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-02b.mp3",
    "startFrame": 654,
    "durationFrames": 173,
    "volume": 1.0,
    "beat": 2,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-03.mp3",
    "startFrame": 849,
    "durationFrames": 178,
    "volume": 1.0,
    "beat": 3,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-04.mp3",
    "startFrame": 1047,
    "durationFrames": 259,
    "volume": 1.0,
    "beat": 4,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-05.mp3",
    "startFrame": 1326,
    "durationFrames": 245,
    "volume": 1.0,
    "beat": 5,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-06a.mp3",
    "startFrame": 1591,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 6,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-06b.mp3",
    "startFrame": 1852,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 6,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-07.mp3",
    "startFrame": 2044,
    "durationFrames": 317,
    "volume": 1.0,
    "beat": 7,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-08.mp3",
    "startFrame": 2381,
    "durationFrames": 267,
    "volume": 1.0,
    "beat": 8,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09a.mp3",
    "startFrame": 2668,
    "durationFrames": 131,
    "volume": 1.0,
    "beat": 9,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09b.mp3",
    "startFrame": 2809,
    "durationFrames": 145,
    "volume": 1.0,
    "beat": 9,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-10a.mp3",
    "startFrame": 2974,
    "durationFrames": 153,
    "volume": 1.0,
    "beat": 10,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-10b.mp3",
    "startFrame": 3137,
    "durationFrames": 201,
    "volume": 1.0,
    "beat": 10,
    "role": "grandma"
  },
  {
    "fileName": "sm-beat-11.mp3",
    "startFrame": 3360,
    "durationFrames": 262,
    "volume": 1.0,
    "beat": 11,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-12.mp3",
    "startFrame": 3689,
    "durationFrames": 212,
    "volume": 1.0,
    "beat": 12,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-13.mp3",
    "startFrame": 3921,
    "durationFrames": 162,
    "volume": 1.0,
    "beat": 13,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-14.mp3",
    "startFrame": 4103,
    "durationFrames": 215,
    "volume": 1.0,
    "beat": 14,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-15.mp3",
    "startFrame": 4340,
    "durationFrames": 176,
    "volume": 1.0,
    "beat": 15,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-16.mp3",
    "startFrame": 4544,
    "durationFrames": 140,
    "volume": 1.0,
    "beat": 16,
    "role": "cashier"
  },
  {
    "fileName": "sm-beat-17.mp3",
    "startFrame": 4702,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 17,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-18.mp3",
    "startFrame": 5016,
    "durationFrames": 153,
    "volume": 1.0,
    "beat": 18,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-19.mp3",
    "startFrame": 5189,
    "durationFrames": 220,
    "volume": 1.0,
    "beat": 19,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-20.mp3",
    "startFrame": 5433,
    "durationFrames": 242,
    "volume": 1.0,
    "beat": 20,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-21.mp3",
    "startFrame": 5754,
    "durationFrames": 442,
    "volume": 1.0,
    "beat": 21,
    "role": "manager"
  },
  {
    "fileName": "sm-beat-22a.mp3",
    "startFrame": 6218,
    "durationFrames": 248,
    "volume": 1.0,
    "beat": 22,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-22b.mp3",
    "startFrame": 6478,
    "durationFrames": 176,
    "volume": 1.0,
    "beat": 22,
    "role": "hero"
  }
];

export const CAPTION_CHUNKS: CaptionChunk[] = [
  {
    "startFrame": 0,
    "endFrame": 56,
    "words": [
      {
        "word": "You're",
        "startFrame": 0,
        "endFrame": 17
      },
      {
        "word": "so",
        "startFrame": 20,
        "endFrame": 29
      },
      {
        "word": "fucking",
        "startFrame": 33,
        "endFrame": 52
      }
    ]
  },
  {
    "startFrame": 56,
    "endFrame": 87,
    "words": [
      {
        "word": "fried",
        "startFrame": 56,
        "endFrame": 72
      },
      {
        "word": "in",
        "startFrame": 74,
        "endFrame": 77
      },
      {
        "word": "the",
        "startFrame": 79,
        "endFrame": 83
      }
    ]
  },
  {
    "startFrame": 85,
    "endFrame": 178,
    "words": [
      {
        "word": "Supermart",
        "startFrame": 85,
        "endFrame": 113
      },
      {
        "word": "parking",
        "startFrame": 116,
        "endFrame": 137
      },
      {
        "word": "lot,",
        "startFrame": 139,
        "endFrame": 161
      }
    ]
  },
  {
    "startFrame": 178,
    "endFrame": 216,
    "words": [
      {
        "word": "you",
        "startFrame": 178,
        "endFrame": 184
      },
      {
        "word": "forgot",
        "startFrame": 189,
        "endFrame": 204
      },
      {
        "word": "why",
        "startFrame": 206,
        "endFrame": 212
      }
    ]
  },
  {
    "startFrame": 215,
    "endFrame": 261,
    "words": [
      {
        "word": "you",
        "startFrame": 215,
        "endFrame": 220
      },
      {
        "word": "even",
        "startFrame": 224,
        "endFrame": 235
      },
      {
        "word": "drove",
        "startFrame": 238,
        "endFrame": 257
      }
    ]
  },
  {
    "startFrame": 260,
    "endFrame": 294,
    "words": [
      {
        "word": "here.",
        "startFrame": 260,
        "endFrame": 290
      }
    ]
  },
  {
    "startFrame": 361,
    "endFrame": 408,
    "words": [
      {
        "word": "Your",
        "startFrame": 361,
        "endFrame": 374
      },
      {
        "word": "friend",
        "startFrame": 377,
        "endFrame": 388
      },
      {
        "word": "rips",
        "startFrame": 391,
        "endFrame": 404
      }
    ]
  },
  {
    "startFrame": 406,
    "endFrame": 456,
    "words": [
      {
        "word": "a",
        "startFrame": 406,
        "endFrame": 409
      },
      {
        "word": "blinker,",
        "startFrame": 410,
        "endFrame": 433
      },
      {
        "word": "blows",
        "startFrame": 436,
        "endFrame": 452
      }
    ]
  },
  {
    "startFrame": 454,
    "endFrame": 488,
    "words": [
      {
        "word": "a",
        "startFrame": 454,
        "endFrame": 457
      },
      {
        "word": "cloud",
        "startFrame": 459,
        "endFrame": 475
      },
      {
        "word": "into",
        "startFrame": 477,
        "endFrame": 484
      }
    ]
  },
  {
    "startFrame": 487,
    "endFrame": 525,
    "words": [
      {
        "word": "the",
        "startFrame": 487,
        "endFrame": 491
      },
      {
        "word": "sky,",
        "startFrame": 493,
        "endFrame": 514
      },
      {
        "word": "and",
        "startFrame": 516,
        "endFrame": 521
      }
    ]
  },
  {
    "startFrame": 524,
    "endFrame": 561,
    "words": [
      {
        "word": "looks",
        "startFrame": 524,
        "endFrame": 537
      },
      {
        "word": "dead",
        "startFrame": 541,
        "endFrame": 553
      },
      {
        "word": "in",
        "startFrame": 554,
        "endFrame": 557
      }
    ]
  },
  {
    "startFrame": 560,
    "endFrame": 610,
    "words": [
      {
        "word": "your",
        "startFrame": 560,
        "endFrame": 567
      },
      {
        "word": "soul.",
        "startFrame": 570,
        "endFrame": 606
      }
    ]
  },
  {
    "startFrame": 654,
    "endFrame": 697,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 654,
        "endFrame": 678
      }
    ]
  },
  {
    "startFrame": 697,
    "endFrame": 739,
    "words": [
      {
        "word": "my",
        "startFrame": 697,
        "endFrame": 703
      },
      {
        "word": "stomach",
        "startFrame": 706,
        "endFrame": 725
      },
      {
        "word": "just",
        "startFrame": 727,
        "endFrame": 735
      }
    ]
  },
  {
    "startFrame": 739,
    "endFrame": 828,
    "words": [
      {
        "word": "growled",
        "startFrame": 739,
        "endFrame": 765
      },
      {
        "word": "in",
        "startFrame": 767,
        "endFrame": 770
      },
      {
        "word": "cursive.",
        "startFrame": 775,
        "endFrame": 824
      }
    ]
  },
  {
    "startFrame": 849,
    "endFrame": 882,
    "words": [
      {
        "word": "The",
        "startFrame": 849,
        "endFrame": 857
      },
      {
        "word": "plan",
        "startFrame": 860,
        "endFrame": 871
      },
      {
        "word": "is",
        "startFrame": 875,
        "endFrame": 878
      }
    ]
  },
  {
    "startFrame": 880,
    "endFrame": 903,
    "words": [
      {
        "word": "simple.",
        "startFrame": 880,
        "endFrame": 899
      }
    ]
  },
  {
    "startFrame": 901,
    "endFrame": 956,
    "words": [
      {
        "word": "Grab",
        "startFrame": 901,
        "endFrame": 916
      },
      {
        "word": "one",
        "startFrame": 921,
        "endFrame": 930
      },
      {
        "word": "water,",
        "startFrame": 932,
        "endFrame": 951
      }
    ]
  },
  {
    "startFrame": 956,
    "endFrame": 1029,
    "words": [
      {
        "word": "leave",
        "startFrame": 956,
        "endFrame": 971
      },
      {
        "word": "immediately.",
        "startFrame": 973,
        "endFrame": 1025
      }
    ]
  },
  {
    "startFrame": 1047,
    "endFrame": 1087,
    "words": [
      {
        "word": "Then",
        "startFrame": 1047,
        "endFrame": 1060
      },
      {
        "word": "you",
        "startFrame": 1063,
        "endFrame": 1068
      },
      {
        "word": "step",
        "startFrame": 1071,
        "endFrame": 1083
      }
    ]
  },
  {
    "startFrame": 1086,
    "endFrame": 1179,
    "words": [
      {
        "word": "into",
        "startFrame": 1086,
        "endFrame": 1096
      },
      {
        "word": "Aisle",
        "startFrame": 1101,
        "endFrame": 1119
      },
      {
        "word": "Two...",
        "startFrame": 1122,
        "endFrame": 1156
      }
    ]
  },
  {
    "startFrame": 1179,
    "endFrame": 1221,
    "words": [
      {
        "word": "and",
        "startFrame": 1179,
        "endFrame": 1188
      },
      {
        "word": "the",
        "startFrame": 1191,
        "endFrame": 1195
      },
      {
        "word": "munchies",
        "startFrame": 1197,
        "endFrame": 1217
      }
    ]
  },
  {
    "startFrame": 1220,
    "endFrame": 1245,
    "words": [
      {
        "word": "hit",
        "startFrame": 1220,
        "endFrame": 1226
      },
      {
        "word": "like",
        "startFrame": 1228,
        "endFrame": 1236
      },
      {
        "word": "a",
        "startFrame": 1237,
        "endFrame": 1240
      }
    ]
  },
  {
    "startFrame": 1245,
    "endFrame": 1307,
    "words": [
      {
        "word": "freight",
        "startFrame": 1245,
        "endFrame": 1264
      },
      {
        "word": "train.",
        "startFrame": 1266,
        "endFrame": 1303
      }
    ]
  },
  {
    "startFrame": 1326,
    "endFrame": 1378,
    "words": [
      {
        "word": "Wait...",
        "startFrame": 1326,
        "endFrame": 1351
      }
    ]
  },
  {
    "startFrame": 1378,
    "endFrame": 1409,
    "words": [
      {
        "word": "why",
        "startFrame": 1378,
        "endFrame": 1387
      },
      {
        "word": "do",
        "startFrame": 1389,
        "endFrame": 1393
      },
      {
        "word": "these",
        "startFrame": 1396,
        "endFrame": 1405
      }
    ]
  },
  {
    "startFrame": 1409,
    "endFrame": 1460,
    "words": [
      {
        "word": "nacho",
        "startFrame": 1409,
        "endFrame": 1427
      },
      {
        "word": "chips",
        "startFrame": 1430,
        "endFrame": 1445
      },
      {
        "word": "look",
        "startFrame": 1448,
        "endFrame": 1456
      }
    ]
  },
  {
    "startFrame": 1459,
    "endFrame": 1500,
    "words": [
      {
        "word": "like",
        "startFrame": 1459,
        "endFrame": 1466
      },
      {
        "word": "they're",
        "startFrame": 1467,
        "endFrame": 1478
      },
      {
        "word": "calling",
        "startFrame": 1480,
        "endFrame": 1496
      }
    ]
  },
  {
    "startFrame": 1499,
    "endFrame": 1572,
    "words": [
      {
        "word": "my",
        "startFrame": 1499,
        "endFrame": 1503
      },
      {
        "word": "government",
        "startFrame": 1508,
        "endFrame": 1529
      },
      {
        "word": "name?",
        "startFrame": 1532,
        "endFrame": 1568
      }
    ]
  },
  {
    "startFrame": 1591,
    "endFrame": 1637,
    "words": [
      {
        "word": "Your",
        "startFrame": 1591,
        "endFrame": 1603
      },
      {
        "word": "friend",
        "startFrame": 1606,
        "endFrame": 1619
      },
      {
        "word": "isn't",
        "startFrame": 1622,
        "endFrame": 1633
      }
    ]
  },
  {
    "startFrame": 1636,
    "endFrame": 1659,
    "words": [
      {
        "word": "helping.",
        "startFrame": 1636,
        "endFrame": 1655
      }
    ]
  },
  {
    "startFrame": 1656,
    "endFrame": 1711,
    "words": [
      {
        "word": "He's",
        "startFrame": 1656,
        "endFrame": 1666
      },
      {
        "word": "already",
        "startFrame": 1670,
        "endFrame": 1689
      },
      {
        "word": "ripping",
        "startFrame": 1692,
        "endFrame": 1707
      }
    ]
  },
  {
    "startFrame": 1710,
    "endFrame": 1759,
    "words": [
      {
        "word": "the",
        "startFrame": 1710,
        "endFrame": 1714
      },
      {
        "word": "pen",
        "startFrame": 1717,
        "endFrame": 1734
      },
      {
        "word": "behind",
        "startFrame": 1739,
        "endFrame": 1755
      }
    ]
  },
  {
    "startFrame": 1757,
    "endFrame": 1815,
    "words": [
      {
        "word": "the",
        "startFrame": 1757,
        "endFrame": 1762
      },
      {
        "word": "Cheetos.",
        "startFrame": 1764,
        "endFrame": 1811
      }
    ]
  },
  {
    "startFrame": 1852,
    "endFrame": 1910,
    "words": [
      {
        "word": "Get",
        "startFrame": 1852,
        "endFrame": 1865
      },
      {
        "word": "four",
        "startFrame": 1869,
        "endFrame": 1882
      },
      {
        "word": "bags,",
        "startFrame": 1886,
        "endFrame": 1906
      }
    ]
  },
  {
    "startFrame": 1907,
    "endFrame": 1928,
    "words": [
      {
        "word": "bro.",
        "startFrame": 1907,
        "endFrame": 1924
      }
    ]
  },
  {
    "startFrame": 1926,
    "endFrame": 1972,
    "words": [
      {
        "word": "It's",
        "startFrame": 1926,
        "endFrame": 1936
      },
      {
        "word": "basically",
        "startFrame": 1938,
        "endFrame": 1963
      },
      {
        "word": "a",
        "startFrame": 1965,
        "endFrame": 1968
      }
    ]
  },
  {
    "startFrame": 1970,
    "endFrame": 2023,
    "words": [
      {
        "word": "vegetable.",
        "startFrame": 1970,
        "endFrame": 2019
      }
    ]
  },
  {
    "startFrame": 2044,
    "endFrame": 2091,
    "words": [
      {
        "word": "Two",
        "startFrame": 2044,
        "endFrame": 2054
      },
      {
        "word": "minutes",
        "startFrame": 2057,
        "endFrame": 2070
      },
      {
        "word": "later,",
        "startFrame": 2073,
        "endFrame": 2087
      }
    ]
  },
  {
    "startFrame": 2089,
    "endFrame": 2126,
    "words": [
      {
        "word": "you've",
        "startFrame": 2089,
        "endFrame": 2098
      },
      {
        "word": "got",
        "startFrame": 2100,
        "endFrame": 2108
      },
      {
        "word": "six",
        "startFrame": 2111,
        "endFrame": 2122
      }
    ]
  },
  {
    "startFrame": 2125,
    "endFrame": 2172,
    "words": [
      {
        "word": "bags",
        "startFrame": 2125,
        "endFrame": 2141
      },
      {
        "word": "of",
        "startFrame": 2143,
        "endFrame": 2146
      },
      {
        "word": "chips,",
        "startFrame": 2148,
        "endFrame": 2168
      }
    ]
  },
  {
    "startFrame": 2170,
    "endFrame": 2214,
    "words": [
      {
        "word": "three",
        "startFrame": 2170,
        "endFrame": 2183
      },
      {
        "word": "boxes",
        "startFrame": 2185,
        "endFrame": 2205
      },
      {
        "word": "of",
        "startFrame": 2207,
        "endFrame": 2210
      }
    ]
  },
  {
    "startFrame": 2213,
    "endFrame": 2258,
    "words": [
      {
        "word": "cereal,",
        "startFrame": 2213,
        "endFrame": 2237
      },
      {
        "word": "and",
        "startFrame": 2240,
        "endFrame": 2248
      },
      {
        "word": "a",
        "startFrame": 2251,
        "endFrame": 2254
      }
    ]
  },
  {
    "startFrame": 2256,
    "endFrame": 2315,
    "words": [
      {
        "word": "family-size",
        "startFrame": 2256,
        "endFrame": 2291
      },
      {
        "word": "tub",
        "startFrame": 2293,
        "endFrame": 2304
      },
      {
        "word": "of",
        "startFrame": 2307,
        "endFrame": 2310
      }
    ]
  },
  {
    "startFrame": 2315,
    "endFrame": 2363,
    "words": [
      {
        "word": "ice",
        "startFrame": 2315,
        "endFrame": 2323
      },
      {
        "word": "cream.",
        "startFrame": 2326,
        "endFrame": 2359
      }
    ]
  },
  {
    "startFrame": 2381,
    "endFrame": 2421,
    "words": [
      {
        "word": "You",
        "startFrame": 2381,
        "endFrame": 2391
      },
      {
        "word": "didn't",
        "startFrame": 2394,
        "endFrame": 2405
      },
      {
        "word": "even",
        "startFrame": 2407,
        "endFrame": 2417
      }
    ]
  },
  {
    "startFrame": 2420,
    "endFrame": 2445,
    "words": [
      {
        "word": "make",
        "startFrame": 2420,
        "endFrame": 2430
      },
      {
        "word": "it",
        "startFrame": 2432,
        "endFrame": 2436
      },
      {
        "word": "to",
        "startFrame": 2438,
        "endFrame": 2441
      }
    ]
  },
  {
    "startFrame": 2444,
    "endFrame": 2504,
    "words": [
      {
        "word": "checkout.",
        "startFrame": 2444,
        "endFrame": 2476
      }
    ]
  },
  {
    "startFrame": 2506,
    "endFrame": 2559,
    "words": [
      {
        "word": "You're",
        "startFrame": 2506,
        "endFrame": 2522
      },
      {
        "word": "already",
        "startFrame": 2525,
        "endFrame": 2541
      },
      {
        "word": "eating",
        "startFrame": 2544,
        "endFrame": 2555
      }
    ]
  },
  {
    "startFrame": 2557,
    "endFrame": 2582,
    "words": [
      {
        "word": "a",
        "startFrame": 2557,
        "endFrame": 2560
      },
      {
        "word": "bag",
        "startFrame": 2561,
        "endFrame": 2572
      },
      {
        "word": "you",
        "startFrame": 2574,
        "endFrame": 2578
      }
    ]
  },
  {
    "startFrame": 2582,
    "endFrame": 2650,
    "words": [
      {
        "word": "haven't",
        "startFrame": 2582,
        "endFrame": 2595
      },
      {
        "word": "paid",
        "startFrame": 2597,
        "endFrame": 2609
      },
      {
        "word": "for.",
        "startFrame": 2613,
        "endFrame": 2646
      }
    ]
  },
  {
    "startFrame": 2668,
    "endFrame": 2705,
    "words": [
      {
        "word": "An",
        "startFrame": 2668,
        "endFrame": 2676
      },
      {
        "word": "old",
        "startFrame": 2679,
        "endFrame": 2687
      },
      {
        "word": "lady",
        "startFrame": 2690,
        "endFrame": 2701
      }
    ]
  },
  {
    "startFrame": 2705,
    "endFrame": 2752,
    "words": [
      {
        "word": "rolls",
        "startFrame": 2705,
        "endFrame": 2717
      },
      {
        "word": "up",
        "startFrame": 2720,
        "endFrame": 2725
      },
      {
        "word": "beside",
        "startFrame": 2728,
        "endFrame": 2748
      }
    ]
  },
  {
    "startFrame": 2749,
    "endFrame": 2760,
    "words": [
      {
        "word": "you.",
        "startFrame": 2749,
        "endFrame": 2756
      }
    ]
  },
  {
    "startFrame": 2759,
    "endFrame": 2800,
    "words": [
      {
        "word": "You",
        "startFrame": 2759,
        "endFrame": 2764
      },
      {
        "word": "freeze.",
        "startFrame": 2768,
        "endFrame": 2796
      }
    ]
  },
  {
    "startFrame": 2809,
    "endFrame": 2878,
    "words": [
      {
        "word": "Act",
        "startFrame": 2809,
        "endFrame": 2824
      },
      {
        "word": "normal,",
        "startFrame": 2828,
        "endFrame": 2847
      },
      {
        "word": "bro.",
        "startFrame": 2849,
        "endFrame": 2867
      }
    ]
  },
  {
    "startFrame": 2878,
    "endFrame": 2955,
    "words": [
      {
        "word": "She",
        "startFrame": 2878,
        "endFrame": 2886
      },
      {
        "word": "definitely",
        "startFrame": 2890,
        "endFrame": 2913
      },
      {
        "word": "knows.",
        "startFrame": 2915,
        "endFrame": 2951
      }
    ]
  },
  {
    "startFrame": 2974,
    "endFrame": 3005,
    "words": [
      {
        "word": "Then",
        "startFrame": 2974,
        "endFrame": 2985
      },
      {
        "word": "you",
        "startFrame": 2987,
        "endFrame": 2991
      },
      {
        "word": "look",
        "startFrame": 2994,
        "endFrame": 3001
      }
    ]
  },
  {
    "startFrame": 3004,
    "endFrame": 3044,
    "words": [
      {
        "word": "at",
        "startFrame": 3004,
        "endFrame": 3007
      },
      {
        "word": "her",
        "startFrame": 3009,
        "endFrame": 3014
      },
      {
        "word": "eyes.",
        "startFrame": 3019,
        "endFrame": 3037
      }
    ]
  },
  {
    "startFrame": 3044,
    "endFrame": 3082,
    "words": [
      {
        "word": "Grandma",
        "startFrame": 3044,
        "endFrame": 3062
      },
      {
        "word": "is",
        "startFrame": 3063,
        "endFrame": 3067
      },
      {
        "word": "on",
        "startFrame": 3072,
        "endFrame": 3078
      }
    ]
  },
  {
    "startFrame": 3081,
    "endFrame": 3128,
    "words": [
      {
        "word": "Mars.",
        "startFrame": 3081,
        "endFrame": 3124
      }
    ]
  },
  {
    "startFrame": 3137,
    "endFrame": 3200,
    "words": [
      {
        "word": "Sweetie...",
        "startFrame": 3137,
        "endFrame": 3174
      }
    ]
  },
  {
    "startFrame": 3200,
    "endFrame": 3251,
    "words": [
      {
        "word": "do",
        "startFrame": 3200,
        "endFrame": 3207
      },
      {
        "word": "these",
        "startFrame": 3211,
        "endFrame": 3221
      },
      {
        "word": "frosted",
        "startFrame": 3223,
        "endFrame": 3247
      }
    ]
  },
  {
    "startFrame": 3249,
    "endFrame": 3287,
    "words": [
      {
        "word": "flakes",
        "startFrame": 3249,
        "endFrame": 3267
      },
      {
        "word": "come",
        "startFrame": 3269,
        "endFrame": 3278
      },
      {
        "word": "in",
        "startFrame": 3280,
        "endFrame": 3283
      }
    ]
  },
  {
    "startFrame": 3285,
    "endFrame": 3339,
    "words": [
      {
        "word": "spicy?",
        "startFrame": 3285,
        "endFrame": 3335
      }
    ]
  },
  {
    "startFrame": 3360,
    "endFrame": 3392,
    "words": [
      {
        "word": "You",
        "startFrame": 3360,
        "endFrame": 3370
      },
      {
        "word": "hit",
        "startFrame": 3375,
        "endFrame": 3382
      },
      {
        "word": "the",
        "startFrame": 3384,
        "endFrame": 3388
      }
    ]
  },
  {
    "startFrame": 3391,
    "endFrame": 3422,
    "words": [
      {
        "word": "bakery.",
        "startFrame": 3391,
        "endFrame": 3418
      }
    ]
  },
  {
    "startFrame": 3422,
    "endFrame": 3449,
    "words": [
      {
        "word": "You",
        "startFrame": 3422,
        "endFrame": 3429
      },
      {
        "word": "hit",
        "startFrame": 3432,
        "endFrame": 3439
      },
      {
        "word": "the",
        "startFrame": 3441,
        "endFrame": 3445
      }
    ]
  },
  {
    "startFrame": 3447,
    "endFrame": 3486,
    "words": [
      {
        "word": "freezer.",
        "startFrame": 3447,
        "endFrame": 3476
      }
    ]
  },
  {
    "startFrame": 3486,
    "endFrame": 3534,
    "words": [
      {
        "word": "You",
        "startFrame": 3486,
        "endFrame": 3494
      },
      {
        "word": "sneak",
        "startFrame": 3497,
        "endFrame": 3512
      },
      {
        "word": "one",
        "startFrame": 3519,
        "endFrame": 3530
      }
    ]
  },
  {
    "startFrame": 3532,
    "endFrame": 3579,
    "words": [
      {
        "word": "more",
        "startFrame": 3532,
        "endFrame": 3542
      },
      {
        "word": "blinker",
        "startFrame": 3545,
        "endFrame": 3566
      },
      {
        "word": "by",
        "startFrame": 3570,
        "endFrame": 3575
      }
    ]
  },
  {
    "startFrame": 3578,
    "endFrame": 3623,
    "words": [
      {
        "word": "the",
        "startFrame": 3578,
        "endFrame": 3582
      },
      {
        "word": "milk.",
        "startFrame": 3584,
        "endFrame": 3619
      }
    ]
  },
  {
    "startFrame": 3689,
    "endFrame": 3740,
    "words": [
      {
        "word": "You",
        "startFrame": 3689,
        "endFrame": 3699
      },
      {
        "word": "finally",
        "startFrame": 3703,
        "endFrame": 3721
      },
      {
        "word": "roll",
        "startFrame": 3725,
        "endFrame": 3736
      }
    ]
  },
  {
    "startFrame": 3739,
    "endFrame": 3782,
    "words": [
      {
        "word": "up",
        "startFrame": 3739,
        "endFrame": 3744
      },
      {
        "word": "to",
        "startFrame": 3747,
        "endFrame": 3750
      },
      {
        "word": "checkout",
        "startFrame": 3754,
        "endFrame": 3778
      }
    ]
  },
  {
    "startFrame": 3780,
    "endFrame": 3812,
    "words": [
      {
        "word": "with",
        "startFrame": 3780,
        "endFrame": 3787
      },
      {
        "word": "a",
        "startFrame": 3789,
        "endFrame": 3792
      },
      {
        "word": "cart",
        "startFrame": 3794,
        "endFrame": 3808
      }
    ]
  },
  {
    "startFrame": 3811,
    "endFrame": 3853,
    "words": [
      {
        "word": "that",
        "startFrame": 3811,
        "endFrame": 3818
      },
      {
        "word": "requires",
        "startFrame": 3821,
        "endFrame": 3844
      },
      {
        "word": "a",
        "startFrame": 3846,
        "endFrame": 3849
      }
    ]
  },
  {
    "startFrame": 3850,
    "endFrame": 3902,
    "words": [
      {
        "word": "forklift.",
        "startFrame": 3850,
        "endFrame": 3898
      }
    ]
  },
  {
    "startFrame": 3921,
    "endFrame": 3974,
    "words": [
      {
        "word": "The",
        "startFrame": 3921,
        "endFrame": 3930
      },
      {
        "word": "cashier",
        "startFrame": 3933,
        "endFrame": 3952
      },
      {
        "word": "starts",
        "startFrame": 3955,
        "endFrame": 3970
      }
    ]
  },
  {
    "startFrame": 3973,
    "endFrame": 4004,
    "words": [
      {
        "word": "scanning.",
        "startFrame": 3973,
        "endFrame": 4000
      }
    ]
  },
  {
    "startFrame": 4001,
    "endFrame": 4023,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4001,
        "endFrame": 4019
      }
    ]
  },
  {
    "startFrame": 4020,
    "endFrame": 4043,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4020,
        "endFrame": 4039
      }
    ]
  },
  {
    "startFrame": 4042,
    "endFrame": 4084,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4042,
        "endFrame": 4080
      }
    ]
  },
  {
    "startFrame": 4103,
    "endFrame": 4168,
    "words": [
      {
        "word": "You're",
        "startFrame": 4103,
        "endFrame": 4120
      },
      {
        "word": "so",
        "startFrame": 4125,
        "endFrame": 4141
      },
      {
        "word": "geeked,",
        "startFrame": 4146,
        "endFrame": 4164
      }
    ]
  },
  {
    "startFrame": 4168,
    "endFrame": 4218,
    "words": [
      {
        "word": "you",
        "startFrame": 4168,
        "endFrame": 4173
      },
      {
        "word": "accidentally",
        "startFrame": 4178,
        "endFrame": 4205
      },
      {
        "word": "put",
        "startFrame": 4207,
        "endFrame": 4214
      }
    ]
  },
  {
    "startFrame": 4217,
    "endFrame": 4252,
    "words": [
      {
        "word": "your",
        "startFrame": 4217,
        "endFrame": 4223
      },
      {
        "word": "vape",
        "startFrame": 4227,
        "endFrame": 4242
      },
      {
        "word": "on",
        "startFrame": 4244,
        "endFrame": 4248
      }
    ]
  },
  {
    "startFrame": 4250,
    "endFrame": 4319,
    "words": [
      {
        "word": "the",
        "startFrame": 4250,
        "endFrame": 4254
      },
      {
        "word": "conveyor",
        "startFrame": 4256,
        "endFrame": 4279
      },
      {
        "word": "belt.",
        "startFrame": 4281,
        "endFrame": 4315
      }
    ]
  },
  {
    "startFrame": 4340,
    "endFrame": 4408,
    "words": [
      {
        "word": "Everything",
        "startFrame": 4340,
        "endFrame": 4364
      },
      {
        "word": "stops.",
        "startFrame": 4367,
        "endFrame": 4399
      }
    ]
  },
  {
    "startFrame": 4408,
    "endFrame": 4450,
    "words": [
      {
        "word": "Even",
        "startFrame": 4408,
        "endFrame": 4421
      },
      {
        "word": "the",
        "startFrame": 4423,
        "endFrame": 4427
      },
      {
        "word": "store",
        "startFrame": 4429,
        "endFrame": 4446
      }
    ]
  },
  {
    "startFrame": 4449,
    "endFrame": 4517,
    "words": [
      {
        "word": "music",
        "startFrame": 4449,
        "endFrame": 4466
      },
      {
        "word": "cuts",
        "startFrame": 4469,
        "endFrame": 4481
      },
      {
        "word": "out.",
        "startFrame": 4484,
        "endFrame": 4513
      }
    ]
  },
  {
    "startFrame": 4544,
    "endFrame": 4574,
    "words": [
      {
        "word": "Sir...",
        "startFrame": 4544,
        "endFrame": 4570
      }
    ]
  },
  {
    "startFrame": 4573,
    "endFrame": 4627,
    "words": [
      {
        "word": "your",
        "startFrame": 4573,
        "endFrame": 4582
      },
      {
        "word": "mango",
        "startFrame": 4584,
        "endFrame": 4600
      },
      {
        "word": "blinker",
        "startFrame": 4602,
        "endFrame": 4623
      }
    ]
  },
  {
    "startFrame": 4626,
    "endFrame": 4685,
    "words": [
      {
        "word": "isn't",
        "startFrame": 4626,
        "endFrame": 4639
      },
      {
        "word": "ringing",
        "startFrame": 4641,
        "endFrame": 4656
      },
      {
        "word": "up.",
        "startFrame": 4660,
        "endFrame": 4681
      }
    ]
  },
  {
    "startFrame": 4702,
    "endFrame": 4735,
    "words": [
      {
        "word": "Uh...",
        "startFrame": 4702,
        "endFrame": 4722
      }
    ]
  },
  {
    "startFrame": 4735,
    "endFrame": 4825,
    "words": [
      {
        "word": "that's",
        "startFrame": 4735,
        "endFrame": 4751
      },
      {
        "word": "my",
        "startFrame": 4754,
        "endFrame": 4761
      },
      {
        "word": "inhaler.",
        "startFrame": 4765,
        "endFrame": 4797
      }
    ]
  },
  {
    "startFrame": 4839,
    "endFrame": 4913,
    "words": [
      {
        "word": "For",
        "startFrame": 4839,
        "endFrame": 4850
      },
      {
        "word": "my...",
        "startFrame": 4854,
        "endFrame": 4885
      }
    ]
  },
  {
    "startFrame": 4926,
    "endFrame": 4996,
    "words": [
      {
        "word": "snack",
        "startFrame": 4926,
        "endFrame": 4948
      },
      {
        "word": "asthma.",
        "startFrame": 4952,
        "endFrame": 4992
      }
    ]
  },
  {
    "startFrame": 5016,
    "endFrame": 5051,
    "words": [
      {
        "word": "Uh",
        "startFrame": 5016,
        "endFrame": 5026
      },
      {
        "word": "oh.",
        "startFrame": 5029,
        "endFrame": 5045
      }
    ]
  },
  {
    "startFrame": 5051,
    "endFrame": 5099,
    "words": [
      {
        "word": "The",
        "startFrame": 5051,
        "endFrame": 5058
      },
      {
        "word": "store",
        "startFrame": 5060,
        "endFrame": 5072
      },
      {
        "word": "manager",
        "startFrame": 5074,
        "endFrame": 5095
      }
    ]
  },
  {
    "startFrame": 5097,
    "endFrame": 5170,
    "words": [
      {
        "word": "walks",
        "startFrame": 5097,
        "endFrame": 5111
      },
      {
        "word": "straight",
        "startFrame": 5113,
        "endFrame": 5130
      },
      {
        "word": "over.",
        "startFrame": 5132,
        "endFrame": 5166
      }
    ]
  },
  {
    "startFrame": 5189,
    "endFrame": 5219,
    "words": [
      {
        "word": "He",
        "startFrame": 5189,
        "endFrame": 5197
      },
      {
        "word": "looks",
        "startFrame": 5199,
        "endFrame": 5210
      },
      {
        "word": "at",
        "startFrame": 5212,
        "endFrame": 5215
      }
    ]
  },
  {
    "startFrame": 5217,
    "endFrame": 5243,
    "words": [
      {
        "word": "the",
        "startFrame": 5217,
        "endFrame": 5221
      },
      {
        "word": "vape.",
        "startFrame": 5223,
        "endFrame": 5239
      }
    ]
  },
  {
    "startFrame": 5241,
    "endFrame": 5267,
    "words": [
      {
        "word": "He",
        "startFrame": 5241,
        "endFrame": 5244
      },
      {
        "word": "looks",
        "startFrame": 5247,
        "endFrame": 5258
      },
      {
        "word": "at",
        "startFrame": 5260,
        "endFrame": 5263
      }
    ]
  },
  {
    "startFrame": 5265,
    "endFrame": 5327,
    "words": [
      {
        "word": "your",
        "startFrame": 5265,
        "endFrame": 5271
      },
      {
        "word": "forty-two",
        "startFrame": 5274,
        "endFrame": 5296
      },
      {
        "word": "snacks.",
        "startFrame": 5300,
        "endFrame": 5323
      }
    ]
  },
  {
    "startFrame": 5325,
    "endFrame": 5358,
    "words": [
      {
        "word": "Then",
        "startFrame": 5325,
        "endFrame": 5333
      },
      {
        "word": "he",
        "startFrame": 5335,
        "endFrame": 5338
      },
      {
        "word": "locks",
        "startFrame": 5340,
        "endFrame": 5354
      }
    ]
  },
  {
    "startFrame": 5358,
    "endFrame": 5410,
    "words": [
      {
        "word": "eyes",
        "startFrame": 5358,
        "endFrame": 5368
      },
      {
        "word": "with",
        "startFrame": 5369,
        "endFrame": 5378
      },
      {
        "word": "you.",
        "startFrame": 5380,
        "endFrame": 5406
      }
    ]
  },
  {
    "startFrame": 5433,
    "endFrame": 5470,
    "words": [
      {
        "word": "He",
        "startFrame": 5433,
        "endFrame": 5441
      },
      {
        "word": "doesn't",
        "startFrame": 5443,
        "endFrame": 5457
      },
      {
        "word": "say",
        "startFrame": 5459,
        "endFrame": 5466
      }
    ]
  },
  {
    "startFrame": 5469,
    "endFrame": 5490,
    "words": [
      {
        "word": "a",
        "startFrame": 5469,
        "endFrame": 5472
      },
      {
        "word": "word.",
        "startFrame": 5473,
        "endFrame": 5486
      }
    ]
  },
  {
    "startFrame": 5487,
    "endFrame": 5518,
    "words": [
      {
        "word": "He",
        "startFrame": 5487,
        "endFrame": 5491
      },
      {
        "word": "pulls",
        "startFrame": 5494,
        "endFrame": 5505
      },
      {
        "word": "out",
        "startFrame": 5508,
        "endFrame": 5514
      }
    ]
  },
  {
    "startFrame": 5517,
    "endFrame": 5556,
    "words": [
      {
        "word": "his",
        "startFrame": 5517,
        "endFrame": 5521
      },
      {
        "word": "own",
        "startFrame": 5524,
        "endFrame": 5531
      },
      {
        "word": "vape...",
        "startFrame": 5535,
        "endFrame": 5552
      }
    ]
  },
  {
    "startFrame": 5554,
    "endFrame": 5597,
    "words": [
      {
        "word": "and",
        "startFrame": 5554,
        "endFrame": 5566
      },
      {
        "word": "rips",
        "startFrame": 5572,
        "endFrame": 5586
      },
      {
        "word": "an",
        "startFrame": 5588,
        "endFrame": 5593
      }
    ]
  },
  {
    "startFrame": 5597,
    "endFrame": 5677,
    "words": [
      {
        "word": "absolute",
        "startFrame": 5597,
        "endFrame": 5629
      },
      {
        "word": "blinker.",
        "startFrame": 5631,
        "endFrame": 5673
      }
    ]
  },
  {
    "startFrame": 5754,
    "endFrame": 5823,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 5754,
        "endFrame": 5800
      }
    ]
  },
  {
    "startFrame": 5823,
    "endFrame": 5868,
    "words": [
      {
        "word": "you",
        "startFrame": 5823,
        "endFrame": 5829
      },
      {
        "word": "forgot",
        "startFrame": 5835,
        "endFrame": 5856
      },
      {
        "word": "the",
        "startFrame": 5858,
        "endFrame": 5863
      }
    ]
  },
  {
    "startFrame": 5868,
    "endFrame": 5940,
    "words": [
      {
        "word": "Oreos.",
        "startFrame": 5868,
        "endFrame": 5917
      }
    ]
  },
  {
    "startFrame": 5940,
    "endFrame": 6024,
    "words": [
      {
        "word": "Grab",
        "startFrame": 5940,
        "endFrame": 5961
      },
      {
        "word": "two",
        "startFrame": 5965,
        "endFrame": 5976
      },
      {
        "word": "packs",
        "startFrame": 5981,
        "endFrame": 6010
      }
    ]
  },
  {
    "startFrame": 6024,
    "endFrame": 6070,
    "words": [
      {
        "word": "and",
        "startFrame": 6024,
        "endFrame": 6039
      },
      {
        "word": "I'll",
        "startFrame": 6043,
        "endFrame": 6053
      },
      {
        "word": "give",
        "startFrame": 6056,
        "endFrame": 6066
      }
    ]
  },
  {
    "startFrame": 6068,
    "endFrame": 6134,
    "words": [
      {
        "word": "you",
        "startFrame": 6068,
        "endFrame": 6074
      },
      {
        "word": "my",
        "startFrame": 6079,
        "endFrame": 6088
      },
      {
        "word": "employee",
        "startFrame": 6093,
        "endFrame": 6129
      }
    ]
  },
  {
    "startFrame": 6134,
    "endFrame": 6198,
    "words": [
      {
        "word": "discount.",
        "startFrame": 6134,
        "endFrame": 6194
      }
    ]
  },
  {
    "startFrame": 6218,
    "endFrame": 6256,
    "words": [
      {
        "word": "You",
        "startFrame": 6218,
        "endFrame": 6228
      },
      {
        "word": "walked",
        "startFrame": 6231,
        "endFrame": 6246
      },
      {
        "word": "in",
        "startFrame": 6248,
        "endFrame": 6252
      }
    ]
  },
  {
    "startFrame": 6256,
    "endFrame": 6307,
    "words": [
      {
        "word": "for",
        "startFrame": 6256,
        "endFrame": 6263
      },
      {
        "word": "one",
        "startFrame": 6267,
        "endFrame": 6276
      },
      {
        "word": "water.",
        "startFrame": 6279,
        "endFrame": 6300
      }
    ]
  },
  {
    "startFrame": 6307,
    "endFrame": 6355,
    "words": [
      {
        "word": "You're",
        "startFrame": 6307,
        "endFrame": 6321
      },
      {
        "word": "walking",
        "startFrame": 6323,
        "endFrame": 6341
      },
      {
        "word": "out",
        "startFrame": 6344,
        "endFrame": 6351
      }
    ]
  },
  {
    "startFrame": 6353,
    "endFrame": 6382,
    "words": [
      {
        "word": "with",
        "startFrame": 6353,
        "endFrame": 6360
      },
      {
        "word": "half",
        "startFrame": 6362,
        "endFrame": 6371
      },
      {
        "word": "the",
        "startFrame": 6374,
        "endFrame": 6378
      }
    ]
  },
  {
    "startFrame": 6380,
    "endFrame": 6405,
    "words": [
      {
        "word": "store...",
        "startFrame": 6380,
        "endFrame": 6401
      }
    ]
  },
  {
    "startFrame": 6402,
    "endFrame": 6424,
    "words": [
      {
        "word": "and",
        "startFrame": 6402,
        "endFrame": 6407
      },
      {
        "word": "a",
        "startFrame": 6409,
        "endFrame": 6412
      },
      {
        "word": "new",
        "startFrame": 6414,
        "endFrame": 6420
      }
    ]
  },
  {
    "startFrame": 6423,
    "endFrame": 6467,
    "words": [
      {
        "word": "plug.",
        "startFrame": 6423,
        "endFrame": 6463
      }
    ]
  },
  {
    "startFrame": 6478,
    "endFrame": 6538,
    "words": [
      {
        "word": "Honestly?",
        "startFrame": 6478,
        "endFrame": 6521
      }
    ]
  },
  {
    "startFrame": 6538,
    "endFrame": 6595,
    "words": [
      {
        "word": "Best",
        "startFrame": 6538,
        "endFrame": 6554
      },
      {
        "word": "grocery",
        "startFrame": 6557,
        "endFrame": 6580
      },
      {
        "word": "run",
        "startFrame": 6583,
        "endFrame": 6591
      }
    ]
  },
  {
    "startFrame": 6593,
    "endFrame": 6655,
    "words": [
      {
        "word": "of",
        "startFrame": 6593,
        "endFrame": 6596
      },
      {
        "word": "my",
        "startFrame": 6600,
        "endFrame": 6606
      },
      {
        "word": "life.",
        "startFrame": 6611,
        "endFrame": 6651
      }
    ]
  }
];
