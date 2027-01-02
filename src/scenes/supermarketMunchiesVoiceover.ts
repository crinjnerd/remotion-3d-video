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

// Full 22-beat SupermarketMunchies script @ 60fps (7275 frames = 121.25s)
// Voices: Narrator=Eric, Hero=Liam, Friend=Will, Grandma=Matilda, Cashier=Laura, Manager=Bill
export const SUPERMARKET_TIMINGS = {
  totalFrames: 7275,
  bgmStopFrame: 4640,
  bgmResumeFrame: 6240,
} as const;

export const BEAT_TIMINGS: Record<number, BeatRange> = {
  "1": {
    "start": 0,
    "end": 372
  },
  "2": {
    "start": 372,
    "end": 904
  },
  "3": {
    "start": 904,
    "end": 1114
  },
  "4": {
    "start": 1114,
    "end": 1393
  },
  "5": {
    "start": 1393,
    "end": 1658
  },
  "6": {
    "start": 1658,
    "end": 2111
  },
  "7": {
    "start": 2111,
    "end": 2523
  },
  "8": {
    "start": 2523,
    "end": 2810
  },
  "9": {
    "start": 2810,
    "end": 3152
  },
  "10": {
    "start": 3152,
    "end": 3558
  },
  "11": {
    "start": 3558,
    "end": 3898
  },
  "12": {
    "start": 3898,
    "end": 4141
  },
  "13": {
    "start": 4141,
    "end": 4384
  },
  "14": {
    "start": 4384,
    "end": 4640
  },
  "15": {
    "start": 4640,
    "end": 4838
  },
  "16": {
    "start": 4838,
    "end": 4996
  },
  "17": {
    "start": 4996,
    "end": 5310
  },
  "18": {
    "start": 5310,
    "end": 5497
  },
  "19": {
    "start": 5497,
    "end": 5849
  },
  "20": {
    "start": 5849,
    "end": 6240
  },
  "21": {
    "start": 6240,
    "end": 6704
  },
  "22": {
    "start": 6704,
    "end": 7275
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
    "start": 1676,
    "duration": 155,
    "character": "friend"
  },
  "b11Hero": {
    "start": 3653,
    "duration": 155,
    "character": "hero"
  },
  "b20Manager": {
    "start": 5927,
    "duration": 170,
    "character": "manager"
  },
  "b22Hero": {
    "start": 7018,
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
    "durationFrames": 173,
    "volume": 1.0,
    "beat": 2,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-03.mp3",
    "startFrame": 904,
    "durationFrames": 190,
    "volume": 1.0,
    "beat": 3,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-04.mp3",
    "startFrame": 1114,
    "durationFrames": 259,
    "volume": 1.0,
    "beat": 4,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-05.mp3",
    "startFrame": 1393,
    "durationFrames": 245,
    "volume": 1.0,
    "beat": 5,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-06a.mp3",
    "startFrame": 1658,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 6,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-06b.mp3",
    "startFrame": 1919,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 6,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-07.mp3",
    "startFrame": 2111,
    "durationFrames": 392,
    "volume": 1.0,
    "beat": 7,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-08.mp3",
    "startFrame": 2523,
    "durationFrames": 267,
    "volume": 1.0,
    "beat": 8,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09a.mp3",
    "startFrame": 2810,
    "durationFrames": 167,
    "volume": 1.0,
    "beat": 9,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09b.mp3",
    "startFrame": 2987,
    "durationFrames": 145,
    "volume": 1.0,
    "beat": 9,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-10a.mp3",
    "startFrame": 3152,
    "durationFrames": 173,
    "volume": 1.0,
    "beat": 10,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-10b.mp3",
    "startFrame": 3335,
    "durationFrames": 201,
    "volume": 1.0,
    "beat": 10,
    "role": "grandma"
  },
  {
    "fileName": "sm-beat-11.mp3",
    "startFrame": 3558,
    "durationFrames": 273,
    "volume": 1.0,
    "beat": 11,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-12.mp3",
    "startFrame": 3898,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 12,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-13.mp3",
    "startFrame": 4141,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 13,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-14.mp3",
    "startFrame": 4384,
    "durationFrames": 234,
    "volume": 1.0,
    "beat": 14,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-15.mp3",
    "startFrame": 4640,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 15,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-16.mp3",
    "startFrame": 4838,
    "durationFrames": 140,
    "volume": 1.0,
    "beat": 16,
    "role": "cashier"
  },
  {
    "fileName": "sm-beat-17.mp3",
    "startFrame": 4996,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 17,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-18.mp3",
    "startFrame": 5310,
    "durationFrames": 167,
    "volume": 1.0,
    "beat": 18,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-19.mp3",
    "startFrame": 5497,
    "durationFrames": 328,
    "volume": 1.0,
    "beat": 19,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-20.mp3",
    "startFrame": 5849,
    "durationFrames": 312,
    "volume": 1.0,
    "beat": 20,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-21.mp3",
    "startFrame": 6240,
    "durationFrames": 442,
    "volume": 1.0,
    "beat": 21,
    "role": "manager"
  },
  {
    "fileName": "sm-beat-22a.mp3",
    "startFrame": 6704,
    "durationFrames": 278,
    "volume": 1.0,
    "beat": 22,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-22b.mp3",
    "startFrame": 6994,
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
    "endFrame": 752,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 709,
        "endFrame": 733
      }
    ]
  },
  {
    "startFrame": 752,
    "endFrame": 794,
    "words": [
      {
        "word": "my",
        "startFrame": 752,
        "endFrame": 758
      },
      {
        "word": "stomach",
        "startFrame": 761,
        "endFrame": 780
      },
      {
        "word": "just",
        "startFrame": 782,
        "endFrame": 790
      }
    ]
  },
  {
    "startFrame": 794,
    "endFrame": 883,
    "words": [
      {
        "word": "growled",
        "startFrame": 794,
        "endFrame": 820
      },
      {
        "word": "in",
        "startFrame": 822,
        "endFrame": 825
      },
      {
        "word": "cursive.",
        "startFrame": 830,
        "endFrame": 879
      }
    ]
  },
  {
    "startFrame": 904,
    "endFrame": 939,
    "words": [
      {
        "word": "The",
        "startFrame": 904,
        "endFrame": 913
      },
      {
        "word": "plan",
        "startFrame": 916,
        "endFrame": 928
      },
      {
        "word": "is",
        "startFrame": 931,
        "endFrame": 935
      }
    ]
  },
  {
    "startFrame": 938,
    "endFrame": 964,
    "words": [
      {
        "word": "simple.",
        "startFrame": 938,
        "endFrame": 960
      }
    ]
  },
  {
    "startFrame": 963,
    "endFrame": 1027,
    "words": [
      {
        "word": "Grab",
        "startFrame": 963,
        "endFrame": 978
      },
      {
        "word": "one",
        "startFrame": 983,
        "endFrame": 991
      },
      {
        "word": "water,",
        "startFrame": 993,
        "endFrame": 1014
      }
    ]
  },
  {
    "startFrame": 1027,
    "endFrame": 1095,
    "words": [
      {
        "word": "leave",
        "startFrame": 1027,
        "endFrame": 1040
      },
      {
        "word": "immediately.",
        "startFrame": 1041,
        "endFrame": 1091
      }
    ]
  },
  {
    "startFrame": 1114,
    "endFrame": 1152,
    "words": [
      {
        "word": "Then",
        "startFrame": 1114,
        "endFrame": 1125
      },
      {
        "word": "you",
        "startFrame": 1128,
        "endFrame": 1132
      },
      {
        "word": "step",
        "startFrame": 1135,
        "endFrame": 1147
      }
    ]
  },
  {
    "startFrame": 1152,
    "endFrame": 1237,
    "words": [
      {
        "word": "into",
        "startFrame": 1152,
        "endFrame": 1161
      },
      {
        "word": "Aisle",
        "startFrame": 1166,
        "endFrame": 1184
      },
      {
        "word": "Two...",
        "startFrame": 1186,
        "endFrame": 1218
      }
    ]
  },
  {
    "startFrame": 1237,
    "endFrame": 1284,
    "words": [
      {
        "word": "and",
        "startFrame": 1237,
        "endFrame": 1246
      },
      {
        "word": "the",
        "startFrame": 1248,
        "endFrame": 1253
      },
      {
        "word": "munchies",
        "startFrame": 1256,
        "endFrame": 1280
      }
    ]
  },
  {
    "startFrame": 1283,
    "endFrame": 1316,
    "words": [
      {
        "word": "hit",
        "startFrame": 1283,
        "endFrame": 1294
      },
      {
        "word": "like",
        "startFrame": 1298,
        "endFrame": 1307
      },
      {
        "word": "a",
        "startFrame": 1309,
        "endFrame": 1312
      }
    ]
  },
  {
    "startFrame": 1315,
    "endFrame": 1374,
    "words": [
      {
        "word": "freight",
        "startFrame": 1315,
        "endFrame": 1330
      },
      {
        "word": "train.",
        "startFrame": 1332,
        "endFrame": 1370
      }
    ]
  },
  {
    "startFrame": 1393,
    "endFrame": 1445,
    "words": [
      {
        "word": "Wait...",
        "startFrame": 1393,
        "endFrame": 1418
      }
    ]
  },
  {
    "startFrame": 1445,
    "endFrame": 1476,
    "words": [
      {
        "word": "why",
        "startFrame": 1445,
        "endFrame": 1454
      },
      {
        "word": "do",
        "startFrame": 1456,
        "endFrame": 1460
      },
      {
        "word": "these",
        "startFrame": 1463,
        "endFrame": 1472
      }
    ]
  },
  {
    "startFrame": 1476,
    "endFrame": 1527,
    "words": [
      {
        "word": "nacho",
        "startFrame": 1476,
        "endFrame": 1494
      },
      {
        "word": "chips",
        "startFrame": 1497,
        "endFrame": 1512
      },
      {
        "word": "look",
        "startFrame": 1515,
        "endFrame": 1523
      }
    ]
  },
  {
    "startFrame": 1526,
    "endFrame": 1567,
    "words": [
      {
        "word": "like",
        "startFrame": 1526,
        "endFrame": 1533
      },
      {
        "word": "they're",
        "startFrame": 1534,
        "endFrame": 1545
      },
      {
        "word": "calling",
        "startFrame": 1547,
        "endFrame": 1563
      }
    ]
  },
  {
    "startFrame": 1566,
    "endFrame": 1639,
    "words": [
      {
        "word": "my",
        "startFrame": 1566,
        "endFrame": 1570
      },
      {
        "word": "government",
        "startFrame": 1575,
        "endFrame": 1596
      },
      {
        "word": "name?",
        "startFrame": 1599,
        "endFrame": 1635
      }
    ]
  },
  {
    "startFrame": 1658,
    "endFrame": 1703,
    "words": [
      {
        "word": "Your",
        "startFrame": 1658,
        "endFrame": 1671
      },
      {
        "word": "friend",
        "startFrame": 1673,
        "endFrame": 1685
      },
      {
        "word": "isn't",
        "startFrame": 1688,
        "endFrame": 1699
      }
    ]
  },
  {
    "startFrame": 1702,
    "endFrame": 1746,
    "words": [
      {
        "word": "helping.",
        "startFrame": 1702,
        "endFrame": 1731
      }
    ]
  },
  {
    "startFrame": 1746,
    "endFrame": 1794,
    "words": [
      {
        "word": "He's",
        "startFrame": 1746,
        "endFrame": 1757
      },
      {
        "word": "already",
        "startFrame": 1759,
        "endFrame": 1774
      },
      {
        "word": "ripping",
        "startFrame": 1776,
        "endFrame": 1790
      }
    ]
  },
  {
    "startFrame": 1793,
    "endFrame": 1828,
    "words": [
      {
        "word": "the",
        "startFrame": 1793,
        "endFrame": 1797
      },
      {
        "word": "pen",
        "startFrame": 1799,
        "endFrame": 1808
      },
      {
        "word": "behind",
        "startFrame": 1811,
        "endFrame": 1824
      }
    ]
  },
  {
    "startFrame": 1827,
    "endFrame": 1882,
    "words": [
      {
        "word": "the",
        "startFrame": 1827,
        "endFrame": 1831
      },
      {
        "word": "Cheetos.",
        "startFrame": 1832,
        "endFrame": 1878
      }
    ]
  },
  {
    "startFrame": 1919,
    "endFrame": 1977,
    "words": [
      {
        "word": "Get",
        "startFrame": 1919,
        "endFrame": 1932
      },
      {
        "word": "four",
        "startFrame": 1936,
        "endFrame": 1949
      },
      {
        "word": "bags,",
        "startFrame": 1953,
        "endFrame": 1973
      }
    ]
  },
  {
    "startFrame": 1974,
    "endFrame": 1995,
    "words": [
      {
        "word": "bro.",
        "startFrame": 1974,
        "endFrame": 1991
      }
    ]
  },
  {
    "startFrame": 1993,
    "endFrame": 2039,
    "words": [
      {
        "word": "It's",
        "startFrame": 1993,
        "endFrame": 2003
      },
      {
        "word": "basically",
        "startFrame": 2005,
        "endFrame": 2030
      },
      {
        "word": "a",
        "startFrame": 2032,
        "endFrame": 2035
      }
    ]
  },
  {
    "startFrame": 2037,
    "endFrame": 2090,
    "words": [
      {
        "word": "vegetable.",
        "startFrame": 2037,
        "endFrame": 2086
      }
    ]
  },
  {
    "startFrame": 2111,
    "endFrame": 2162,
    "words": [
      {
        "word": "Two",
        "startFrame": 2111,
        "endFrame": 2124
      },
      {
        "word": "minutes",
        "startFrame": 2127,
        "endFrame": 2141
      },
      {
        "word": "later,",
        "startFrame": 2144,
        "endFrame": 2158
      }
    ]
  },
  {
    "startFrame": 2160,
    "endFrame": 2203,
    "words": [
      {
        "word": "you've",
        "startFrame": 2160,
        "endFrame": 2170
      },
      {
        "word": "got",
        "startFrame": 2172,
        "endFrame": 2181
      },
      {
        "word": "six",
        "startFrame": 2185,
        "endFrame": 2199
      }
    ]
  },
  {
    "startFrame": 2203,
    "endFrame": 2275,
    "words": [
      {
        "word": "bags",
        "startFrame": 2203,
        "endFrame": 2220
      },
      {
        "word": "of",
        "startFrame": 2222,
        "endFrame": 2225
      },
      {
        "word": "chips,",
        "startFrame": 2229,
        "endFrame": 2260
      }
    ]
  },
  {
    "startFrame": 2275,
    "endFrame": 2328,
    "words": [
      {
        "word": "three",
        "startFrame": 2275,
        "endFrame": 2289
      },
      {
        "word": "boxes",
        "startFrame": 2291,
        "endFrame": 2317
      },
      {
        "word": "of",
        "startFrame": 2320,
        "endFrame": 2323
      }
    ]
  },
  {
    "startFrame": 2328,
    "endFrame": 2390,
    "words": [
      {
        "word": "cereal,",
        "startFrame": 2328,
        "endFrame": 2364
      },
      {
        "word": "and",
        "startFrame": 2372,
        "endFrame": 2380
      },
      {
        "word": "a",
        "startFrame": 2383,
        "endFrame": 2386
      }
    ]
  },
  {
    "startFrame": 2390,
    "endFrame": 2455,
    "words": [
      {
        "word": "family-size",
        "startFrame": 2390,
        "endFrame": 2432
      },
      {
        "word": "tub",
        "startFrame": 2434,
        "endFrame": 2445
      },
      {
        "word": "of",
        "startFrame": 2447,
        "endFrame": 2451
      }
    ]
  },
  {
    "startFrame": 2455,
    "endFrame": 2505,
    "words": [
      {
        "word": "ice",
        "startFrame": 2455,
        "endFrame": 2465
      },
      {
        "word": "cream.",
        "startFrame": 2467,
        "endFrame": 2501
      }
    ]
  },
  {
    "startFrame": 2523,
    "endFrame": 2563,
    "words": [
      {
        "word": "You",
        "startFrame": 2523,
        "endFrame": 2532
      },
      {
        "word": "didn't",
        "startFrame": 2536,
        "endFrame": 2547
      },
      {
        "word": "even",
        "startFrame": 2549,
        "endFrame": 2559
      }
    ]
  },
  {
    "startFrame": 2563,
    "endFrame": 2588,
    "words": [
      {
        "word": "make",
        "startFrame": 2563,
        "endFrame": 2572
      },
      {
        "word": "it",
        "startFrame": 2575,
        "endFrame": 2579
      },
      {
        "word": "to",
        "startFrame": 2580,
        "endFrame": 2584
      }
    ]
  },
  {
    "startFrame": 2587,
    "endFrame": 2643,
    "words": [
      {
        "word": "checkout.",
        "startFrame": 2587,
        "endFrame": 2616
      }
    ]
  },
  {
    "startFrame": 2643,
    "endFrame": 2697,
    "words": [
      {
        "word": "You're",
        "startFrame": 2643,
        "endFrame": 2657
      },
      {
        "word": "already",
        "startFrame": 2658,
        "endFrame": 2678
      },
      {
        "word": "eating",
        "startFrame": 2680,
        "endFrame": 2693
      }
    ]
  },
  {
    "startFrame": 2696,
    "endFrame": 2724,
    "words": [
      {
        "word": "a",
        "startFrame": 2696,
        "endFrame": 2699
      },
      {
        "word": "bag",
        "startFrame": 2701,
        "endFrame": 2713
      },
      {
        "word": "you",
        "startFrame": 2716,
        "endFrame": 2720
      }
    ]
  },
  {
    "startFrame": 2724,
    "endFrame": 2792,
    "words": [
      {
        "word": "haven't",
        "startFrame": 2724,
        "endFrame": 2737
      },
      {
        "word": "paid",
        "startFrame": 2739,
        "endFrame": 2751
      },
      {
        "word": "for.",
        "startFrame": 2754,
        "endFrame": 2788
      }
    ]
  },
  {
    "startFrame": 2810,
    "endFrame": 2850,
    "words": [
      {
        "word": "An",
        "startFrame": 2810,
        "endFrame": 2818
      },
      {
        "word": "old",
        "startFrame": 2821,
        "endFrame": 2830
      },
      {
        "word": "lady",
        "startFrame": 2832,
        "endFrame": 2846
      }
    ]
  },
  {
    "startFrame": 2850,
    "endFrame": 2900,
    "words": [
      {
        "word": "rolls",
        "startFrame": 2850,
        "endFrame": 2863
      },
      {
        "word": "up",
        "startFrame": 2866,
        "endFrame": 2871
      },
      {
        "word": "beside",
        "startFrame": 2874,
        "endFrame": 2896
      }
    ]
  },
  {
    "startFrame": 2898,
    "endFrame": 2918,
    "words": [
      {
        "word": "you.",
        "startFrame": 2898,
        "endFrame": 2911
      }
    ]
  },
  {
    "startFrame": 2918,
    "endFrame": 2978,
    "words": [
      {
        "word": "You",
        "startFrame": 2918,
        "endFrame": 2926
      },
      {
        "word": "freeze.",
        "startFrame": 2931,
        "endFrame": 2974
      }
    ]
  },
  {
    "startFrame": 2987,
    "endFrame": 3056,
    "words": [
      {
        "word": "Act",
        "startFrame": 2987,
        "endFrame": 3002
      },
      {
        "word": "normal,",
        "startFrame": 3006,
        "endFrame": 3025
      },
      {
        "word": "bro.",
        "startFrame": 3027,
        "endFrame": 3045
      }
    ]
  },
  {
    "startFrame": 3056,
    "endFrame": 3133,
    "words": [
      {
        "word": "She",
        "startFrame": 3056,
        "endFrame": 3064
      },
      {
        "word": "definitely",
        "startFrame": 3068,
        "endFrame": 3091
      },
      {
        "word": "knows.",
        "startFrame": 3093,
        "endFrame": 3129
      }
    ]
  },
  {
    "startFrame": 3152,
    "endFrame": 3186,
    "words": [
      {
        "word": "Then",
        "startFrame": 3152,
        "endFrame": 3163
      },
      {
        "word": "you",
        "startFrame": 3166,
        "endFrame": 3170
      },
      {
        "word": "look",
        "startFrame": 3174,
        "endFrame": 3182
      }
    ]
  },
  {
    "startFrame": 3184,
    "endFrame": 3233,
    "words": [
      {
        "word": "at",
        "startFrame": 3184,
        "endFrame": 3187
      },
      {
        "word": "her",
        "startFrame": 3189,
        "endFrame": 3193
      },
      {
        "word": "eyes.",
        "startFrame": 3198,
        "endFrame": 3218
      }
    ]
  },
  {
    "startFrame": 3233,
    "endFrame": 3275,
    "words": [
      {
        "word": "Grandma",
        "startFrame": 3233,
        "endFrame": 3253
      },
      {
        "word": "is",
        "startFrame": 3256,
        "endFrame": 3260
      },
      {
        "word": "on",
        "startFrame": 3264,
        "endFrame": 3270
      }
    ]
  },
  {
    "startFrame": 3275,
    "endFrame": 3326,
    "words": [
      {
        "word": "Mars.",
        "startFrame": 3275,
        "endFrame": 3322
      }
    ]
  },
  {
    "startFrame": 3335,
    "endFrame": 3398,
    "words": [
      {
        "word": "Sweetie...",
        "startFrame": 3335,
        "endFrame": 3372
      }
    ]
  },
  {
    "startFrame": 3398,
    "endFrame": 3449,
    "words": [
      {
        "word": "do",
        "startFrame": 3398,
        "endFrame": 3405
      },
      {
        "word": "these",
        "startFrame": 3409,
        "endFrame": 3419
      },
      {
        "word": "frosted",
        "startFrame": 3421,
        "endFrame": 3445
      }
    ]
  },
  {
    "startFrame": 3447,
    "endFrame": 3485,
    "words": [
      {
        "word": "flakes",
        "startFrame": 3447,
        "endFrame": 3465
      },
      {
        "word": "come",
        "startFrame": 3467,
        "endFrame": 3476
      },
      {
        "word": "in",
        "startFrame": 3478,
        "endFrame": 3481
      }
    ]
  },
  {
    "startFrame": 3483,
    "endFrame": 3537,
    "words": [
      {
        "word": "spicy?",
        "startFrame": 3483,
        "endFrame": 3533
      }
    ]
  },
  {
    "startFrame": 3558,
    "endFrame": 3590,
    "words": [
      {
        "word": "You",
        "startFrame": 3558,
        "endFrame": 3567
      },
      {
        "word": "hit",
        "startFrame": 3572,
        "endFrame": 3579
      },
      {
        "word": "the",
        "startFrame": 3582,
        "endFrame": 3586
      }
    ]
  },
  {
    "startFrame": 3589,
    "endFrame": 3622,
    "words": [
      {
        "word": "bakery.",
        "startFrame": 3589,
        "endFrame": 3618
      }
    ]
  },
  {
    "startFrame": 3621,
    "endFrame": 3650,
    "words": [
      {
        "word": "You",
        "startFrame": 3621,
        "endFrame": 3628
      },
      {
        "word": "hit",
        "startFrame": 3633,
        "endFrame": 3639
      },
      {
        "word": "the",
        "startFrame": 3642,
        "endFrame": 3646
      }
    ]
  },
  {
    "startFrame": 3649,
    "endFrame": 3693,
    "words": [
      {
        "word": "freezer.",
        "startFrame": 3649,
        "endFrame": 3679
      }
    ]
  },
  {
    "startFrame": 3693,
    "endFrame": 3747,
    "words": [
      {
        "word": "You",
        "startFrame": 3693,
        "endFrame": 3701
      },
      {
        "word": "sneak",
        "startFrame": 3705,
        "endFrame": 3722
      },
      {
        "word": "one",
        "startFrame": 3729,
        "endFrame": 3743
      }
    ]
  },
  {
    "startFrame": 3745,
    "endFrame": 3787,
    "words": [
      {
        "word": "more",
        "startFrame": 3745,
        "endFrame": 3755
      },
      {
        "word": "blinker",
        "startFrame": 3757,
        "endFrame": 3775
      },
      {
        "word": "by",
        "startFrame": 3777,
        "endFrame": 3783
      }
    ]
  },
  {
    "startFrame": 3786,
    "endFrame": 3832,
    "words": [
      {
        "word": "the",
        "startFrame": 3786,
        "endFrame": 3790
      },
      {
        "word": "milk.",
        "startFrame": 3792,
        "endFrame": 3828
      }
    ]
  },
  {
    "startFrame": 3898,
    "endFrame": 3955,
    "words": [
      {
        "word": "You",
        "startFrame": 3898,
        "endFrame": 3908
      },
      {
        "word": "finally",
        "startFrame": 3915,
        "endFrame": 3937
      },
      {
        "word": "roll",
        "startFrame": 3940,
        "endFrame": 3951
      }
    ]
  },
  {
    "startFrame": 3954,
    "endFrame": 3997,
    "words": [
      {
        "word": "up",
        "startFrame": 3954,
        "endFrame": 3959
      },
      {
        "word": "to",
        "startFrame": 3961,
        "endFrame": 3965
      },
      {
        "word": "checkout",
        "startFrame": 3968,
        "endFrame": 3993
      }
    ]
  },
  {
    "startFrame": 3996,
    "endFrame": 4031,
    "words": [
      {
        "word": "with",
        "startFrame": 3996,
        "endFrame": 4004
      },
      {
        "word": "a",
        "startFrame": 4007,
        "endFrame": 4010
      },
      {
        "word": "cart",
        "startFrame": 4013,
        "endFrame": 4027
      }
    ]
  },
  {
    "startFrame": 4029,
    "endFrame": 4071,
    "words": [
      {
        "word": "that",
        "startFrame": 4029,
        "endFrame": 4036
      },
      {
        "word": "requires",
        "startFrame": 4039,
        "endFrame": 4062
      },
      {
        "word": "a",
        "startFrame": 4064,
        "endFrame": 4067
      }
    ]
  },
  {
    "startFrame": 4069,
    "endFrame": 4122,
    "words": [
      {
        "word": "forklift.",
        "startFrame": 4069,
        "endFrame": 4118
      }
    ]
  },
  {
    "startFrame": 4141,
    "endFrame": 4206,
    "words": [
      {
        "word": "The",
        "startFrame": 4141,
        "endFrame": 4150
      },
      {
        "word": "cashier",
        "startFrame": 4154,
        "endFrame": 4182
      },
      {
        "word": "starts",
        "startFrame": 4186,
        "endFrame": 4202
      }
    ]
  },
  {
    "startFrame": 4203,
    "endFrame": 4252,
    "words": [
      {
        "word": "scanning.",
        "startFrame": 4203,
        "endFrame": 4233
      }
    ]
  },
  {
    "startFrame": 4252,
    "endFrame": 4288,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4252,
        "endFrame": 4273
      }
    ]
  },
  {
    "startFrame": 4288,
    "endFrame": 4320,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4288,
        "endFrame": 4310
      }
    ]
  },
  {
    "startFrame": 4320,
    "endFrame": 4365,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4320,
        "endFrame": 4361
      }
    ]
  },
  {
    "startFrame": 4384,
    "endFrame": 4459,
    "words": [
      {
        "word": "You're",
        "startFrame": 4384,
        "endFrame": 4401
      },
      {
        "word": "so",
        "startFrame": 4406,
        "endFrame": 4421
      },
      {
        "word": "geeked,",
        "startFrame": 4428,
        "endFrame": 4452
      }
    ]
  },
  {
    "startFrame": 4459,
    "endFrame": 4525,
    "words": [
      {
        "word": "you",
        "startFrame": 4459,
        "endFrame": 4466
      },
      {
        "word": "accidentally",
        "startFrame": 4473,
        "endFrame": 4510
      },
      {
        "word": "put",
        "startFrame": 4512,
        "endFrame": 4521
      }
    ]
  },
  {
    "startFrame": 4523,
    "endFrame": 4554,
    "words": [
      {
        "word": "your",
        "startFrame": 4523,
        "endFrame": 4529
      },
      {
        "word": "vape",
        "startFrame": 4532,
        "endFrame": 4544
      },
      {
        "word": "on",
        "startFrame": 4546,
        "endFrame": 4550
      }
    ]
  },
  {
    "startFrame": 4552,
    "endFrame": 4619,
    "words": [
      {
        "word": "the",
        "startFrame": 4552,
        "endFrame": 4556
      },
      {
        "word": "conveyor",
        "startFrame": 4557,
        "endFrame": 4578
      },
      {
        "word": "belt.",
        "startFrame": 4582,
        "endFrame": 4615
      }
    ]
  },
  {
    "startFrame": 4640,
    "endFrame": 4706,
    "words": [
      {
        "word": "Everything",
        "startFrame": 4640,
        "endFrame": 4669
      },
      {
        "word": "stops.",
        "startFrame": 4675,
        "endFrame": 4702
      }
    ]
  },
  {
    "startFrame": 4703,
    "endFrame": 4742,
    "words": [
      {
        "word": "Even",
        "startFrame": 4703,
        "endFrame": 4713
      },
      {
        "word": "the",
        "startFrame": 4715,
        "endFrame": 4719
      },
      {
        "word": "store",
        "startFrame": 4721,
        "endFrame": 4738
      }
    ]
  },
  {
    "startFrame": 4740,
    "endFrame": 4811,
    "words": [
      {
        "word": "music",
        "startFrame": 4740,
        "endFrame": 4756
      },
      {
        "word": "cuts",
        "startFrame": 4758,
        "endFrame": 4772
      },
      {
        "word": "out.",
        "startFrame": 4775,
        "endFrame": 4807
      }
    ]
  },
  {
    "startFrame": 4838,
    "endFrame": 4868,
    "words": [
      {
        "word": "Sir...",
        "startFrame": 4838,
        "endFrame": 4864
      }
    ]
  },
  {
    "startFrame": 4867,
    "endFrame": 4921,
    "words": [
      {
        "word": "your",
        "startFrame": 4867,
        "endFrame": 4876
      },
      {
        "word": "mango",
        "startFrame": 4878,
        "endFrame": 4894
      },
      {
        "word": "blinker",
        "startFrame": 4896,
        "endFrame": 4917
      }
    ]
  },
  {
    "startFrame": 4920,
    "endFrame": 4979,
    "words": [
      {
        "word": "isn't",
        "startFrame": 4920,
        "endFrame": 4933
      },
      {
        "word": "ringing",
        "startFrame": 4935,
        "endFrame": 4950
      },
      {
        "word": "up.",
        "startFrame": 4954,
        "endFrame": 4975
      }
    ]
  },
  {
    "startFrame": 4996,
    "endFrame": 5029,
    "words": [
      {
        "word": "Uh...",
        "startFrame": 4996,
        "endFrame": 5016
      }
    ]
  },
  {
    "startFrame": 5029,
    "endFrame": 5119,
    "words": [
      {
        "word": "that's",
        "startFrame": 5029,
        "endFrame": 5045
      },
      {
        "word": "my",
        "startFrame": 5048,
        "endFrame": 5055
      },
      {
        "word": "inhaler.",
        "startFrame": 5059,
        "endFrame": 5091
      }
    ]
  },
  {
    "startFrame": 5133,
    "endFrame": 5207,
    "words": [
      {
        "word": "For",
        "startFrame": 5133,
        "endFrame": 5144
      },
      {
        "word": "my...",
        "startFrame": 5148,
        "endFrame": 5179
      }
    ]
  },
  {
    "startFrame": 5220,
    "endFrame": 5290,
    "words": [
      {
        "word": "snack",
        "startFrame": 5220,
        "endFrame": 5242
      },
      {
        "word": "asthma.",
        "startFrame": 5246,
        "endFrame": 5286
      }
    ]
  },
  {
    "startFrame": 5310,
    "endFrame": 5363,
    "words": [
      {
        "word": "Uh",
        "startFrame": 5310,
        "endFrame": 5323
      },
      {
        "word": "oh.",
        "startFrame": 5326,
        "endFrame": 5348
      }
    ]
  },
  {
    "startFrame": 5363,
    "endFrame": 5411,
    "words": [
      {
        "word": "The",
        "startFrame": 5363,
        "endFrame": 5371
      },
      {
        "word": "store",
        "startFrame": 5373,
        "endFrame": 5387
      },
      {
        "word": "manager",
        "startFrame": 5389,
        "endFrame": 5407
      }
    ]
  },
  {
    "startFrame": 5410,
    "endFrame": 5478,
    "words": [
      {
        "word": "walks",
        "startFrame": 5410,
        "endFrame": 5424
      },
      {
        "word": "straight",
        "startFrame": 5425,
        "endFrame": 5442
      },
      {
        "word": "over.",
        "startFrame": 5444,
        "endFrame": 5474
      }
    ]
  },
  {
    "startFrame": 5497,
    "endFrame": 5528,
    "words": [
      {
        "word": "He",
        "startFrame": 5497,
        "endFrame": 5505
      },
      {
        "word": "looks",
        "startFrame": 5507,
        "endFrame": 5519
      },
      {
        "word": "at",
        "startFrame": 5521,
        "endFrame": 5524
      }
    ]
  },
  {
    "startFrame": 5526,
    "endFrame": 5578,
    "words": [
      {
        "word": "the",
        "startFrame": 5526,
        "endFrame": 5530
      },
      {
        "word": "vape.",
        "startFrame": 5534,
        "endFrame": 5558
      }
    ]
  },
  {
    "startFrame": 5578,
    "endFrame": 5607,
    "words": [
      {
        "word": "He",
        "startFrame": 5578,
        "endFrame": 5583
      },
      {
        "word": "looks",
        "startFrame": 5586,
        "endFrame": 5597
      },
      {
        "word": "at",
        "startFrame": 5599,
        "endFrame": 5603
      }
    ]
  },
  {
    "startFrame": 5605,
    "endFrame": 5719,
    "words": [
      {
        "word": "your",
        "startFrame": 5605,
        "endFrame": 5615
      },
      {
        "word": "forty-two",
        "startFrame": 5625,
        "endFrame": 5653
      },
      {
        "word": "snacks.",
        "startFrame": 5657,
        "endFrame": 5696
      }
    ]
  },
  {
    "startFrame": 5719,
    "endFrame": 5762,
    "words": [
      {
        "word": "Then",
        "startFrame": 5719,
        "endFrame": 5728
      },
      {
        "word": "he",
        "startFrame": 5730,
        "endFrame": 5734
      },
      {
        "word": "locks",
        "startFrame": 5739,
        "endFrame": 5758
      }
    ]
  },
  {
    "startFrame": 5762,
    "endFrame": 5827,
    "words": [
      {
        "word": "eyes",
        "startFrame": 5762,
        "endFrame": 5774
      },
      {
        "word": "with",
        "startFrame": 5776,
        "endFrame": 5785
      },
      {
        "word": "you.",
        "startFrame": 5789,
        "endFrame": 5823
      }
    ]
  },
  {
    "startFrame": 5849,
    "endFrame": 5889,
    "words": [
      {
        "word": "He",
        "startFrame": 5849,
        "endFrame": 5857
      },
      {
        "word": "doesn't",
        "startFrame": 5860,
        "endFrame": 5875
      },
      {
        "word": "say",
        "startFrame": 5878,
        "endFrame": 5885
      }
    ]
  },
  {
    "startFrame": 5888,
    "endFrame": 5939,
    "words": [
      {
        "word": "a",
        "startFrame": 5888,
        "endFrame": 5891
      },
      {
        "word": "word.",
        "startFrame": 5892,
        "endFrame": 5912
      }
    ]
  },
  {
    "startFrame": 5939,
    "endFrame": 5977,
    "words": [
      {
        "word": "He",
        "startFrame": 5939,
        "endFrame": 5946
      },
      {
        "word": "pulls",
        "startFrame": 5949,
        "endFrame": 5965
      },
      {
        "word": "out",
        "startFrame": 5967,
        "endFrame": 5973
      }
    ]
  },
  {
    "startFrame": 5975,
    "endFrame": 6037,
    "words": [
      {
        "word": "his",
        "startFrame": 5975,
        "endFrame": 5980
      },
      {
        "word": "own",
        "startFrame": 5983,
        "endFrame": 5991
      },
      {
        "word": "vape...",
        "startFrame": 5995,
        "endFrame": 6018
      }
    ]
  },
  {
    "startFrame": 6037,
    "endFrame": 6080,
    "words": [
      {
        "word": "and",
        "startFrame": 6037,
        "endFrame": 6046
      },
      {
        "word": "rips",
        "startFrame": 6050,
        "endFrame": 6065
      },
      {
        "word": "an",
        "startFrame": 6068,
        "endFrame": 6073
      }
    ]
  },
  {
    "startFrame": 6080,
    "endFrame": 6162,
    "words": [
      {
        "word": "absolute",
        "startFrame": 6080,
        "endFrame": 6113
      },
      {
        "word": "blinker.",
        "startFrame": 6115,
        "endFrame": 6158
      }
    ]
  },
  {
    "startFrame": 6240,
    "endFrame": 6309,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 6240,
        "endFrame": 6286
      }
    ]
  },
  {
    "startFrame": 6309,
    "endFrame": 6354,
    "words": [
      {
        "word": "you",
        "startFrame": 6309,
        "endFrame": 6315
      },
      {
        "word": "forgot",
        "startFrame": 6321,
        "endFrame": 6342
      },
      {
        "word": "the",
        "startFrame": 6344,
        "endFrame": 6349
      }
    ]
  },
  {
    "startFrame": 6354,
    "endFrame": 6426,
    "words": [
      {
        "word": "Oreos.",
        "startFrame": 6354,
        "endFrame": 6403
      }
    ]
  },
  {
    "startFrame": 6426,
    "endFrame": 6510,
    "words": [
      {
        "word": "Grab",
        "startFrame": 6426,
        "endFrame": 6447
      },
      {
        "word": "two",
        "startFrame": 6451,
        "endFrame": 6462
      },
      {
        "word": "packs",
        "startFrame": 6467,
        "endFrame": 6496
      }
    ]
  },
  {
    "startFrame": 6510,
    "endFrame": 6556,
    "words": [
      {
        "word": "and",
        "startFrame": 6510,
        "endFrame": 6525
      },
      {
        "word": "I'll",
        "startFrame": 6529,
        "endFrame": 6539
      },
      {
        "word": "give",
        "startFrame": 6542,
        "endFrame": 6552
      }
    ]
  },
  {
    "startFrame": 6554,
    "endFrame": 6620,
    "words": [
      {
        "word": "you",
        "startFrame": 6554,
        "endFrame": 6560
      },
      {
        "word": "my",
        "startFrame": 6565,
        "endFrame": 6574
      },
      {
        "word": "employee",
        "startFrame": 6579,
        "endFrame": 6615
      }
    ]
  },
  {
    "startFrame": 6620,
    "endFrame": 6684,
    "words": [
      {
        "word": "discount.",
        "startFrame": 6620,
        "endFrame": 6680
      }
    ]
  },
  {
    "startFrame": 6704,
    "endFrame": 6741,
    "words": [
      {
        "word": "You",
        "startFrame": 6704,
        "endFrame": 6713
      },
      {
        "word": "walked",
        "startFrame": 6717,
        "endFrame": 6730
      },
      {
        "word": "in",
        "startFrame": 6733,
        "endFrame": 6737
      }
    ]
  },
  {
    "startFrame": 6740,
    "endFrame": 6792,
    "words": [
      {
        "word": "for",
        "startFrame": 6740,
        "endFrame": 6747
      },
      {
        "word": "one",
        "startFrame": 6752,
        "endFrame": 6762
      },
      {
        "word": "water.",
        "startFrame": 6765,
        "endFrame": 6788
      }
    ]
  },
  {
    "startFrame": 6792,
    "endFrame": 6836,
    "words": [
      {
        "word": "You're",
        "startFrame": 6792,
        "endFrame": 6804
      },
      {
        "word": "walking",
        "startFrame": 6806,
        "endFrame": 6824
      },
      {
        "word": "out",
        "startFrame": 6826,
        "endFrame": 6832
      }
    ]
  },
  {
    "startFrame": 6834,
    "endFrame": 6865,
    "words": [
      {
        "word": "with",
        "startFrame": 6834,
        "endFrame": 6841
      },
      {
        "word": "half",
        "startFrame": 6843,
        "endFrame": 6854
      },
      {
        "word": "the",
        "startFrame": 6857,
        "endFrame": 6861
      }
    ]
  },
  {
    "startFrame": 6863,
    "endFrame": 6910,
    "words": [
      {
        "word": "store...",
        "startFrame": 6863,
        "endFrame": 6891
      }
    ]
  },
  {
    "startFrame": 6910,
    "endFrame": 6940,
    "words": [
      {
        "word": "and",
        "startFrame": 6910,
        "endFrame": 6919
      },
      {
        "word": "a",
        "startFrame": 6923,
        "endFrame": 6926
      },
      {
        "word": "new",
        "startFrame": 6928,
        "endFrame": 6936
      }
    ]
  },
  {
    "startFrame": 6939,
    "endFrame": 6984,
    "words": [
      {
        "word": "plug.",
        "startFrame": 6939,
        "endFrame": 6980
      }
    ]
  },
  {
    "startFrame": 6994,
    "endFrame": 7054,
    "words": [
      {
        "word": "Honestly?",
        "startFrame": 6994,
        "endFrame": 7037
      }
    ]
  },
  {
    "startFrame": 7054,
    "endFrame": 7111,
    "words": [
      {
        "word": "Best",
        "startFrame": 7054,
        "endFrame": 7070
      },
      {
        "word": "grocery",
        "startFrame": 7073,
        "endFrame": 7096
      },
      {
        "word": "run",
        "startFrame": 7099,
        "endFrame": 7107
      }
    ]
  },
  {
    "startFrame": 7109,
    "endFrame": 7171,
    "words": [
      {
        "word": "of",
        "startFrame": 7109,
        "endFrame": 7112
      },
      {
        "word": "my",
        "startFrame": 7116,
        "endFrame": 7122
      },
      {
        "word": "life.",
        "startFrame": 7127,
        "endFrame": 7167
      }
    ]
  }
];
