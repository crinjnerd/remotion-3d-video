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

// Full 22-beat SupermarketMunchies script @ 60fps (7097 frames = 118.28s)
// Voices: Narrator=Eric, Hero=Liam, Friend=Will, Grandma=Matilda, Cashier=Laura, Manager=Bill
export const SUPERMARKET_TIMINGS = {
  totalFrames: 7097,
  bgmStopFrame: 4462,
  bgmResumeFrame: 6062,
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
    "end": 1064
  },
  "4": {
    "start": 1064,
    "end": 1215
  },
  "5": {
    "start": 1215,
    "end": 1480
  },
  "6": {
    "start": 1480,
    "end": 1933
  },
  "7": {
    "start": 1933,
    "end": 2345
  },
  "8": {
    "start": 2345,
    "end": 2632
  },
  "9": {
    "start": 2632,
    "end": 2974
  },
  "10": {
    "start": 2974,
    "end": 3380
  },
  "11": {
    "start": 3380,
    "end": 3720
  },
  "12": {
    "start": 3720,
    "end": 3963
  },
  "13": {
    "start": 3963,
    "end": 4206
  },
  "14": {
    "start": 4206,
    "end": 4462
  },
  "15": {
    "start": 4462,
    "end": 4660
  },
  "16": {
    "start": 4660,
    "end": 4818
  },
  "17": {
    "start": 4818,
    "end": 5132
  },
  "18": {
    "start": 5132,
    "end": 5319
  },
  "19": {
    "start": 5319,
    "end": 5671
  },
  "20": {
    "start": 5671,
    "end": 6062
  },
  "21": {
    "start": 6062,
    "end": 6526
  },
  "22": {
    "start": 6526,
    "end": 7097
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
    "start": 1498,
    "duration": 155,
    "character": "friend"
  },
  "b11Hero": {
    "start": 3475,
    "duration": 155,
    "character": "hero"
  },
  "b20Manager": {
    "start": 5749,
    "duration": 170,
    "character": "manager"
  },
  "b22Hero": {
    "start": 6840,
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
    "durationFrames": 176,
    "volume": 1.0,
    "beat": 3,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-04.mp3",
    "startFrame": 1064,
    "durationFrames": 131,
    "volume": 1.0,
    "beat": 4,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-05.mp3",
    "startFrame": 1215,
    "durationFrames": 245,
    "volume": 1.0,
    "beat": 5,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-06a.mp3",
    "startFrame": 1480,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 6,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-06b.mp3",
    "startFrame": 1741,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 6,
    "role": "friend"
  },
  {
    "fileName": "sm-beat-07.mp3",
    "startFrame": 1933,
    "durationFrames": 392,
    "volume": 1.0,
    "beat": 7,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-08.mp3",
    "startFrame": 2345,
    "durationFrames": 267,
    "volume": 1.0,
    "beat": 8,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-09a.mp3",
    "startFrame": 2632,
    "durationFrames": 167,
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
    "durationFrames": 173,
    "volume": 1.0,
    "beat": 10,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-10b.mp3",
    "startFrame": 3157,
    "durationFrames": 201,
    "volume": 1.0,
    "beat": 10,
    "role": "grandma"
  },
  {
    "fileName": "sm-beat-11.mp3",
    "startFrame": 3380,
    "durationFrames": 273,
    "volume": 1.0,
    "beat": 11,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-12.mp3",
    "startFrame": 3720,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 12,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-13.mp3",
    "startFrame": 3963,
    "durationFrames": 223,
    "volume": 1.0,
    "beat": 13,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-14.mp3",
    "startFrame": 4206,
    "durationFrames": 234,
    "volume": 1.0,
    "beat": 14,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-15.mp3",
    "startFrame": 4462,
    "durationFrames": 170,
    "volume": 1.0,
    "beat": 15,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-16.mp3",
    "startFrame": 4660,
    "durationFrames": 140,
    "volume": 1.0,
    "beat": 16,
    "role": "cashier"
  },
  {
    "fileName": "sm-beat-17.mp3",
    "startFrame": 4818,
    "durationFrames": 292,
    "volume": 1.0,
    "beat": 17,
    "role": "hero"
  },
  {
    "fileName": "sm-beat-18.mp3",
    "startFrame": 5132,
    "durationFrames": 167,
    "volume": 1.0,
    "beat": 18,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-19.mp3",
    "startFrame": 5319,
    "durationFrames": 328,
    "volume": 1.0,
    "beat": 19,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-20.mp3",
    "startFrame": 5671,
    "durationFrames": 312,
    "volume": 1.0,
    "beat": 20,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-21.mp3",
    "startFrame": 6062,
    "durationFrames": 442,
    "volume": 1.0,
    "beat": 21,
    "role": "manager"
  },
  {
    "fileName": "sm-beat-22a.mp3",
    "startFrame": 6526,
    "durationFrames": 278,
    "volume": 1.0,
    "beat": 22,
    "role": "narrator"
  },
  {
    "fileName": "sm-beat-22b.mp3",
    "startFrame": 6816,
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
    "endFrame": 903,
    "words": [
      {
        "word": "Isn't",
        "startFrame": 868,
        "endFrame": 883
      },
      {
        "word": "that",
        "startFrame": 885,
        "endFrame": 891
      },
      {
        "word": "why",
        "startFrame": 893,
        "endFrame": 899
      }
    ]
  },
  {
    "startFrame": 903,
    "endFrame": 964,
    "words": [
      {
        "word": "we",
        "startFrame": 903,
        "endFrame": 908
      },
      {
        "word": "came",
        "startFrame": 911,
        "endFrame": 923
      },
      {
        "word": "here?",
        "startFrame": 925,
        "endFrame": 941
      }
    ]
  },
  {
    "startFrame": 964,
    "endFrame": 1010,
    "words": [
      {
        "word": "It's",
        "startFrame": 964,
        "endFrame": 976
      },
      {
        "word": "down",
        "startFrame": 978,
        "endFrame": 989
      },
      {
        "word": "Aisle",
        "startFrame": 992,
        "endFrame": 1006
      }
    ]
  },
  {
    "startFrame": 1007,
    "endFrame": 1045,
    "words": [
      {
        "word": "Two...",
        "startFrame": 1007,
        "endFrame": 1041
      }
    ]
  },
  {
    "startFrame": 1064,
    "endFrame": 1113,
    "words": [
      {
        "word": "And",
        "startFrame": 1064,
        "endFrame": 1074
      },
      {
        "word": "the",
        "startFrame": 1077,
        "endFrame": 1081
      },
      {
        "word": "munchies",
        "startFrame": 1085,
        "endFrame": 1109
      }
    ]
  },
  {
    "startFrame": 1111,
    "endFrame": 1141,
    "words": [
      {
        "word": "hit",
        "startFrame": 1111,
        "endFrame": 1121
      },
      {
        "word": "like",
        "startFrame": 1124,
        "endFrame": 1133
      },
      {
        "word": "a",
        "startFrame": 1134,
        "endFrame": 1137
      }
    ]
  },
  {
    "startFrame": 1140,
    "endFrame": 1196,
    "words": [
      {
        "word": "freight",
        "startFrame": 1140,
        "endFrame": 1155
      },
      {
        "word": "train.",
        "startFrame": 1156,
        "endFrame": 1192
      }
    ]
  },
  {
    "startFrame": 1215,
    "endFrame": 1267,
    "words": [
      {
        "word": "Wait...",
        "startFrame": 1215,
        "endFrame": 1240
      }
    ]
  },
  {
    "startFrame": 1267,
    "endFrame": 1298,
    "words": [
      {
        "word": "why",
        "startFrame": 1267,
        "endFrame": 1276
      },
      {
        "word": "do",
        "startFrame": 1278,
        "endFrame": 1282
      },
      {
        "word": "these",
        "startFrame": 1285,
        "endFrame": 1294
      }
    ]
  },
  {
    "startFrame": 1298,
    "endFrame": 1349,
    "words": [
      {
        "word": "nacho",
        "startFrame": 1298,
        "endFrame": 1316
      },
      {
        "word": "chips",
        "startFrame": 1319,
        "endFrame": 1334
      },
      {
        "word": "look",
        "startFrame": 1337,
        "endFrame": 1345
      }
    ]
  },
  {
    "startFrame": 1348,
    "endFrame": 1389,
    "words": [
      {
        "word": "like",
        "startFrame": 1348,
        "endFrame": 1355
      },
      {
        "word": "they're",
        "startFrame": 1356,
        "endFrame": 1367
      },
      {
        "word": "calling",
        "startFrame": 1369,
        "endFrame": 1385
      }
    ]
  },
  {
    "startFrame": 1388,
    "endFrame": 1461,
    "words": [
      {
        "word": "my",
        "startFrame": 1388,
        "endFrame": 1392
      },
      {
        "word": "government",
        "startFrame": 1397,
        "endFrame": 1418
      },
      {
        "word": "name?",
        "startFrame": 1421,
        "endFrame": 1457
      }
    ]
  },
  {
    "startFrame": 1480,
    "endFrame": 1525,
    "words": [
      {
        "word": "Your",
        "startFrame": 1480,
        "endFrame": 1493
      },
      {
        "word": "friend",
        "startFrame": 1495,
        "endFrame": 1507
      },
      {
        "word": "isn't",
        "startFrame": 1510,
        "endFrame": 1521
      }
    ]
  },
  {
    "startFrame": 1524,
    "endFrame": 1568,
    "words": [
      {
        "word": "helping.",
        "startFrame": 1524,
        "endFrame": 1553
      }
    ]
  },
  {
    "startFrame": 1568,
    "endFrame": 1616,
    "words": [
      {
        "word": "He's",
        "startFrame": 1568,
        "endFrame": 1579
      },
      {
        "word": "already",
        "startFrame": 1581,
        "endFrame": 1596
      },
      {
        "word": "ripping",
        "startFrame": 1598,
        "endFrame": 1612
      }
    ]
  },
  {
    "startFrame": 1615,
    "endFrame": 1650,
    "words": [
      {
        "word": "the",
        "startFrame": 1615,
        "endFrame": 1619
      },
      {
        "word": "pen",
        "startFrame": 1621,
        "endFrame": 1630
      },
      {
        "word": "behind",
        "startFrame": 1633,
        "endFrame": 1646
      }
    ]
  },
  {
    "startFrame": 1649,
    "endFrame": 1704,
    "words": [
      {
        "word": "the",
        "startFrame": 1649,
        "endFrame": 1653
      },
      {
        "word": "Cheetos.",
        "startFrame": 1654,
        "endFrame": 1700
      }
    ]
  },
  {
    "startFrame": 1741,
    "endFrame": 1799,
    "words": [
      {
        "word": "Get",
        "startFrame": 1741,
        "endFrame": 1754
      },
      {
        "word": "four",
        "startFrame": 1758,
        "endFrame": 1771
      },
      {
        "word": "bags,",
        "startFrame": 1775,
        "endFrame": 1795
      }
    ]
  },
  {
    "startFrame": 1796,
    "endFrame": 1817,
    "words": [
      {
        "word": "bro.",
        "startFrame": 1796,
        "endFrame": 1813
      }
    ]
  },
  {
    "startFrame": 1815,
    "endFrame": 1861,
    "words": [
      {
        "word": "It's",
        "startFrame": 1815,
        "endFrame": 1825
      },
      {
        "word": "basically",
        "startFrame": 1827,
        "endFrame": 1852
      },
      {
        "word": "a",
        "startFrame": 1854,
        "endFrame": 1857
      }
    ]
  },
  {
    "startFrame": 1859,
    "endFrame": 1912,
    "words": [
      {
        "word": "vegetable.",
        "startFrame": 1859,
        "endFrame": 1908
      }
    ]
  },
  {
    "startFrame": 1933,
    "endFrame": 1984,
    "words": [
      {
        "word": "Two",
        "startFrame": 1933,
        "endFrame": 1946
      },
      {
        "word": "minutes",
        "startFrame": 1949,
        "endFrame": 1963
      },
      {
        "word": "later,",
        "startFrame": 1966,
        "endFrame": 1980
      }
    ]
  },
  {
    "startFrame": 1982,
    "endFrame": 2025,
    "words": [
      {
        "word": "you've",
        "startFrame": 1982,
        "endFrame": 1992
      },
      {
        "word": "got",
        "startFrame": 1994,
        "endFrame": 2003
      },
      {
        "word": "six",
        "startFrame": 2007,
        "endFrame": 2021
      }
    ]
  },
  {
    "startFrame": 2025,
    "endFrame": 2097,
    "words": [
      {
        "word": "bags",
        "startFrame": 2025,
        "endFrame": 2042
      },
      {
        "word": "of",
        "startFrame": 2044,
        "endFrame": 2047
      },
      {
        "word": "chips,",
        "startFrame": 2051,
        "endFrame": 2082
      }
    ]
  },
  {
    "startFrame": 2097,
    "endFrame": 2150,
    "words": [
      {
        "word": "three",
        "startFrame": 2097,
        "endFrame": 2111
      },
      {
        "word": "boxes",
        "startFrame": 2113,
        "endFrame": 2139
      },
      {
        "word": "of",
        "startFrame": 2142,
        "endFrame": 2145
      }
    ]
  },
  {
    "startFrame": 2150,
    "endFrame": 2212,
    "words": [
      {
        "word": "cereal,",
        "startFrame": 2150,
        "endFrame": 2186
      },
      {
        "word": "and",
        "startFrame": 2194,
        "endFrame": 2202
      },
      {
        "word": "a",
        "startFrame": 2205,
        "endFrame": 2208
      }
    ]
  },
  {
    "startFrame": 2212,
    "endFrame": 2277,
    "words": [
      {
        "word": "family-size",
        "startFrame": 2212,
        "endFrame": 2254
      },
      {
        "word": "tub",
        "startFrame": 2256,
        "endFrame": 2267
      },
      {
        "word": "of",
        "startFrame": 2269,
        "endFrame": 2273
      }
    ]
  },
  {
    "startFrame": 2277,
    "endFrame": 2327,
    "words": [
      {
        "word": "ice",
        "startFrame": 2277,
        "endFrame": 2287
      },
      {
        "word": "cream.",
        "startFrame": 2289,
        "endFrame": 2323
      }
    ]
  },
  {
    "startFrame": 2345,
    "endFrame": 2385,
    "words": [
      {
        "word": "You",
        "startFrame": 2345,
        "endFrame": 2354
      },
      {
        "word": "didn't",
        "startFrame": 2358,
        "endFrame": 2369
      },
      {
        "word": "even",
        "startFrame": 2371,
        "endFrame": 2381
      }
    ]
  },
  {
    "startFrame": 2385,
    "endFrame": 2410,
    "words": [
      {
        "word": "make",
        "startFrame": 2385,
        "endFrame": 2394
      },
      {
        "word": "it",
        "startFrame": 2397,
        "endFrame": 2401
      },
      {
        "word": "to",
        "startFrame": 2402,
        "endFrame": 2406
      }
    ]
  },
  {
    "startFrame": 2409,
    "endFrame": 2465,
    "words": [
      {
        "word": "checkout.",
        "startFrame": 2409,
        "endFrame": 2438
      }
    ]
  },
  {
    "startFrame": 2465,
    "endFrame": 2519,
    "words": [
      {
        "word": "You're",
        "startFrame": 2465,
        "endFrame": 2479
      },
      {
        "word": "already",
        "startFrame": 2480,
        "endFrame": 2500
      },
      {
        "word": "eating",
        "startFrame": 2502,
        "endFrame": 2515
      }
    ]
  },
  {
    "startFrame": 2518,
    "endFrame": 2546,
    "words": [
      {
        "word": "a",
        "startFrame": 2518,
        "endFrame": 2521
      },
      {
        "word": "bag",
        "startFrame": 2523,
        "endFrame": 2535
      },
      {
        "word": "you",
        "startFrame": 2538,
        "endFrame": 2542
      }
    ]
  },
  {
    "startFrame": 2546,
    "endFrame": 2614,
    "words": [
      {
        "word": "haven't",
        "startFrame": 2546,
        "endFrame": 2559
      },
      {
        "word": "paid",
        "startFrame": 2561,
        "endFrame": 2573
      },
      {
        "word": "for.",
        "startFrame": 2576,
        "endFrame": 2610
      }
    ]
  },
  {
    "startFrame": 2632,
    "endFrame": 2672,
    "words": [
      {
        "word": "An",
        "startFrame": 2632,
        "endFrame": 2640
      },
      {
        "word": "old",
        "startFrame": 2643,
        "endFrame": 2652
      },
      {
        "word": "lady",
        "startFrame": 2654,
        "endFrame": 2668
      }
    ]
  },
  {
    "startFrame": 2672,
    "endFrame": 2722,
    "words": [
      {
        "word": "rolls",
        "startFrame": 2672,
        "endFrame": 2685
      },
      {
        "word": "up",
        "startFrame": 2688,
        "endFrame": 2693
      },
      {
        "word": "beside",
        "startFrame": 2696,
        "endFrame": 2718
      }
    ]
  },
  {
    "startFrame": 2720,
    "endFrame": 2740,
    "words": [
      {
        "word": "you.",
        "startFrame": 2720,
        "endFrame": 2733
      }
    ]
  },
  {
    "startFrame": 2740,
    "endFrame": 2800,
    "words": [
      {
        "word": "You",
        "startFrame": 2740,
        "endFrame": 2748
      },
      {
        "word": "freeze.",
        "startFrame": 2753,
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
    "endFrame": 3008,
    "words": [
      {
        "word": "Then",
        "startFrame": 2974,
        "endFrame": 2985
      },
      {
        "word": "you",
        "startFrame": 2988,
        "endFrame": 2992
      },
      {
        "word": "look",
        "startFrame": 2996,
        "endFrame": 3004
      }
    ]
  },
  {
    "startFrame": 3006,
    "endFrame": 3055,
    "words": [
      {
        "word": "at",
        "startFrame": 3006,
        "endFrame": 3009
      },
      {
        "word": "her",
        "startFrame": 3011,
        "endFrame": 3015
      },
      {
        "word": "eyes.",
        "startFrame": 3020,
        "endFrame": 3040
      }
    ]
  },
  {
    "startFrame": 3055,
    "endFrame": 3097,
    "words": [
      {
        "word": "Grandma",
        "startFrame": 3055,
        "endFrame": 3075
      },
      {
        "word": "is",
        "startFrame": 3078,
        "endFrame": 3082
      },
      {
        "word": "on",
        "startFrame": 3086,
        "endFrame": 3092
      }
    ]
  },
  {
    "startFrame": 3097,
    "endFrame": 3148,
    "words": [
      {
        "word": "Mars.",
        "startFrame": 3097,
        "endFrame": 3144
      }
    ]
  },
  {
    "startFrame": 3157,
    "endFrame": 3220,
    "words": [
      {
        "word": "Sweetie...",
        "startFrame": 3157,
        "endFrame": 3194
      }
    ]
  },
  {
    "startFrame": 3220,
    "endFrame": 3271,
    "words": [
      {
        "word": "do",
        "startFrame": 3220,
        "endFrame": 3227
      },
      {
        "word": "these",
        "startFrame": 3231,
        "endFrame": 3241
      },
      {
        "word": "frosted",
        "startFrame": 3243,
        "endFrame": 3267
      }
    ]
  },
  {
    "startFrame": 3269,
    "endFrame": 3307,
    "words": [
      {
        "word": "flakes",
        "startFrame": 3269,
        "endFrame": 3287
      },
      {
        "word": "come",
        "startFrame": 3289,
        "endFrame": 3298
      },
      {
        "word": "in",
        "startFrame": 3300,
        "endFrame": 3303
      }
    ]
  },
  {
    "startFrame": 3305,
    "endFrame": 3359,
    "words": [
      {
        "word": "spicy?",
        "startFrame": 3305,
        "endFrame": 3355
      }
    ]
  },
  {
    "startFrame": 3380,
    "endFrame": 3412,
    "words": [
      {
        "word": "You",
        "startFrame": 3380,
        "endFrame": 3389
      },
      {
        "word": "hit",
        "startFrame": 3394,
        "endFrame": 3401
      },
      {
        "word": "the",
        "startFrame": 3404,
        "endFrame": 3408
      }
    ]
  },
  {
    "startFrame": 3411,
    "endFrame": 3444,
    "words": [
      {
        "word": "bakery.",
        "startFrame": 3411,
        "endFrame": 3440
      }
    ]
  },
  {
    "startFrame": 3443,
    "endFrame": 3472,
    "words": [
      {
        "word": "You",
        "startFrame": 3443,
        "endFrame": 3450
      },
      {
        "word": "hit",
        "startFrame": 3455,
        "endFrame": 3461
      },
      {
        "word": "the",
        "startFrame": 3464,
        "endFrame": 3468
      }
    ]
  },
  {
    "startFrame": 3471,
    "endFrame": 3515,
    "words": [
      {
        "word": "freezer.",
        "startFrame": 3471,
        "endFrame": 3501
      }
    ]
  },
  {
    "startFrame": 3515,
    "endFrame": 3569,
    "words": [
      {
        "word": "You",
        "startFrame": 3515,
        "endFrame": 3523
      },
      {
        "word": "sneak",
        "startFrame": 3527,
        "endFrame": 3544
      },
      {
        "word": "one",
        "startFrame": 3551,
        "endFrame": 3565
      }
    ]
  },
  {
    "startFrame": 3567,
    "endFrame": 3609,
    "words": [
      {
        "word": "more",
        "startFrame": 3567,
        "endFrame": 3577
      },
      {
        "word": "blinker",
        "startFrame": 3579,
        "endFrame": 3597
      },
      {
        "word": "by",
        "startFrame": 3599,
        "endFrame": 3605
      }
    ]
  },
  {
    "startFrame": 3608,
    "endFrame": 3654,
    "words": [
      {
        "word": "the",
        "startFrame": 3608,
        "endFrame": 3612
      },
      {
        "word": "milk.",
        "startFrame": 3614,
        "endFrame": 3650
      }
    ]
  },
  {
    "startFrame": 3720,
    "endFrame": 3777,
    "words": [
      {
        "word": "You",
        "startFrame": 3720,
        "endFrame": 3730
      },
      {
        "word": "finally",
        "startFrame": 3737,
        "endFrame": 3759
      },
      {
        "word": "roll",
        "startFrame": 3762,
        "endFrame": 3773
      }
    ]
  },
  {
    "startFrame": 3776,
    "endFrame": 3819,
    "words": [
      {
        "word": "up",
        "startFrame": 3776,
        "endFrame": 3781
      },
      {
        "word": "to",
        "startFrame": 3783,
        "endFrame": 3787
      },
      {
        "word": "checkout",
        "startFrame": 3790,
        "endFrame": 3815
      }
    ]
  },
  {
    "startFrame": 3818,
    "endFrame": 3853,
    "words": [
      {
        "word": "with",
        "startFrame": 3818,
        "endFrame": 3826
      },
      {
        "word": "a",
        "startFrame": 3829,
        "endFrame": 3832
      },
      {
        "word": "cart",
        "startFrame": 3835,
        "endFrame": 3849
      }
    ]
  },
  {
    "startFrame": 3851,
    "endFrame": 3893,
    "words": [
      {
        "word": "that",
        "startFrame": 3851,
        "endFrame": 3858
      },
      {
        "word": "requires",
        "startFrame": 3861,
        "endFrame": 3884
      },
      {
        "word": "a",
        "startFrame": 3886,
        "endFrame": 3889
      }
    ]
  },
  {
    "startFrame": 3891,
    "endFrame": 3944,
    "words": [
      {
        "word": "forklift.",
        "startFrame": 3891,
        "endFrame": 3940
      }
    ]
  },
  {
    "startFrame": 3963,
    "endFrame": 4028,
    "words": [
      {
        "word": "The",
        "startFrame": 3963,
        "endFrame": 3972
      },
      {
        "word": "cashier",
        "startFrame": 3976,
        "endFrame": 4004
      },
      {
        "word": "starts",
        "startFrame": 4008,
        "endFrame": 4024
      }
    ]
  },
  {
    "startFrame": 4025,
    "endFrame": 4074,
    "words": [
      {
        "word": "scanning.",
        "startFrame": 4025,
        "endFrame": 4055
      }
    ]
  },
  {
    "startFrame": 4074,
    "endFrame": 4110,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4074,
        "endFrame": 4095
      }
    ]
  },
  {
    "startFrame": 4110,
    "endFrame": 4142,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4110,
        "endFrame": 4132
      }
    ]
  },
  {
    "startFrame": 4142,
    "endFrame": 4187,
    "words": [
      {
        "word": "Beep.",
        "startFrame": 4142,
        "endFrame": 4183
      }
    ]
  },
  {
    "startFrame": 4206,
    "endFrame": 4281,
    "words": [
      {
        "word": "You're",
        "startFrame": 4206,
        "endFrame": 4223
      },
      {
        "word": "so",
        "startFrame": 4228,
        "endFrame": 4243
      },
      {
        "word": "geeked,",
        "startFrame": 4250,
        "endFrame": 4274
      }
    ]
  },
  {
    "startFrame": 4281,
    "endFrame": 4347,
    "words": [
      {
        "word": "you",
        "startFrame": 4281,
        "endFrame": 4288
      },
      {
        "word": "accidentally",
        "startFrame": 4295,
        "endFrame": 4332
      },
      {
        "word": "put",
        "startFrame": 4334,
        "endFrame": 4343
      }
    ]
  },
  {
    "startFrame": 4345,
    "endFrame": 4376,
    "words": [
      {
        "word": "your",
        "startFrame": 4345,
        "endFrame": 4351
      },
      {
        "word": "vape",
        "startFrame": 4354,
        "endFrame": 4366
      },
      {
        "word": "on",
        "startFrame": 4368,
        "endFrame": 4372
      }
    ]
  },
  {
    "startFrame": 4374,
    "endFrame": 4441,
    "words": [
      {
        "word": "the",
        "startFrame": 4374,
        "endFrame": 4378
      },
      {
        "word": "conveyor",
        "startFrame": 4379,
        "endFrame": 4400
      },
      {
        "word": "belt.",
        "startFrame": 4404,
        "endFrame": 4437
      }
    ]
  },
  {
    "startFrame": 4462,
    "endFrame": 4528,
    "words": [
      {
        "word": "Everything",
        "startFrame": 4462,
        "endFrame": 4491
      },
      {
        "word": "stops.",
        "startFrame": 4497,
        "endFrame": 4524
      }
    ]
  },
  {
    "startFrame": 4525,
    "endFrame": 4564,
    "words": [
      {
        "word": "Even",
        "startFrame": 4525,
        "endFrame": 4535
      },
      {
        "word": "the",
        "startFrame": 4537,
        "endFrame": 4541
      },
      {
        "word": "store",
        "startFrame": 4543,
        "endFrame": 4560
      }
    ]
  },
  {
    "startFrame": 4562,
    "endFrame": 4633,
    "words": [
      {
        "word": "music",
        "startFrame": 4562,
        "endFrame": 4578
      },
      {
        "word": "cuts",
        "startFrame": 4580,
        "endFrame": 4594
      },
      {
        "word": "out.",
        "startFrame": 4597,
        "endFrame": 4629
      }
    ]
  },
  {
    "startFrame": 4660,
    "endFrame": 4690,
    "words": [
      {
        "word": "Sir...",
        "startFrame": 4660,
        "endFrame": 4686
      }
    ]
  },
  {
    "startFrame": 4689,
    "endFrame": 4743,
    "words": [
      {
        "word": "your",
        "startFrame": 4689,
        "endFrame": 4698
      },
      {
        "word": "mango",
        "startFrame": 4700,
        "endFrame": 4716
      },
      {
        "word": "blinker",
        "startFrame": 4718,
        "endFrame": 4739
      }
    ]
  },
  {
    "startFrame": 4742,
    "endFrame": 4801,
    "words": [
      {
        "word": "isn't",
        "startFrame": 4742,
        "endFrame": 4755
      },
      {
        "word": "ringing",
        "startFrame": 4757,
        "endFrame": 4772
      },
      {
        "word": "up.",
        "startFrame": 4776,
        "endFrame": 4797
      }
    ]
  },
  {
    "startFrame": 4818,
    "endFrame": 4851,
    "words": [
      {
        "word": "Uh...",
        "startFrame": 4818,
        "endFrame": 4838
      }
    ]
  },
  {
    "startFrame": 4851,
    "endFrame": 4941,
    "words": [
      {
        "word": "that's",
        "startFrame": 4851,
        "endFrame": 4867
      },
      {
        "word": "my",
        "startFrame": 4870,
        "endFrame": 4877
      },
      {
        "word": "inhaler.",
        "startFrame": 4881,
        "endFrame": 4913
      }
    ]
  },
  {
    "startFrame": 4955,
    "endFrame": 5029,
    "words": [
      {
        "word": "For",
        "startFrame": 4955,
        "endFrame": 4966
      },
      {
        "word": "my...",
        "startFrame": 4970,
        "endFrame": 5001
      }
    ]
  },
  {
    "startFrame": 5042,
    "endFrame": 5112,
    "words": [
      {
        "word": "snack",
        "startFrame": 5042,
        "endFrame": 5064
      },
      {
        "word": "asthma.",
        "startFrame": 5068,
        "endFrame": 5108
      }
    ]
  },
  {
    "startFrame": 5132,
    "endFrame": 5185,
    "words": [
      {
        "word": "Uh",
        "startFrame": 5132,
        "endFrame": 5145
      },
      {
        "word": "oh.",
        "startFrame": 5148,
        "endFrame": 5170
      }
    ]
  },
  {
    "startFrame": 5185,
    "endFrame": 5233,
    "words": [
      {
        "word": "The",
        "startFrame": 5185,
        "endFrame": 5193
      },
      {
        "word": "store",
        "startFrame": 5195,
        "endFrame": 5209
      },
      {
        "word": "manager",
        "startFrame": 5211,
        "endFrame": 5229
      }
    ]
  },
  {
    "startFrame": 5232,
    "endFrame": 5300,
    "words": [
      {
        "word": "walks",
        "startFrame": 5232,
        "endFrame": 5246
      },
      {
        "word": "straight",
        "startFrame": 5247,
        "endFrame": 5264
      },
      {
        "word": "over.",
        "startFrame": 5266,
        "endFrame": 5296
      }
    ]
  },
  {
    "startFrame": 5319,
    "endFrame": 5350,
    "words": [
      {
        "word": "He",
        "startFrame": 5319,
        "endFrame": 5327
      },
      {
        "word": "looks",
        "startFrame": 5329,
        "endFrame": 5341
      },
      {
        "word": "at",
        "startFrame": 5343,
        "endFrame": 5346
      }
    ]
  },
  {
    "startFrame": 5348,
    "endFrame": 5400,
    "words": [
      {
        "word": "the",
        "startFrame": 5348,
        "endFrame": 5352
      },
      {
        "word": "vape.",
        "startFrame": 5356,
        "endFrame": 5380
      }
    ]
  },
  {
    "startFrame": 5400,
    "endFrame": 5429,
    "words": [
      {
        "word": "He",
        "startFrame": 5400,
        "endFrame": 5405
      },
      {
        "word": "looks",
        "startFrame": 5408,
        "endFrame": 5419
      },
      {
        "word": "at",
        "startFrame": 5421,
        "endFrame": 5425
      }
    ]
  },
  {
    "startFrame": 5427,
    "endFrame": 5541,
    "words": [
      {
        "word": "your",
        "startFrame": 5427,
        "endFrame": 5437
      },
      {
        "word": "forty-two",
        "startFrame": 5447,
        "endFrame": 5475
      },
      {
        "word": "snacks.",
        "startFrame": 5479,
        "endFrame": 5518
      }
    ]
  },
  {
    "startFrame": 5541,
    "endFrame": 5584,
    "words": [
      {
        "word": "Then",
        "startFrame": 5541,
        "endFrame": 5550
      },
      {
        "word": "he",
        "startFrame": 5552,
        "endFrame": 5556
      },
      {
        "word": "locks",
        "startFrame": 5561,
        "endFrame": 5580
      }
    ]
  },
  {
    "startFrame": 5584,
    "endFrame": 5649,
    "words": [
      {
        "word": "eyes",
        "startFrame": 5584,
        "endFrame": 5596
      },
      {
        "word": "with",
        "startFrame": 5598,
        "endFrame": 5607
      },
      {
        "word": "you.",
        "startFrame": 5611,
        "endFrame": 5645
      }
    ]
  },
  {
    "startFrame": 5671,
    "endFrame": 5711,
    "words": [
      {
        "word": "He",
        "startFrame": 5671,
        "endFrame": 5679
      },
      {
        "word": "doesn't",
        "startFrame": 5682,
        "endFrame": 5697
      },
      {
        "word": "say",
        "startFrame": 5700,
        "endFrame": 5707
      }
    ]
  },
  {
    "startFrame": 5710,
    "endFrame": 5761,
    "words": [
      {
        "word": "a",
        "startFrame": 5710,
        "endFrame": 5713
      },
      {
        "word": "word.",
        "startFrame": 5714,
        "endFrame": 5734
      }
    ]
  },
  {
    "startFrame": 5761,
    "endFrame": 5799,
    "words": [
      {
        "word": "He",
        "startFrame": 5761,
        "endFrame": 5768
      },
      {
        "word": "pulls",
        "startFrame": 5771,
        "endFrame": 5787
      },
      {
        "word": "out",
        "startFrame": 5789,
        "endFrame": 5795
      }
    ]
  },
  {
    "startFrame": 5797,
    "endFrame": 5859,
    "words": [
      {
        "word": "his",
        "startFrame": 5797,
        "endFrame": 5802
      },
      {
        "word": "own",
        "startFrame": 5805,
        "endFrame": 5813
      },
      {
        "word": "vape...",
        "startFrame": 5817,
        "endFrame": 5840
      }
    ]
  },
  {
    "startFrame": 5859,
    "endFrame": 5902,
    "words": [
      {
        "word": "and",
        "startFrame": 5859,
        "endFrame": 5868
      },
      {
        "word": "rips",
        "startFrame": 5872,
        "endFrame": 5887
      },
      {
        "word": "an",
        "startFrame": 5890,
        "endFrame": 5895
      }
    ]
  },
  {
    "startFrame": 5902,
    "endFrame": 5984,
    "words": [
      {
        "word": "absolute",
        "startFrame": 5902,
        "endFrame": 5935
      },
      {
        "word": "blinker.",
        "startFrame": 5937,
        "endFrame": 5980
      }
    ]
  },
  {
    "startFrame": 6062,
    "endFrame": 6131,
    "words": [
      {
        "word": "Bro...",
        "startFrame": 6062,
        "endFrame": 6108
      }
    ]
  },
  {
    "startFrame": 6131,
    "endFrame": 6176,
    "words": [
      {
        "word": "you",
        "startFrame": 6131,
        "endFrame": 6137
      },
      {
        "word": "forgot",
        "startFrame": 6143,
        "endFrame": 6164
      },
      {
        "word": "the",
        "startFrame": 6166,
        "endFrame": 6171
      }
    ]
  },
  {
    "startFrame": 6176,
    "endFrame": 6248,
    "words": [
      {
        "word": "Oreos.",
        "startFrame": 6176,
        "endFrame": 6225
      }
    ]
  },
  {
    "startFrame": 6248,
    "endFrame": 6332,
    "words": [
      {
        "word": "Grab",
        "startFrame": 6248,
        "endFrame": 6269
      },
      {
        "word": "two",
        "startFrame": 6273,
        "endFrame": 6284
      },
      {
        "word": "packs",
        "startFrame": 6289,
        "endFrame": 6318
      }
    ]
  },
  {
    "startFrame": 6332,
    "endFrame": 6378,
    "words": [
      {
        "word": "and",
        "startFrame": 6332,
        "endFrame": 6347
      },
      {
        "word": "I'll",
        "startFrame": 6351,
        "endFrame": 6361
      },
      {
        "word": "give",
        "startFrame": 6364,
        "endFrame": 6374
      }
    ]
  },
  {
    "startFrame": 6376,
    "endFrame": 6442,
    "words": [
      {
        "word": "you",
        "startFrame": 6376,
        "endFrame": 6382
      },
      {
        "word": "my",
        "startFrame": 6387,
        "endFrame": 6396
      },
      {
        "word": "employee",
        "startFrame": 6401,
        "endFrame": 6437
      }
    ]
  },
  {
    "startFrame": 6442,
    "endFrame": 6506,
    "words": [
      {
        "word": "discount.",
        "startFrame": 6442,
        "endFrame": 6502
      }
    ]
  },
  {
    "startFrame": 6526,
    "endFrame": 6563,
    "words": [
      {
        "word": "You",
        "startFrame": 6526,
        "endFrame": 6535
      },
      {
        "word": "walked",
        "startFrame": 6539,
        "endFrame": 6552
      },
      {
        "word": "in",
        "startFrame": 6555,
        "endFrame": 6559
      }
    ]
  },
  {
    "startFrame": 6562,
    "endFrame": 6614,
    "words": [
      {
        "word": "for",
        "startFrame": 6562,
        "endFrame": 6569
      },
      {
        "word": "one",
        "startFrame": 6574,
        "endFrame": 6584
      },
      {
        "word": "water.",
        "startFrame": 6587,
        "endFrame": 6610
      }
    ]
  },
  {
    "startFrame": 6614,
    "endFrame": 6658,
    "words": [
      {
        "word": "You're",
        "startFrame": 6614,
        "endFrame": 6626
      },
      {
        "word": "walking",
        "startFrame": 6628,
        "endFrame": 6646
      },
      {
        "word": "out",
        "startFrame": 6648,
        "endFrame": 6654
      }
    ]
  },
  {
    "startFrame": 6656,
    "endFrame": 6687,
    "words": [
      {
        "word": "with",
        "startFrame": 6656,
        "endFrame": 6663
      },
      {
        "word": "half",
        "startFrame": 6665,
        "endFrame": 6676
      },
      {
        "word": "the",
        "startFrame": 6679,
        "endFrame": 6683
      }
    ]
  },
  {
    "startFrame": 6685,
    "endFrame": 6732,
    "words": [
      {
        "word": "store...",
        "startFrame": 6685,
        "endFrame": 6713
      }
    ]
  },
  {
    "startFrame": 6732,
    "endFrame": 6762,
    "words": [
      {
        "word": "and",
        "startFrame": 6732,
        "endFrame": 6741
      },
      {
        "word": "a",
        "startFrame": 6745,
        "endFrame": 6748
      },
      {
        "word": "new",
        "startFrame": 6750,
        "endFrame": 6758
      }
    ]
  },
  {
    "startFrame": 6761,
    "endFrame": 6806,
    "words": [
      {
        "word": "plug.",
        "startFrame": 6761,
        "endFrame": 6802
      }
    ]
  },
  {
    "startFrame": 6816,
    "endFrame": 6876,
    "words": [
      {
        "word": "Honestly?",
        "startFrame": 6816,
        "endFrame": 6859
      }
    ]
  },
  {
    "startFrame": 6876,
    "endFrame": 6933,
    "words": [
      {
        "word": "Best",
        "startFrame": 6876,
        "endFrame": 6892
      },
      {
        "word": "grocery",
        "startFrame": 6895,
        "endFrame": 6918
      },
      {
        "word": "run",
        "startFrame": 6921,
        "endFrame": 6929
      }
    ]
  },
  {
    "startFrame": 6931,
    "endFrame": 6993,
    "words": [
      {
        "word": "of",
        "startFrame": 6931,
        "endFrame": 6934
      },
      {
        "word": "my",
        "startFrame": 6938,
        "endFrame": 6944
      },
      {
        "word": "life.",
        "startFrame": 6949,
        "endFrame": 6989
      }
    ]
  }
];
