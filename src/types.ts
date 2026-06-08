/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChordShape {
  frets: (number | 'x' | 'X')[]; // e.g. ['x', 3, 2, 0, 1, 0]
  fingers: (number | '' | 'x' | 'X')[]; // e.g. ['', 3, 2, '', 1, '']
  barre?: number; // base fret if barre
  startFret: number; // usually 1
}

export interface ChordDetail {
  id: string;
  name: string; // e.g., "C", "Am"
  category: 'maiores' | 'menores' | 'sustenidos' | 'bemois' | 'setimas' | 'diminutos' | 'aumentados';
  positions: ChordShape[];
  explanation: string;
  audioNotes: number[]; // Frequencies or MIDI note numbers to play
}

export interface ScaleDetail {
  id: string;
  name: string; // e.g., "C Maior"
  type: 'maiores' | 'menores' | 'pentatonicas' | 'blues';
  notes: string[]; // e.g. ["C", "D", "E", "F", "G", "A", "B"]
  intervals: string[]; // e.g. ["T", "2M", "3M", "4J", "5J", "6M", "7M"]
  fretboardPattern: number[][]; // 6 rows (strings 1 to 6), 13 columns (frets 0 to 12)
  theory: string;
}

export interface SongDetail {
  id: string;
  name: string;
  artist: string;
  genre: 'Rock' | 'Pop' | 'MPB' | 'Sertanejo' | 'Reggae' | 'Gospel';
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  lyrics: string; // Lyrics with embedded chords like [C] or [G]
  originalKey: string;
  isCustom?: boolean;
}

export interface UserStudyHistory {
  id: string;
  action: string; // "Estudou Acorde C", "Praticou Escala Maior", "Visualizou Cifra"
  timestamp: string;
  details?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  plan: 'Gratuito' | 'Premium';
  createdAt: string;
  completedLessons: string[]; // e.g. lesson IDs or chord IDs
  favoriteChords: string[];
  favoriteScales: string[];
  favoriteSongs: string[];
  studyHistory: UserStudyHistory[];
  xp: number;
}

export interface AppStatistics {
  totalUsers: number;
  totalSongs: number;
  totalChords: number;
  totalScales: number;
  activeUsersToday: number;
  viewsByPage: {
    home: number;
    chords: number;
    scales: number;
    songs: number;
    tuner: number;
  };
}
