export interface VoiceoverClip {
  fileName: string;
  startFrame: number;
  durationFrames: number;
  startFrom?: number;
  volume?: number;
  playbackRate?: number;
  beat?: number;
  role?: 'narrator' | 'hero' | 'kid' | 'teacher';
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

export interface BeatRange {
  start: number;
  end: number;
}

// Full 26-beat ClassroomAllergy script @ 60fps (4497 frames = 74.95s)
// Voices: Narrator = Eric, Hero = Liam, Front-row kid = Will, Teacher = Matilda (all eleven_multilingual_v2)
export const CLASSROOM_ALLERGY_TIMINGS = {
  shot1End: 135,
  shot2End: 292,
  shot3End: 435,
  totalFrames: 4497,
} as const;

export const BEAT_TIMINGS: Record<number, BeatRange> = {
  "1": {
    "start": 0,
    "end": 135
  },
  "2": {
    "start": 135,
    "end": 292
  },
  "3": {
    "start": 292,
    "end": 435
  },
  "4": {
    "start": 435,
    "end": 593
  },
  "5": {
    "start": 593,
    "end": 830
  },
  "6": {
    "start": 830,
    "end": 1001
  },
  "7": {
    "start": 1001,
    "end": 1191
  },
  "8": {
    "start": 1191,
    "end": 1410
  },
  "9": {
    "start": 1410,
    "end": 1586
  },
  "10": {
    "start": 1586,
    "end": 1809
  },
  "11": {
    "start": 1809,
    "end": 1909
  },
  "12": {
    "start": 1909,
    "end": 2153
  },
  "13": {
    "start": 2153,
    "end": 2293
  },
  "14": {
    "start": 2293,
    "end": 2620
  },
  "15": {
    "start": 2620,
    "end": 2762
  },
  "16": {
    "start": 2762,
    "end": 2910
  },
  "17": {
    "start": 2910,
    "end": 3051
  },
  "18": {
    "start": 3051,
    "end": 3224
  },
  "19": {
    "start": 3224,
    "end": 3403
  },
  "20": {
    "start": 3403,
    "end": 3580
  },
  "21": {
    "start": 3580,
    "end": 3688
  },
  "22": {
    "start": 3688,
    "end": 3784
  },
  "23": {
    "start": 3784,
    "end": 3985
  },
  "24": {
    "start": 3985,
    "end": 4042
  },
  "25": {
    "start": 4042,
    "end": 4201
  },
  "26": {
    "start": 4201,
    "end": 4497
  }
};

export const CLASSROOM_ALLERGY_CLIPS: VoiceoverClip[] = [
  {
    "fileName": "classroom-scene-1.mp3",
    "startFrame": 0,
    "durationFrames": 128,
    "volume": 1.0,
    "beat": 1,
    "role": "narrator"
  },
  {
    "fileName": "classroom-scene-2.mp3",
    "startFrame": 135,
    "durationFrames": 157,
    "volume": 1.0,
    "beat": 2,
    "role": "narrator"
  },
  {
    "fileName": "classroom-scene-3.mp3",
    "startFrame": 292,
    "durationFrames": 122,
    "volume": 1.0,
    "beat": 3,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-04.mp3",
    "startFrame": 435,
    "durationFrames": 144,
    "volume": 1.0,
    "beat": 4,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-05.mp3",
    "startFrame": 593,
    "durationFrames": 222,
    "volume": 1.0,
    "beat": 5,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-06a.mp3",
    "startFrame": 830,
    "durationFrames": 79,
    "volume": 1.0,
    "beat": 6,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-06b.mp3",
    "startFrame": 917,
    "durationFrames": 71,
    "volume": 1.0,
    "beat": 6,
    "role": "hero"
  },
  {
    "fileName": "classroom-beat-07.mp3",
    "startFrame": 1001,
    "durationFrames": 178,
    "volume": 1.0,
    "beat": 7,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-08a.mp3",
    "startFrame": 1191,
    "durationFrames": 104,
    "volume": 1.0,
    "beat": 8,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-08b.mp3",
    "startFrame": 1301,
    "durationFrames": 97,
    "volume": 1.0,
    "beat": 8,
    "role": "teacher"
  },
  {
    "fileName": "classroom-beat-09.mp3",
    "startFrame": 1410,
    "durationFrames": 164,
    "volume": 1.0,
    "beat": 9,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-10a.mp3",
    "startFrame": 1586,
    "durationFrames": 128,
    "volume": 1.0,
    "beat": 10,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-10b.mp3",
    "startFrame": 1719,
    "durationFrames": 82,
    "volume": 1.0,
    "beat": 10,
    "role": "hero"
  },
  {
    "fileName": "classroom-beat-11.mp3",
    "startFrame": 1809,
    "durationFrames": 89,
    "volume": 1.0,
    "beat": 11,
    "role": "kid"
  },
  {
    "fileName": "classroom-beat-12.mp3",
    "startFrame": 1909,
    "durationFrames": 230,
    "volume": 1.0,
    "beat": 12,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-13.mp3",
    "startFrame": 2153,
    "durationFrames": 128,
    "volume": 1.0,
    "beat": 13,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-14.mp3",
    "startFrame": 2293,
    "durationFrames": 308,
    "volume": 1.0,
    "beat": 14,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-15.mp3",
    "startFrame": 2620,
    "durationFrames": 125,
    "volume": 1.0,
    "beat": 15,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-16.mp3",
    "startFrame": 2762,
    "durationFrames": 133,
    "volume": 1.0,
    "beat": 16,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-17.mp3",
    "startFrame": 2910,
    "durationFrames": 128,
    "volume": 1.0,
    "beat": 17,
    "role": "hero"
  },
  {
    "fileName": "classroom-beat-18.mp3",
    "startFrame": 3051,
    "durationFrames": 161,
    "volume": 1.0,
    "beat": 18,
    "role": "teacher"
  },
  {
    "fileName": "classroom-beat-19.mp3",
    "startFrame": 3224,
    "durationFrames": 169,
    "volume": 1.0,
    "beat": 19,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-20.mp3",
    "startFrame": 3403,
    "durationFrames": 164,
    "volume": 1.0,
    "beat": 20,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-21.mp3",
    "startFrame": 3580,
    "durationFrames": 97,
    "volume": 1.0,
    "beat": 21,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-22.mp3",
    "startFrame": 3688,
    "durationFrames": 79,
    "volume": 1.0,
    "beat": 22,
    "role": "hero"
  },
  {
    "fileName": "classroom-beat-23a.mp3",
    "startFrame": 3784,
    "durationFrames": 93,
    "volume": 1.0,
    "beat": 23,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-23b.mp3",
    "startFrame": 3886,
    "durationFrames": 82,
    "volume": 1.0,
    "beat": 23,
    "role": "teacher"
  },
  {
    "fileName": "classroom-beat-24.mp3",
    "startFrame": 3985,
    "durationFrames": 43,
    "volume": 1.0,
    "beat": 24,
    "role": "hero"
  },
  {
    "fileName": "classroom-beat-25.mp3",
    "startFrame": 4042,
    "durationFrames": 147,
    "volume": 1.0,
    "beat": 25,
    "role": "narrator"
  },
  {
    "fileName": "classroom-beat-26.mp3",
    "startFrame": 4201,
    "durationFrames": 258,
    "volume": 1.0,
    "beat": 26,
    "role": "teacher"
  }
];

export const CAPTION_CHUNKS: CaptionChunk[] = [
  {
    "startFrame": 0,
    "endFrame": 57,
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
        "endFrame": 54
      }
    ]
  },
  {
    "startFrame": 57,
    "endFrame": 135,
    "words": [
      {
        "word": "geeked",
        "startFrame": 57,
        "endFrame": 74
      },
      {
        "word": "in",
        "startFrame": 77,
        "endFrame": 84
      },
      {
        "word": "math",
        "startFrame": 88,
        "endFrame": 109
      }
    ]
  },
  {
    "startFrame": 135,
    "endFrame": 171,
    "words": [
      {
        "word": "You're",
        "startFrame": 135,
        "endFrame": 147
      },
      {
        "word": "sitting",
        "startFrame": 149,
        "endFrame": 164
      },
      {
        "word": "in",
        "startFrame": 166,
        "endFrame": 169
      }
    ]
  },
  {
    "startFrame": 171,
    "endFrame": 204,
    "words": [
      {
        "word": "the",
        "startFrame": 171,
        "endFrame": 175
      },
      {
        "word": "back",
        "startFrame": 177,
        "endFrame": 190
      },
      {
        "word": "so",
        "startFrame": 194,
        "endFrame": 200
      }
    ]
  },
  {
    "startFrame": 204,
    "endFrame": 242,
    "words": [
      {
        "word": "the",
        "startFrame": 204,
        "endFrame": 208
      },
      {
        "word": "teacher",
        "startFrame": 210,
        "endFrame": 225
      },
      {
        "word": "can't",
        "startFrame": 228,
        "endFrame": 239
      }
    ]
  },
  {
    "startFrame": 242,
    "endFrame": 292,
    "words": [
      {
        "word": "see",
        "startFrame": 242,
        "endFrame": 251
      },
      {
        "word": "you",
        "startFrame": 253,
        "endFrame": 266
      }
    ]
  },
  {
    "startFrame": 292,
    "endFrame": 333,
    "words": [
      {
        "word": "You've",
        "startFrame": 292,
        "endFrame": 303
      },
      {
        "word": "been",
        "startFrame": 305,
        "endFrame": 312
      },
      {
        "word": "ripping",
        "startFrame": 314,
        "endFrame": 330
      }
    ]
  },
  {
    "startFrame": 333,
    "endFrame": 435,
    "words": [
      {
        "word": "blinkers",
        "startFrame": 333,
        "endFrame": 356
      },
      {
        "word": "since",
        "startFrame": 358,
        "endFrame": 370
      },
      {
        "word": "7",
        "startFrame": 374,
        "endFrame": 409
      }
    ]
  },
  {
    "startFrame": 435,
    "endFrame": 488,
    "words": [
      {
        "word": "It's",
        "startFrame": 435,
        "endFrame": 448
      },
      {
        "word": "10:15",
        "startFrame": 451,
        "endFrame": 486
      }
    ]
  },
  {
    "startFrame": 488,
    "endFrame": 516,
    "words": [
      {
        "word": "You",
        "startFrame": 488,
        "endFrame": 492
      },
      {
        "word": "think",
        "startFrame": 496,
        "endFrame": 503
      },
      {
        "word": "you've",
        "startFrame": 505,
        "endFrame": 515
      }
    ]
  },
  {
    "startFrame": 516,
    "endFrame": 593,
    "words": [
      {
        "word": "mastered",
        "startFrame": 516,
        "endFrame": 537
      },
      {
        "word": "algebra",
        "startFrame": 540,
        "endFrame": 574
      }
    ]
  },
  {
    "startFrame": 593,
    "endFrame": 631,
    "words": [
      {
        "word": "You",
        "startFrame": 593,
        "endFrame": 602
      },
      {
        "word": "haven't",
        "startFrame": 606,
        "endFrame": 627
      }
    ]
  },
  {
    "startFrame": 631,
    "endFrame": 677,
    "words": [
      {
        "word": "You've",
        "startFrame": 631,
        "endFrame": 645
      },
      {
        "word": "been",
        "startFrame": 646,
        "endFrame": 654
      },
      {
        "word": "staring",
        "startFrame": 657,
        "endFrame": 675
      }
    ]
  },
  {
    "startFrame": 677,
    "endFrame": 703,
    "words": [
      {
        "word": "at",
        "startFrame": 677,
        "endFrame": 680
      },
      {
        "word": "the",
        "startFrame": 682,
        "endFrame": 686
      },
      {
        "word": "same",
        "startFrame": 688,
        "endFrame": 701
      }
    ]
  },
  {
    "startFrame": 703,
    "endFrame": 750,
    "words": [
      {
        "word": "smiley",
        "startFrame": 703,
        "endFrame": 724
      },
      {
        "word": "face",
        "startFrame": 727,
        "endFrame": 740
      },
      {
        "word": "for",
        "startFrame": 741,
        "endFrame": 747
      }
    ]
  },
  {
    "startFrame": 750,
    "endFrame": 830,
    "words": [
      {
        "word": "twenty",
        "startFrame": 750,
        "endFrame": 766
      },
      {
        "word": "minutes",
        "startFrame": 769,
        "endFrame": 810
      }
    ]
  },
  {
    "startFrame": 830,
    "endFrame": 856,
    "words": [
      {
        "word": "You",
        "startFrame": 830,
        "endFrame": 838
      },
      {
        "word": "try",
        "startFrame": 842,
        "endFrame": 850
      },
      {
        "word": "to",
        "startFrame": 852,
        "endFrame": 854
      }
    ]
  },
  {
    "startFrame": 856,
    "endFrame": 917,
    "words": [
      {
        "word": "look",
        "startFrame": 856,
        "endFrame": 865
      },
      {
        "word": "normal",
        "startFrame": 868,
        "endFrame": 905
      }
    ]
  },
  {
    "startFrame": 917,
    "endFrame": 1001,
    "words": [
      {
        "word": "Act",
        "startFrame": 917,
        "endFrame": 932
      },
      {
        "word": "casual",
        "startFrame": 936,
        "endFrame": 984
      }
    ]
  },
  {
    "startFrame": 1001,
    "endFrame": 1041,
    "words": [
      {
        "word": "You",
        "startFrame": 1001,
        "endFrame": 1011
      },
      {
        "word": "raise",
        "startFrame": 1016,
        "endFrame": 1028
      },
      {
        "word": "your",
        "startFrame": 1030,
        "endFrame": 1037
      }
    ]
  },
  {
    "startFrame": 1041,
    "endFrame": 1079,
    "words": [
      {
        "word": "hand",
        "startFrame": 1041,
        "endFrame": 1055
      },
      {
        "word": "to",
        "startFrame": 1058,
        "endFrame": 1062
      },
      {
        "word": "fix",
        "startFrame": 1066,
        "endFrame": 1076
      }
    ]
  },
  {
    "startFrame": 1079,
    "endFrame": 1119,
    "words": [
      {
        "word": "your",
        "startFrame": 1079,
        "endFrame": 1086
      },
      {
        "word": "hair",
        "startFrame": 1090,
        "endFrame": 1109
      }
    ]
  },
  {
    "startFrame": 1119,
    "endFrame": 1191,
    "words": [
      {
        "word": "Bad",
        "startFrame": 1119,
        "endFrame": 1132
      },
      {
        "word": "move",
        "startFrame": 1136,
        "endFrame": 1174
      }
    ]
  },
  {
    "startFrame": 1191,
    "endFrame": 1244,
    "words": [
      {
        "word": "The",
        "startFrame": 1191,
        "endFrame": 1202
      },
      {
        "word": "teacher",
        "startFrame": 1205,
        "endFrame": 1221
      },
      {
        "word": "locks",
        "startFrame": 1225,
        "endFrame": 1240
      }
    ]
  },
  {
    "startFrame": 1244,
    "endFrame": 1301,
    "words": [
      {
        "word": "eyes",
        "startFrame": 1244,
        "endFrame": 1254
      },
      {
        "word": "with",
        "startFrame": 1256,
        "endFrame": 1265
      },
      {
        "word": "you",
        "startFrame": 1268,
        "endFrame": 1291
      }
    ]
  },
  {
    "startFrame": 1301,
    "endFrame": 1410,
    "words": [
      {
        "word": "Ooh",
        "startFrame": 1301,
        "endFrame": 1325
      },
      {
        "word": "a",
        "startFrame": 1326,
        "endFrame": 1328
      },
      {
        "word": "volunteer",
        "startFrame": 1332,
        "endFrame": 1393
      }
    ]
  },
  {
    "startFrame": 1410,
    "endFrame": 1479,
    "words": [
      {
        "word": "Oh",
        "startFrame": 1410,
        "endFrame": 1425
      },
      {
        "word": "fuck",
        "startFrame": 1431,
        "endFrame": 1457
      }
    ]
  },
  {
    "startFrame": 1479,
    "endFrame": 1508,
    "words": [
      {
        "word": "She",
        "startFrame": 1479,
        "endFrame": 1487
      },
      {
        "word": "wants",
        "startFrame": 1489,
        "endFrame": 1500
      },
      {
        "word": "you",
        "startFrame": 1501,
        "endFrame": 1506
      }
    ]
  },
  {
    "startFrame": 1508,
    "endFrame": 1586,
    "words": [
      {
        "word": "to",
        "startFrame": 1508,
        "endFrame": 1511
      },
      {
        "word": "solve",
        "startFrame": 1514,
        "endFrame": 1531
      },
      {
        "word": "it",
        "startFrame": 1533,
        "endFrame": 1569
      }
    ]
  },
  {
    "startFrame": 1586,
    "endFrame": 1626,
    "words": [
      {
        "word": "You",
        "startFrame": 1586,
        "endFrame": 1597
      },
      {
        "word": "whisper",
        "startFrame": 1601,
        "endFrame": 1619
      },
      {
        "word": "to",
        "startFrame": 1622,
        "endFrame": 1624
      }
    ]
  },
  {
    "startFrame": 1626,
    "endFrame": 1649,
    "words": [
      {
        "word": "the",
        "startFrame": 1626,
        "endFrame": 1631
      },
      {
        "word": "kid",
        "startFrame": 1633,
        "endFrame": 1641
      },
      {
        "word": "in",
        "startFrame": 1643,
        "endFrame": 1646
      }
    ]
  },
  {
    "startFrame": 1649,
    "endFrame": 1719,
    "words": [
      {
        "word": "front",
        "startFrame": 1649,
        "endFrame": 1660
      },
      {
        "word": "of",
        "startFrame": 1661,
        "endFrame": 1664
      },
      {
        "word": "you",
        "startFrame": 1667,
        "endFrame": 1709
      }
    ]
  },
  {
    "startFrame": 1719,
    "endFrame": 1759,
    "words": [
      {
        "word": "Bro",
        "startFrame": 1719,
        "endFrame": 1736
      },
      {
        "word": "what's",
        "startFrame": 1738,
        "endFrame": 1749
      },
      {
        "word": "the",
        "startFrame": 1751,
        "endFrame": 1756
      }
    ]
  },
  {
    "startFrame": 1759,
    "endFrame": 1809,
    "words": [
      {
        "word": "answer",
        "startFrame": 1759,
        "endFrame": 1797
      }
    ]
  },
  {
    "startFrame": 1809,
    "endFrame": 1850,
    "words": [
      {
        "word": "It's",
        "startFrame": 1809,
        "endFrame": 1822
      },
      {
        "word": "on",
        "startFrame": 1826,
        "endFrame": 1839
      },
      {
        "word": "the",
        "startFrame": 1842,
        "endFrame": 1847
      }
    ]
  },
  {
    "startFrame": 1850,
    "endFrame": 1909,
    "words": [
      {
        "word": "board",
        "startFrame": 1850,
        "endFrame": 1893
      }
    ]
  },
  {
    "startFrame": 1909,
    "endFrame": 1974,
    "words": [
      {
        "word": "It",
        "startFrame": 1909,
        "endFrame": 1919
      },
      {
        "word": "literally",
        "startFrame": 1923,
        "endFrame": 1945
      },
      {
        "word": "says",
        "startFrame": 1948,
        "endFrame": 1962
      }
    ]
  },
  {
    "startFrame": 1974,
    "endFrame": 2049,
    "words": [
      {
        "word": "x = 4",
        "startFrame": 1974,
        "endFrame": 2031
      }
    ]
  },
  {
    "startFrame": 2049,
    "endFrame": 2082,
    "words": [
      {
        "word": "You",
        "startFrame": 2049,
        "endFrame": 2056
      },
      {
        "word": "didn't",
        "startFrame": 2058,
        "endFrame": 2069
      },
      {
        "word": "read",
        "startFrame": 2071,
        "endFrame": 2080
      }
    ]
  },
  {
    "startFrame": 2082,
    "endFrame": 2153,
    "words": [
      {
        "word": "the",
        "startFrame": 2082,
        "endFrame": 2086
      },
      {
        "word": "right",
        "startFrame": 2089,
        "endFrame": 2099
      },
      {
        "word": "side",
        "startFrame": 2103,
        "endFrame": 2135
      }
    ]
  },
  {
    "startFrame": 2153,
    "endFrame": 2190,
    "words": [
      {
        "word": "So",
        "startFrame": 2153,
        "endFrame": 2162
      },
      {
        "word": "you",
        "startFrame": 2166,
        "endFrame": 2170
      },
      {
        "word": "walk",
        "startFrame": 2175,
        "endFrame": 2186
      }
    ]
  },
  {
    "startFrame": 2190,
    "endFrame": 2219,
    "words": [
      {
        "word": "up",
        "startFrame": 2190,
        "endFrame": 2195
      },
      {
        "word": "there",
        "startFrame": 2198,
        "endFrame": 2207
      },
      {
        "word": "like",
        "startFrame": 2209,
        "endFrame": 2217
      }
    ]
  },
  {
    "startFrame": 2219,
    "endFrame": 2293,
    "words": [
      {
        "word": "a",
        "startFrame": 2219,
        "endFrame": 2221
      },
      {
        "word": "surgeon",
        "startFrame": 2224,
        "endFrame": 2276
      }
    ]
  },
  {
    "startFrame": 2293,
    "endFrame": 2322,
    "words": [
      {
        "word": "You",
        "startFrame": 2293,
        "endFrame": 2303
      },
      {
        "word": "take",
        "startFrame": 2306,
        "endFrame": 2316
      },
      {
        "word": "a",
        "startFrame": 2317,
        "endFrame": 2319
      }
    ]
  },
  {
    "startFrame": 2322,
    "endFrame": 2386,
    "words": [
      {
        "word": "deep",
        "startFrame": 2322,
        "endFrame": 2331
      },
      {
        "word": "breath",
        "startFrame": 2334,
        "endFrame": 2361
      }
    ]
  },
  {
    "startFrame": 2386,
    "endFrame": 2421,
    "words": [
      {
        "word": "You",
        "startFrame": 2386,
        "endFrame": 2393
      },
      {
        "word": "grab",
        "startFrame": 2397,
        "endFrame": 2411
      },
      {
        "word": "the",
        "startFrame": 2414,
        "endFrame": 2418
      }
    ]
  },
  {
    "startFrame": 2421,
    "endFrame": 2477,
    "words": [
      {
        "word": "marker",
        "startFrame": 2421,
        "endFrame": 2448
      }
    ]
  },
  {
    "startFrame": 2477,
    "endFrame": 2620,
    "words": [
      {
        "word": "You",
        "startFrame": 2477,
        "endFrame": 2485
      },
      {
        "word": "write",
        "startFrame": 2488,
        "endFrame": 2501
      },
      {
        "word": "x = 4",
        "startFrame": 2513,
        "endFrame": 2597
      }
    ]
  },
  {
    "startFrame": 2620,
    "endFrame": 2660,
    "words": [
      {
        "word": "Nothing",
        "startFrame": 2620,
        "endFrame": 2649
      }
    ]
  },
  {
    "startFrame": 2660,
    "endFrame": 2762,
    "words": [
      {
        "word": "Nobody",
        "startFrame": 2660,
        "endFrame": 2677
      },
      {
        "word": "moves",
        "startFrame": 2680,
        "endFrame": 2740
      }
    ]
  },
  {
    "startFrame": 2762,
    "endFrame": 2802,
    "words": [
      {
        "word": "She",
        "startFrame": 2762,
        "endFrame": 2771
      },
      {
        "word": "stares",
        "startFrame": 2775,
        "endFrame": 2793
      },
      {
        "word": "at",
        "startFrame": 2795,
        "endFrame": 2800
      }
    ]
  },
  {
    "startFrame": 2802,
    "endFrame": 2830,
    "words": [
      {
        "word": "it",
        "startFrame": 2802,
        "endFrame": 2805
      },
      {
        "word": "for",
        "startFrame": 2807,
        "endFrame": 2813
      },
      {
        "word": "six",
        "startFrame": 2816,
        "endFrame": 2827
      }
    ]
  },
  {
    "startFrame": 2830,
    "endFrame": 2910,
    "words": [
      {
        "word": "seconds",
        "startFrame": 2830,
        "endFrame": 2890
      }
    ]
  },
  {
    "startFrame": 2910,
    "endFrame": 2938,
    "words": [
      {
        "word": "Wait",
        "startFrame": 2910,
        "endFrame": 2930
      }
    ]
  },
  {
    "startFrame": 2938,
    "endFrame": 2964,
    "words": [
      {
        "word": "Did",
        "startFrame": 2938,
        "endFrame": 2946
      },
      {
        "word": "I",
        "startFrame": 2949,
        "endFrame": 2950
      },
      {
        "word": "write",
        "startFrame": 2953,
        "endFrame": 2962
      }
    ]
  },
  {
    "startFrame": 2964,
    "endFrame": 2994,
    "words": [
      {
        "word": "a",
        "startFrame": 2964,
        "endFrame": 2965
      },
      {
        "word": "four",
        "startFrame": 2968,
        "endFrame": 2981
      },
      {
        "word": "or",
        "startFrame": 2985,
        "endFrame": 2991
      }
    ]
  },
  {
    "startFrame": 2994,
    "endFrame": 3051,
    "words": [
      {
        "word": "a",
        "startFrame": 2994,
        "endFrame": 2996
      },
      {
        "word": "chair",
        "startFrame": 2998,
        "endFrame": 3033
      }
    ]
  },
  {
    "startFrame": 3051,
    "endFrame": 3136,
    "words": [
      {
        "word": "No",
        "startFrame": 3051,
        "endFrame": 3076
      },
      {
        "word": "seriously",
        "startFrame": 3086,
        "endFrame": 3129
      }
    ]
  },
  {
    "startFrame": 3136,
    "endFrame": 3161,
    "words": [
      {
        "word": "how",
        "startFrame": 3136,
        "endFrame": 3144
      },
      {
        "word": "did",
        "startFrame": 3146,
        "endFrame": 3153
      },
      {
        "word": "you",
        "startFrame": 3155,
        "endFrame": 3159
      }
    ]
  },
  {
    "startFrame": 3161,
    "endFrame": 3224,
    "words": [
      {
        "word": "get",
        "startFrame": 3161,
        "endFrame": 3169
      },
      {
        "word": "that",
        "startFrame": 3171,
        "endFrame": 3207
      }
    ]
  },
  {
    "startFrame": 3224,
    "endFrame": 3269,
    "words": [
      {
        "word": "Before",
        "startFrame": 3224,
        "endFrame": 3248
      },
      {
        "word": "you",
        "startFrame": 3250,
        "endFrame": 3255
      },
      {
        "word": "can",
        "startFrame": 3258,
        "endFrame": 3265
      }
    ]
  },
  {
    "startFrame": 3269,
    "endFrame": 3312,
    "words": [
      {
        "word": "lie",
        "startFrame": 3269,
        "endFrame": 3286
      },
      {
        "word": "the",
        "startFrame": 3287,
        "endFrame": 3292
      },
      {
        "word": "pencil",
        "startFrame": 3294,
        "endFrame": 3310
      }
    ]
  },
  {
    "startFrame": 3312,
    "endFrame": 3403,
    "words": [
      {
        "word": "pouch",
        "startFrame": 3312,
        "endFrame": 3326
      },
      {
        "word": "lights",
        "startFrame": 3331,
        "endFrame": 3347
      },
      {
        "word": "up",
        "startFrame": 3351,
        "endFrame": 3388
      }
    ]
  },
  {
    "startFrame": 3403,
    "endFrame": 3443,
    "words": [
      {
        "word": "Your",
        "startFrame": 3403,
        "endFrame": 3414
      },
      {
        "word": "vape",
        "startFrame": 3417,
        "endFrame": 3429
      },
      {
        "word": "just",
        "startFrame": 3432,
        "endFrame": 3441
      }
    ]
  },
  {
    "startFrame": 3443,
    "endFrame": 3477,
    "words": [
      {
        "word": "hit",
        "startFrame": 3443,
        "endFrame": 3450
      },
      {
        "word": "a",
        "startFrame": 3452,
        "endFrame": 3453
      },
      {
        "word": "blinker",
        "startFrame": 3456,
        "endFrame": 3474
      }
    ]
  },
  {
    "startFrame": 3477,
    "endFrame": 3580,
    "words": [
      {
        "word": "by",
        "startFrame": 3477,
        "endFrame": 3484
      },
      {
        "word": "itself",
        "startFrame": 3487,
        "endFrame": 3562
      }
    ]
  },
  {
    "startFrame": 3580,
    "endFrame": 3615,
    "words": [
      {
        "word": "Every",
        "startFrame": 3580,
        "endFrame": 3596
      },
      {
        "word": "head",
        "startFrame": 3600,
        "endFrame": 3608
      },
      {
        "word": "in",
        "startFrame": 3610,
        "endFrame": 3613
      }
    ]
  },
  {
    "startFrame": 3615,
    "endFrame": 3652,
    "words": [
      {
        "word": "the",
        "startFrame": 3615,
        "endFrame": 3619
      },
      {
        "word": "room",
        "startFrame": 3621,
        "endFrame": 3632
      },
      {
        "word": "turns",
        "startFrame": 3636,
        "endFrame": 3650
      }
    ]
  },
  {
    "startFrame": 3652,
    "endFrame": 3688,
    "words": [
      {
        "word": "around",
        "startFrame": 3652,
        "endFrame": 3672
      }
    ]
  },
  {
    "startFrame": 3688,
    "endFrame": 3784,
    "words": [
      {
        "word": "It's",
        "startFrame": 3688,
        "endFrame": 3701
      },
      {
        "word": "an",
        "startFrame": 3703,
        "endFrame": 3708
      },
      {
        "word": "allergy",
        "startFrame": 3713,
        "endFrame": 3763
      }
    ]
  },
  {
    "startFrame": 3784,
    "endFrame": 3826,
    "words": [
      {
        "word": "The",
        "startFrame": 3784,
        "endFrame": 3791
      },
      {
        "word": "teacher",
        "startFrame": 3794,
        "endFrame": 3809
      },
      {
        "word": "doesn't",
        "startFrame": 3812,
        "endFrame": 3824
      }
    ]
  },
  {
    "startFrame": 3826,
    "endFrame": 3886,
    "words": [
      {
        "word": "even",
        "startFrame": 3826,
        "endFrame": 3836
      },
      {
        "word": "blink",
        "startFrame": 3839,
        "endFrame": 3873
      }
    ]
  },
  {
    "startFrame": 3886,
    "endFrame": 3985,
    "words": [
      {
        "word": "Mint",
        "startFrame": 3886,
        "endFrame": 3905
      },
      {
        "word": "or",
        "startFrame": 3908,
        "endFrame": 3914
      },
      {
        "word": "mango",
        "startFrame": 3917,
        "endFrame": 3964
      }
    ]
  },
  {
    "startFrame": 3985,
    "endFrame": 4042,
    "words": [
      {
        "word": "What",
        "startFrame": 3985,
        "endFrame": 4024
      }
    ]
  },
  {
    "startFrame": 4042,
    "endFrame": 4074,
    "words": [
      {
        "word": "She",
        "startFrame": 4042,
        "endFrame": 4052
      },
      {
        "word": "pulls",
        "startFrame": 4055,
        "endFrame": 4067
      },
      {
        "word": "a",
        "startFrame": 4069,
        "endFrame": 4071
      }
    ]
  },
  {
    "startFrame": 4074,
    "endFrame": 4111,
    "words": [
      {
        "word": "matching",
        "startFrame": 4074,
        "endFrame": 4092
      },
      {
        "word": "one",
        "startFrame": 4096,
        "endFrame": 4103
      },
      {
        "word": "out",
        "startFrame": 4104,
        "endFrame": 4110
      }
    ]
  },
  {
    "startFrame": 4111,
    "endFrame": 4201,
    "words": [
      {
        "word": "of",
        "startFrame": 4111,
        "endFrame": 4114
      },
      {
        "word": "her",
        "startFrame": 4116,
        "endFrame": 4120
      },
      {
        "word": "blazer",
        "startFrame": 4122,
        "endFrame": 4184
      }
    ]
  },
  {
    "startFrame": 4201,
    "endFrame": 4235,
    "words": [
      {
        "word": "Meet",
        "startFrame": 4201,
        "endFrame": 4215
      },
      {
        "word": "me",
        "startFrame": 4218,
        "endFrame": 4223
      },
      {
        "word": "by",
        "startFrame": 4226,
        "endFrame": 4232
      }
    ]
  },
  {
    "startFrame": 4235,
    "endFrame": 4283,
    "words": [
      {
        "word": "the",
        "startFrame": 4235,
        "endFrame": 4239
      },
      {
        "word": "bleachers",
        "startFrame": 4241,
        "endFrame": 4266
      },
      {
        "word": "during",
        "startFrame": 4268,
        "endFrame": 4280
      }
    ]
  },
  {
    "startFrame": 4283,
    "endFrame": 4321,
    "words": [
      {
        "word": "lunch",
        "startFrame": 4283,
        "endFrame": 4307
      }
    ]
  },
  {
    "startFrame": 4321,
    "endFrame": 4358,
    "words": [
      {
        "word": "And",
        "startFrame": 4321,
        "endFrame": 4329
      },
      {
        "word": "you're",
        "startFrame": 4331,
        "endFrame": 4341
      },
      {
        "word": "still",
        "startFrame": 4342,
        "endFrame": 4355
      }
    ]
  },
  {
    "startFrame": 4358,
    "endFrame": 4397,
    "words": [
      {
        "word": "wrong",
        "startFrame": 4358,
        "endFrame": 4373
      },
      {
        "word": "\u2014",
        "startFrame": 4383,
        "endFrame": 4387
      }
    ]
  },
  {
    "startFrame": 4397,
    "endFrame": 4497,
    "words": [
      {
        "word": "it's",
        "startFrame": 4397,
        "endFrame": 4408
      },
      {
        "word": "five",
        "startFrame": 4411,
        "endFrame": 4455
      }
    ]
  }
];
