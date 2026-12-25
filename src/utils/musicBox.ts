import type { BollywoodSongId } from "../types/gift";

export interface BollywoodSongMeta {
  id: BollywoodSongId;
  title: string;
  subtitle: string;
  mood: string;
}

interface SongBar {
  chord: [string, string, string, string];
  melody: Array<[string, number]>;
}

interface BollywoodSongArrangement extends BollywoodSongMeta {
  bpm: number;
  bars: SongBar[];
}

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11
};

function noteToFreq(note: string): number {
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note);
  if (!match) return 440;
  const semitone = NOTE_SEMITONES[match[1]];
  const octave = Number(match[2]);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const BOLLYWOOD_ARRANGEMENTS: BollywoodSongArrangement[] = [
  {
    id: "midnight-medley",
    title: "Midnight Medley",
    subtitle: "Tum Hi Ho • Raabta • Pehla Nasha • Kal Ho Naa Ho",
    mood: "Soothing mix",
    bpm: 65,
    bars: [
      // Part 1: Tum Hi Ho (soft felt-piano intro + soulful chorus)
      {
        chord: ["F3", "Ab3", "C4", "Eb4"],
        melody: [["F4", 1], ["Ab4", 1], ["C5", 1], ["Ab4", 1]]
      },
      {
        chord: ["Db3", "F3", "Ab3", "C4"],
        melody: [["Db4", 1], ["F4", 1], ["Ab4", 1], ["F4", 1]]
      },
      {
        chord: ["F3", "Ab3", "C4", "Eb4"],
        melody: [["C5", 0.75], ["C5", 0.25], ["Db5", 0.5], ["C5", 0.5], ["Bb4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["Bb2", "F3", "Ab3", "Db4"],
        melody: [["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["Ab4", 1.5], ["Ab4", 0.5], ["Bb4", 0.5]]
      },
      {
        chord: ["Eb3", "G3", "Bb3", "Eb4"],
        melody: [["C5", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["F4", 2.0]]
      },
      {
        chord: ["C3", "G3", "Bb3", "E4"],
        melody: [["-", 1.0], ["G4", 1.0], ["A4", 2.0]]
      },
      // Part 2: Raabta (dreamy destiny phrase)
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["A4", 0.5], ["A4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 1.0], ["G4", 1.0]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["G4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5], ["F4", 1.0]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 1.0], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 0.5]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 1.0]]
      },
      // Part 3: Pehla Nasha (floating slow-motion romance)
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["C5", 1.5], ["C5", 0.5], ["D5", 0.5]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["C5", 0.5], ["A4", 1.5], ["A4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["G3", "Bb3", "D4", "G4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 2.0]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["F4", 1.5], ["-", 1.0]]
      },
      // Part 4: Kal Ho Naa Ho (tender midnight outro)
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["C5", 0.5], ["B4", 0.5], ["C5", 1.0], ["G4", 1.0], ["-", 1.0]]
      },
      {
        chord: ["F3", "A3", "C4", "E4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 1.0]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["A4", 0.5], ["G4", 1.0], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["D4", 1.0], ["C4", 2.0], ["-", 1.0]]
      }
    ]
  },
  {
    id: "raabta",
    title: "Raabta",
    subtitle: "Kehte Hain Khuda Ne • Agent Vinod",
    mood: "Written in the stars",
    bpm: 70,
    bars: [
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 1], ["A4", 1], ["C5", 1], ["A4", 1]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["D4", 1], ["F4", 1], ["A4", 1], ["F4", 1]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["A4", 0.5], ["A4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 1], ["G4", 1]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["G4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5], ["F4", 1]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["A4", 0.5], ["A4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 1], ["G4", 1]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["G4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5], ["F4", 1]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["C5", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["Bb4", 1], ["Bb4", 0.5], ["C5", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["Bb4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 1], ["A4", 1]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["A4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 1], ["G4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["G4", 0.5], ["F4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5], ["E4", 0.5], ["F4", 1]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 1], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 0.5]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 0.5], ["F4", 0.5], ["G4", 0.5], ["F4", 0.5]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["A4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["G4", 0.5]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["F4", 1]]
      }
    ]
  },
  {
    id: "tum-hi-ho",
    title: "Tum Hi Ho",
    subtitle: "Aashiqui 2 • Soft Felt Piano",
    mood: "Deep devotion",
    bpm: 64,
    bars: [
      {
        chord: ["F3", "Ab3", "C4", "F4"],
        melody: [["F4", 0.5], ["Ab4", 0.5], ["C5", 0.5], ["F5", 0.5], ["C5", 0.5], ["Ab4", 0.5], ["C5", 0.5], ["Ab4", 0.5]]
      },
      {
        chord: ["Db3", "F3", "Ab3", "Db4"],
        melody: [["Db4", 0.5], ["F4", 0.5], ["Ab4", 0.5], ["Db5", 0.5], ["Ab4", 0.5], ["F4", 0.5], ["Ab4", 0.5], ["F4", 0.5]]
      },
      {
        chord: ["Bb2", "Db3", "F3", "Bb3"],
        melody: [["Bb3", 0.5], ["Db4", 0.5], ["F4", 0.5], ["Bb4", 0.5], ["F4", 0.5], ["Db4", 0.5], ["F4", 0.5], ["Db4", 0.5]]
      },
      {
        chord: ["C3", "E3", "G3", "C4"],
        melody: [["C4", 0.5], ["E4", 0.5], ["G4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["G4", 0.5], ["E4", 0.5], ["C4", 0.5]]
      },
      {
        chord: ["F3", "Ab3", "C4", "F4"],
        melody: [["G4", 0.5], ["Ab4", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["F4", 0.5], ["G4", 0.5], ["Ab4", 0.5]]
      },
      {
        chord: ["Bb2", "Db3", "F3", "Bb3"],
        melody: [["G4", 0.5], ["F4", 1], ["-", 0.5], ["F4", 0.5], ["G4", 0.5], ["Ab4", 0.5], ["Bb4", 0.5]]
      },
      {
        chord: ["Eb3", "G3", "Bb3", "Eb4"],
        melody: [["Ab4", 0.5], ["G4", 0.5], ["F4", 0.5], ["Eb4", 0.5], ["F4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["Ab2", "Eb3", "Ab3", "C4"],
        melody: [["-", 0.5], ["Ab4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 1]]
      },
      {
        chord: ["F3", "Ab3", "C4", "F4"],
        melody: [["C5", 0.5], ["C5", 0.5], ["Db5", 0.5], ["C5", 0.5], ["Bb4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["Bb2", "Db3", "F3", "Bb3"],
        melody: [["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["Ab4", 1.5], ["Ab4", 0.5], ["Bb4", 0.5]]
      },
      {
        chord: ["Eb3", "G3", "Bb3", "Eb4"],
        melody: [["C5", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["F4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["C3", "E3", "G3", "C4"],
        melody: [["C5", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["-", 1]]
      },
      {
        chord: ["Bb2", "Db3", "F3", "Bb3"],
        melody: [["F4", 0.5], ["G4", 0.5], ["Ab4", 0.5], ["Bb4", 0.5], ["Ab4", 0.5], ["G4", 0.5], ["Ab4", 0.5], ["G4", 0.5]]
      },
      {
        chord: ["F3", "Ab3", "C4", "F4"],
        melody: [["F4", 2.5], ["-", 1.5]]
      }
    ]
  },
  {
    id: "pehla-nasha",
    title: "Pehla Nasha",
    subtitle: "Jo Jeeta Wohi Sikandar • Dreamy Classic",
    mood: "First blush",
    bpm: 68,
    bars: [
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["C5", 0.5], ["A4", 0.5], ["C5", 0.5], ["F5", 1], ["C5", 1]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["D5", 0.5], ["Bb4", 0.5], ["G4", 0.5], ["Bb4", 0.5], ["C5", 1], ["A4", 1]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["C5", 1.5], ["C5", 0.5], ["D5", 0.5]]
      },
      {
        chord: ["D3", "A3", "D4", "F4"],
        melody: [["C5", 0.5], ["A4", 1.5], ["A4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 1]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["G4", 1.5]]
      },
      {
        chord: ["Bb2", "F3", "Bb3", "D4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["Bb4", 0.5], ["C5", 0.5], ["Bb4", 0.5], ["A4", 0.5], ["G4", 1]]
      },
      {
        chord: ["F3", "C4", "F4", "A4"],
        melody: [["F4", 0.5], ["G4", 0.5], ["A4", 0.5], ["F4", 2.5]]
      }
    ]
  },
  {
    id: "tera-ban-jaunga",
    title: "Tera Ban Jaunga",
    subtitle: "Kabir Singh • Romantic Promise",
    mood: "Forever yours",
    bpm: 70,
    bars: [
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["B4", 0.5], ["C5", 0.5], ["D5", 0.5], ["D5", 0.5], ["D5", 0.5], ["E5", 0.5], ["D5", 0.5], ["C5", 0.5]]
      },
      {
        chord: ["E3", "G3", "B3", "E4"],
        melody: [["B4", 1], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["C5", 0.5], ["C5", 0.5], ["D5", 0.5]]
      },
      {
        chord: ["C3", "E3", "G3", "C4"],
        melody: [["C5", 0.5], ["B4", 0.5], ["A4", 1], ["G4", 0.5], ["A4", 0.5], ["B4", 0.5], ["B4", 0.5]]
      },
      {
        chord: ["D3", "F#3", "A3", "D4"],
        melody: [["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["D5", 0.5], ["D5", 0.5], ["E5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5]]
      },
      {
        chord: ["E3", "G3", "B3", "E4"],
        melody: [["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1.5], ["G4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["C3", "E3", "G3", "C4"],
        melody: [["B4", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["D3", "F#3", "A3", "D4"],
        melody: [["G4", 1], ["B4", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1]]
      }
    ]
  },
  {
    id: "kal-ho-naa-ho",
    title: "Kal Ho Naa Ho",
    subtitle: "Heartfelt Midnight Piano Theme",
    mood: "Cherish every moment",
    bpm: 66,
    bars: [
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["C5", 0.5], ["B4", 0.5], ["C5", 1], ["G4", 1], ["C5", 0.5], ["B4", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["C5", 1], ["G4", 1], ["C5", 0.5], ["D5", 0.5], ["E5", 0.5], ["D5", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["E4", 0.5], ["F4", 0.5], ["G4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5]]
      },
      {
        chord: ["F3", "A3", "C4", "F4"],
        melody: [["D4", 0.5], ["E4", 0.5], ["F4", 0.5], ["E4", 0.5], ["D4", 0.5], ["C4", 1.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["E4", 0.5], ["F4", 0.5], ["G4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["D4", 0.5], ["E4", 0.5], ["F4", 0.5], ["E4", 0.5], ["D4", 0.5], ["C4", 1.5]]
      },
      {
        chord: ["A3", "C4", "E4", "A4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5]]
      },
      {
        chord: ["F3", "A3", "C4", "F4"],
        melody: [["A4", 1], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["A4", 0.5], ["G4", 1], ["-", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["E4", 0.5], ["D4", 0.5], ["C4", 2], ["-", 1]]
      }
    ]
  },
  {
    id: "kesariya",
    title: "Kesariya",
    subtitle: "Brahmastra • Soft Acoustic",
    mood: "Golden glow",
    bpm: 72,
    bars: [
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["G4", 0.5], ["A4", 0.5], ["C5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["E4", 0.5]]
      },
      {
        chord: ["A3", "C4", "E4", "A4"],
        melody: [["G4", 1.5], ["-", 0.5], ["G4", 0.5], ["A4", 0.5], ["C5", 0.5], ["C5", 0.5]]
      },
      {
        chord: ["F3", "A3", "C4", "F4"],
        melody: [["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1.5], ["-", 0.5]]
      },
      {
        chord: ["C3", "G3", "C4", "E4"],
        melody: [["E5", 0.5], ["D5", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["A4", 0.5], ["G4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["A3", "C4", "E4", "A4"],
        melody: [["C5", 0.5], ["B4", 1.5], ["-", 0.5], ["A4", 0.5], ["G4", 0.5], ["A4", 0.5]]
      },
      {
        chord: ["F3", "A3", "C4", "F4"],
        melody: [["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["E4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5]]
      },
      {
        chord: ["G3", "B3", "D4", "G4"],
        melody: [["E4", 0.5], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["C5", 1.5], ["-", 0.5]]
      }
    ]
  }
];

export const BOLLYWOOD_SONGS: BollywoodSongMeta[] = BOLLYWOOD_ARRANGEMENTS.map(
  ({ id, title, subtitle, mood }) => ({ id, title, subtitle, mood })
);

const BLUSH_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

class RomanticBollywoodSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private musicWarmFilter: BiquadFilterNode | null = null;
  private musicReverbSend: GainNode | null = null;
  private reverbBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timer: number | null = null;

  private songIndex = 0;
  private barIdx = 0;
  private noteIdx = 0;
  private cycleCount = 0;
  private autoCycle = true;

  private customAudioUrl = "";
  private customAudioTitle = "";
  private customAudioEl: HTMLAudioElement | null = null;

  private listeners = new Set<() => void>();

  public isMusicPlaying = false;
  public isMuted = false;

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public configure(opts: {
    songId?: BollywoodSongId;
    autoCycle?: boolean;
    customAudioUrl?: string;
    customAudioTitle?: string;
  }) {
    if (opts.songId) {
      const idx = BOLLYWOOD_ARRANGEMENTS.findIndex((s) => s.id === opts.songId);
      if (idx >= 0) this.songIndex = idx;
    }
    if (typeof opts.autoCycle === "boolean") {
      this.autoCycle = opts.autoCycle;
    }
    const nextUrl = (opts.customAudioUrl ?? "").trim();
    this.customAudioTitle = (opts.customAudioTitle ?? "").trim();
    if (nextUrl !== this.customAudioUrl) {
      this.teardownCustomAudio();
      this.customAudioUrl = nextUrl;
    }
    this.notify();
  }

  public isAutoCycleEnabled(): boolean {
    return this.autoCycle;
  }

  public setAutoCycle(enabled: boolean) {
    this.autoCycle = enabled;
    this.notify();
  }

  public getCurrentSong(): { id: BollywoodSongId | "custom"; title: string; subtitle: string; mood: string } {
    if (this.customAudioUrl) {
      return {
        id: "custom",
        title: this.customAudioTitle || "Our Song",
        subtitle: "Personal Bollywood Track",
        mood: "Custom love song"
      };
    }
    const s = BOLLYWOOD_ARRANGEMENTS[this.songIndex] ?? BOLLYWOOD_ARRANGEMENTS[0];
    return { id: s.id, title: s.title, subtitle: s.subtitle, mood: s.mood };
  }

  public setSong(songId: BollywoodSongId, restartIfPlaying = true): boolean {
    const idx = BOLLYWOOD_ARRANGEMENTS.findIndex((s) => s.id === songId);
    if (idx < 0) return false;

    const wasPlaying = this.isMusicPlaying;
    this.teardownCustomAudio();
    this.customAudioUrl = "";
    this.songIndex = idx;
    this.barIdx = 0;
    this.noteIdx = 0;
    this.cycleCount = 0;

    if (wasPlaying && restartIfPlaying) {
      this.clearMusicTimer();
      this.resetMusicBus();
      this.scheduleNextMelodyNote();
    } else if (!wasPlaying) {
      if (this.isMuted) this.setMuted(false);
      this.startMusic();
    }
    this.notify();
    return true;
  }

  public nextSong() {
    const nextIdx = (this.songIndex + 1) % BOLLYWOOD_ARRANGEMENTS.length;
    this.setSong(BOLLYWOOD_ARRANGEMENTS[nextIdx].id, true);
    return this.getCurrentSong();
  }

  private ensureContext(): AudioContext | null {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);

      // Warm felt-piano lowpass bus so background music stays cozy & never shrill
      this.musicWarmFilter = this.ctx.createBiquadFilter();
      this.musicWarmFilter.type = "lowpass";
      this.musicWarmFilter.frequency.value = 1250;
      this.musicWarmFilter.Q.value = 0.5;
      this.musicWarmFilter.connect(this.masterGain);

      // Dark, cozy hall reverb for soft romantic ambiance
      const delay = this.ctx.createDelay(1.2);
      delay.delayTime.value = 0.42;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.34;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 920;
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.38;

      this.reverbBus = this.ctx.createGain();
      this.reverbBus.connect(delay);
      delay.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delay);
      wetFilter.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.connectNewMusicBus();

      // Pre-build noise buffer for soft firework crackle
      const len = Math.floor(this.ctx.sampleRate * 0.65);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
      }
      this.noiseBuffer = buf;
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private connectNewMusicBus() {
    if (!this.ctx || !this.musicWarmFilter) return;
    const now = this.ctx.currentTime;
    const bus = this.ctx.createGain();
    bus.gain.setValueAtTime(1, now);
    bus.connect(this.musicWarmFilter);

    if (this.reverbBus) {
      const send = this.ctx.createGain();
      send.gain.setValueAtTime(0.45, now);
      bus.connect(send);
      send.connect(this.reverbBus);
      this.musicReverbSend = send;
    }
    this.musicBus = bus;
  }

  /**
   * Swap the musicBus node with a soft fade-out so pausing or switching songs
   * cleanly silences any already-scheduled bar chords without cutting off SFX.
   */
  private resetMusicBus() {
    if (!this.ctx || !this.musicWarmFilter) return;
    const prev = this.musicBus;
    const prevSend = this.musicReverbSend;
    const now = this.ctx.currentTime;
    if (prev) {
      prev.gain.setValueAtTime(prev.gain.value, now);
      prev.gain.linearRampToValueAtTime(0.0001, now + 0.06);
      window.setTimeout(() => {
        try {
          prev.disconnect();
          prevSend?.disconnect();
        } catch {
          // ignore already-disconnected node
        }
      }, 90);
    }
    this.connectNewMusicBus();
  }

  private clearMusicTimer() {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private teardownCustomAudio() {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = "";
      this.customAudioEl = null;
    }
  }

  public unlock() {
    this.ensureContext();
  }

  public async unlockAndResumeMusic(): Promise<void> {
    if (this.customAudioUrl && this.isMusicPlaying) {
      this.playCustomAudio();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (this.isMusicPlaying && !this.isMuted && ctx.state === "running" && this.timer === null) {
      this.scheduleNextMelodyNote();
    }
  }

  public setMuted(muted: boolean): boolean {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.06);
    }
    if (this.customAudioEl) {
      this.customAudioEl.muted = muted;
    }
    return this.isMuted;
  }

  public toggleMute(): boolean {
    return this.setMuted(!this.isMuted);
  }

  /**
   * Warm pure-sine ambient pad with slow breathing swell so harmony feels like a soft cloud.
   */
  private playVelvetPad(freqs: number[], durationSec: number) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;
    const now = this.ctx.currentTime;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.017, now + Math.min(1.2, durationSec * 0.35));
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.6);
    padGain.connect(this.musicBus);

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(padGain);
      osc.start(now);
      osc.stop(now + durationSec + 0.65);
    }
  }

  /**
   * Sparse, slow floating harp/piano accompaniment note (1 per beat, soft attack).
   */
  private playFloatingChordNote(freq: number, startTime: number, duration = 1.9) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.014, startTime + 0.055);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.musicBus);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  /**
   * Soothing felt-piano / warm acoustic key voice:
   * soft pillowy attack (no ping/click), pure sine warmth + subtle octave body.
   */
  private playSoothingFeltNote(freq: number, durationSec: number) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;
    const now = this.ctx.currentTime;
    const release = Math.max(0.95, durationSec * 1.45);

    const oscMain = this.ctx.createOscillator();
    const envMain = this.ctx.createGain();

    oscMain.type = "sine";
    oscMain.frequency.setValueAtTime(freq, now);

    envMain.gain.setValueAtTime(0.0001, now);
    envMain.gain.linearRampToValueAtTime(0.044, now + 0.048);
    envMain.gain.exponentialRampToValueAtTime(0.0001, now + release);

    oscMain.connect(envMain);
    envMain.connect(this.musicBus);

    oscMain.start(now);
    oscMain.stop(now + release + 0.08);

    // Subtle warm sub-octave body for acoustic felt-piano richness
    if (freq >= 250) {
      const oscBody = this.ctx.createOscillator();
      const envBody = this.ctx.createGain();
      oscBody.type = "sine";
      oscBody.frequency.setValueAtTime(freq * 0.5, now);
      envBody.gain.setValueAtTime(0.0001, now);
      envBody.gain.linearRampToValueAtTime(0.009, now + 0.06);
      envBody.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(1.4, release * 0.8));
      oscBody.connect(envBody);
      envBody.connect(this.musicBus);
      oscBody.start(now);
      oscBody.stop(now + Math.min(1.45, release * 0.85));
    }
  }

  private playHarpBellNote(freq: number, peak = 0.032, duration = 1.9, shimmer = false) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.setValueAtTime(shimmer ? 0.1 : 0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);

    gain.connect(this.masterGain);
    if (this.reverbBus) gain.connect(this.reverbBus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  private triggerBarAccompaniment(bar: SongBar, beatSec: number) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;
    const chordFreqs = bar.chord.map(noteToFreq);
    this.playVelvetPad(chordFreqs, beatSec * 4);

    // Slow, soothing 4-beat floating accompaniment (one gentle note per beat)
    const now = this.ctx.currentTime;
    chordFreqs.forEach((freq, beatIdx) => {
      this.playFloatingChordNote(freq, now + beatIdx * beatSec, beatSec * 2.1);
    });
  }

  private scheduleNextMelodyNote() {
    if (!this.isMusicPlaying) return;

    const song = BOLLYWOOD_ARRANGEMENTS[this.songIndex] ?? BOLLYWOOD_ARRANGEMENTS[0];
    const beatSec = 60 / song.bpm;
    const bar = song.bars[this.barIdx % song.bars.length];
    const [noteName, beats] = bar.melody[this.noteIdx];
    const stepMs = Math.max(100, Math.round(beats * beatSec * 1000));

    if (!this.isMuted && this.ctx && this.ctx.state === "running") {
      if (this.noteIdx === 0) {
        this.triggerBarAccompaniment(bar, beatSec);
      }
      if (noteName !== "-") {
        this.playSoothingFeltNote(noteToFreq(noteName), beats * beatSec);
      }
    }

    this.noteIdx += 1;
    if (this.noteIdx >= bar.melody.length) {
      this.noteIdx = 0;
      this.barIdx += 1;
      if (this.barIdx >= song.bars.length) {
        this.barIdx = 0;
        this.cycleCount += 1;
        if (this.autoCycle && this.cycleCount >= 2) {
          this.cycleCount = 0;
          this.songIndex = (this.songIndex + 1) % BOLLYWOOD_ARRANGEMENTS.length;
          this.notify();
        }
      }
    }

    this.timer = window.setTimeout(() => {
      this.scheduleNextMelodyNote();
    }, stepMs);
  }

  private playCustomAudio(): boolean {
    if (!this.customAudioUrl) return false;
    if (!this.customAudioEl) {
      const audio = new Audio(this.customAudioUrl);
      audio.loop = true;
      audio.volume = 0.65;
      audio.muted = this.isMuted;
      this.customAudioEl = audio;
    }
    this.customAudioEl.muted = this.isMuted;
    void this.customAudioEl.play().catch(() => {
      // Browser autoplay policy will allow play on first user gesture
    });
    return true;
  }

  public startMusic(): boolean {
    if (this.isMusicPlaying) return true;
    if (this.customAudioUrl) {
      this.isMusicPlaying = true;
      this.playCustomAudio();
      this.notify();
      return true;
    }
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isMusicPlaying = true;
    this.clearMusicTimer();
    this.resetMusicBus();
    this.scheduleNextMelodyNote();
    this.notify();
    return true;
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    this.clearMusicTimer();
    this.resetMusicBus();
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    this.notify();
  }

  public toggleMusic(): boolean {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    if (this.isMuted) this.setMuted(false);
    return this.startMusic();
  }

  /* ==========================================================
     INTERACTIVE ROMANTIC & NEW YEAR CELEBRATION SFX
     ========================================================== */

  public playBlushTap(stepIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const base = BLUSH_SCALE[stepIndex % BLUSH_SCALE.length];
    this.playHarpBellNote(base, 0.036, 1.4, true);
    window.setTimeout(() => {
      this.playHarpBellNote(base * 1.5, 0.018, 1.2, false);
    }, 95);
  }

  public playGrandCelebration() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    fanfare.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playHarpBellNote(freq, 0.036, 2.3, i >= 3);
      }, i * 95);
    });
  }

  public playFireworkLaunch() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.35);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.014, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playFireworkBurst(isHeart: boolean) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const bass = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(115, now);
    bass.frequency.exponentialRampToValueAtTime(42, now + 0.28);
    bassGain.gain.setValueAtTime(0.065, now);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    bass.connect(bassGain);
    bassGain.connect(this.masterGain);
    bass.start(now);
    bass.stop(now + 0.35);

    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isHeart ? 2400 : 1800, now);
      filter.Q.value = 0.8;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.036, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.masterGain);
      if (this.reverbBus) nGain.connect(this.reverbBus);
      noise.start(now);
      noise.stop(now + 0.5);
    }

    const sparkleNotes = isHeart ? [783.99, 987.77, 1174.66] : [880.0, 1174.66];
    sparkleNotes.forEach((f, idx) => {
      window.setTimeout(() => {
        this.playHarpBellNote(f, 0.018, 1.3, false);
      }, idx * 60);
    });
  }

  public playKeepsakeChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    this.playHarpBellNote(659.25, 0.03, 1.4, false);
    window.setTimeout(() => this.playHarpBellNote(987.77, 0.025, 1.6, true), 85);
  }

  public playLanternRelease() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    [392.0, 587.33, 783.99, 987.77].forEach((freq, i) => {
      window.setTimeout(() => this.playHarpBellNote(freq, 0.028, 2.2, true), i * 115);
    });
  }
}

export const soundEngine = new RomanticBollywoodSoundEngine();
