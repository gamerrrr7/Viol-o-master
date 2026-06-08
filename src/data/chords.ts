/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChordDetail } from '../types';

// Let's list chords from high-e (index 0) to low-E (index 5)
// e, B, G, D, A, E
export const INITIAL_CHORDS: ChordDetail[] = [
  {
    id: 'c-maior',
    name: 'C',
    category: 'maiores',
    explanation: 'Dedo 1 na 1ª casa da corda B. Dedo 2 na 2ª casa da corda D. Dedo 3 na 3ª casa da corda A. Abafe a 6ª corda.',
    audioNotes: [329.63, 261.63, 196.00, 146.8 * Math.pow(2, 2/12), 110.0 * Math.pow(2, 3/12), 0], // e, B, G, D, A, E. We will skip 'x' strings
    positions: [
      {
        frets: [0, 1, 0, 2, 3, 'x'],
        fingers: ['', 1, '', 2, 3, 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'd-maior',
    name: 'D',
    category: 'maiores',
    explanation: 'Dedo 1 na 2ª casa da corda G. Dedo 2 na 2ª casa da corda e-zinho. Dedo 3 na 3ª casa da corda B. Abafe as cordas A e E.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 3/12), 196.00 * Math.pow(2, 2/12), 146.83, 0, 0],
    positions: [
      {
        frets: [2, 3, 2, 0, 'x', 'x'],
        fingers: [2, 3, 1, '', 'x', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'e-maior',
    name: 'E',
    category: 'maiores',
    explanation: 'Dedo 1 na 1ª casa da corda G. Dedo 2 na 2ª casa da corda A. Dedo 3 na 2ª casa da corda D.',
    audioNotes: [329.63, 246.94, 196.00 * Math.pow(2, 1/12), 146.83 * Math.pow(2, 2/12), 110.00 * Math.pow(2, 2/12), 82.41],
    positions: [
      {
        frets: [0, 0, 1, 2, 2, 0],
        fingers: ['', '', 1, 3, 2, ''],
        startFret: 1
      }
    ]
  },
  {
    id: 'f-maior',
    name: 'F',
    category: 'maiores',
    explanation: 'Pestana na 1ª casa cobrindo todas as cordas. Dedo 2 na 2ª casa da corda G. Dedo 3 na 3ª casa da corda A. Dedo 4 na 3ª casa da corda D.',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 2/12), 146.83 * Math.pow(2, 3/12), 110.00 * Math.pow(2, 3/12), 82.41 * Math.pow(2, 1/12)],
    positions: [
      {
        frets: [1, 1, 2, 3, 3, 1],
        fingers: [1, 1, 2, 4, 3, 1],
        barre: 1,
        startFret: 1
      }
    ]
  },
  {
    id: 'g-maior',
    name: 'G',
    category: 'maiores',
    explanation: 'Dedo 1 na 2ª casa da corda A. Dedo 2 na 3ª casa da corda mi-zona (E). Dedo 3 na 3ª casa da corda e-zinho.',
    audioNotes: [329.63 * Math.pow(2, 3/12), 246.94, 196.00, 146.83, 110.00 * Math.pow(2, 2/12), 82.41 * Math.pow(2, 3/12)],
    positions: [
      {
        frets: [3, 0, 0, 0, 2, 3],
        fingers: [3, '', '', '', 1, 2],
        startFret: 1
      }
    ]
  },
  {
    id: 'a-maior',
    name: 'A',
    category: 'maiores',
    explanation: 'Dedo 1 na 2ª casa da corda D. Dedo 2 na 2ª casa da corda G. Dedo 3 na 2ª casa da corda B.',
    audioNotes: [329.63, 246.94 * Math.pow(2, 2/12), 196.00 * Math.pow(2, 2/12), 146.83 * Math.pow(2, 2/12), 110.00, 0],
    positions: [
      {
        frets: [0, 2, 2, 2, 0, 'x'],
        fingers: ['', 3, 2, 1, '', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'b-maior',
    name: 'B',
    category: 'maiores',
    explanation: 'Pestana na 2ª casa cobrindo da 5ª corda para baixo. Dedos 2, 3 e 4 na 4ª casa das cordas D, G e B, respectivamente.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 4/12), 196.00 * Math.pow(2, 4/12), 146.83 * Math.pow(2, 4/12), 110.00 * Math.pow(2, 2/12), 0],
    positions: [
      {
        frets: [2, 4, 4, 4, 2, 'x'],
        fingers: [1, 4, 3, 2, 1, 'x'],
        barre: 2,
        startFret: 2
      }
    ]
  },
  // Menores
  {
    id: 'c-menor',
    name: 'Cm',
    category: 'menores',
    explanation: 'Pestana na 3ª casa da 5ª corda para baixo. Dedo 2 na 4ª casa da corda B. Dedo 3 na 5ª casa da corda D. Dedo 4 na 5ª casa da corda G.',
    audioNotes: [329.63 * Math.pow(2, 3/12), 246.94 * Math.pow(2, 4/12), 196.00 * Math.pow(2, 5/12), 146.83 * Math.pow(2, 5/12), 110.00 * Math.pow(2, 3/12), 0],
    positions: [
      {
        frets: [3, 4, 5, 5, 3, 'x'],
        fingers: [1, 2, 4, 3, 1, 'x'],
        barre: 3,
        startFret: 3
      }
    ]
  },
  {
    id: 'd-menor',
    name: 'Dm',
    category: 'menores',
    explanation: 'Dedo 1 na 1ª casa da corda e-zinho. Dedo 2 na 2ª casa da corda G. Dedo 3 na 3ª casa da corda B. Abafe as cordas A e E.',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94 * Math.pow(2, 3/12), 196.00 * Math.pow(2, 2/12), 146.83, 0, 0],
    positions: [
      {
        frets: [1, 3, 2, 0, 'x', 'x'],
        fingers: [1, 3, 2, '', 'x', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'e-menor',
    name: 'Em',
    category: 'menores',
    explanation: 'Dedo 1 na 2ª casa da corda A. Dedo 2 na 2ª casa da corda D. Todas as outras cordas são tocadas soltas.',
    audioNotes: [329.63, 246.94, 196.00, 146.83 * Math.pow(2, 2/12), 110.0 * Math.pow(2, 2/12), 82.41],
    positions: [
      {
        frets: [0, 0, 0, 2, 2, 0],
        fingers: ['', '', '', 2, 1, ''],
        startFret: 1
      }
    ]
  },
  {
    id: 'f-menor',
    name: 'Fm',
    category: 'menores',
    explanation: 'Pestana completa na 1ª casa. Dedo 3 na 3ª casa da corda A. Dedo 4 na 3ª casa da corda D.',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 1/12), 146.83 * Math.pow(2, 3/12), 110.00 * Math.pow(2, 3/12), 82.41 * Math.pow(2, 1/12)],
    positions: [
      {
        frets: [1, 1, 1, 3, 3, 1],
        fingers: [1, 1, 1, 4, 3, 1],
        barre: 1,
        startFret: 1
      }
    ]
  },
  {
    id: 'g-menor',
    name: 'Gm',
    category: 'menores',
    explanation: 'Pestana completa na 3ª casa. Dedo 3 na 5ª casa da corda A. Dedo 4 na 5ª casa da corda D.',
    audioNotes: [329.63 * Math.pow(2, 3/12), 246.94 * Math.pow(2, 3/12), 196.00 * Math.pow(2, 3/12), 146.83 * Math.pow(2, 5/12), 110.00 * Math.pow(2, 5/12), 82.41 * Math.pow(2, 3/12)],
    positions: [
      {
        frets: [3, 3, 3, 5, 5, 3],
        fingers: [1, 1, 1, 4, 3, 1],
        barre: 3,
        startFret: 3
      }
    ]
  },
  {
    id: 'a-menor',
    name: 'Am',
    category: 'menores',
    explanation: 'Dedo 1 na 1ª casa da corda B. Dedo 2 na 2ª casa da corda D. Dedo 3 na 2ª casa da corda G. Abafe a 6ª corda.',
    audioNotes: [329.63, 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 2/12), 146.83 * Math.pow(2, 2/12), 110.00, 0],
    positions: [
      {
        frets: [0, 1, 2, 2, 0, 'x'],
        fingers: ['', 1, 3, 2, '', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'b-menor',
    name: 'Bm',
    category: 'menores',
    explanation: 'Pestana na 2ª casa cobrindo da 5ª corda para baixo. Dedo 2 na 3ª casa da corda B. Dedo 3 na 4ª casa da corda D. Dedo 4 na 4ª casa da corda G.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 3/12), 196.00 * Math.pow(2, 4/12), 146.83 * Math.pow(2, 4/12), 110.00 * Math.pow(2, 2/12), 0],
    positions: [
      {
        frets: [2, 3, 4, 4, 2, 'x'],
        fingers: [1, 2, 4, 3, 1, 'x'],
        barre: 2,
        startFret: 2
      }
    ]
  },
  // Sustenidos e Bemóis
  {
    id: 'c-sustenido-maior',
    name: 'C#',
    category: 'sustenidos',
    explanation: 'Pestana na 4ª casa cobrindo da 5ª corda para baixo. Dedos 2, 3 e 4 na 6ª casa das cordas D, G e B.',
    audioNotes: [329.63 * Math.pow(2, 4/12), 246.94 * Math.pow(2, 6/12), 196.00 * Math.pow(2, 6/12), 146.83 * Math.pow(2, 6/12), 110.00 * Math.pow(2, 4/12), 0],
    positions: [
      {
        frets: [4, 6, 6, 6, 4, 'x'],
        fingers: [1, 4, 3, 2, 1, 'x'],
        barre: 4,
        startFret: 4
      }
    ]
  },
  {
    id: 'f-sustenido-maior',
    name: 'F#',
    category: 'sustenidos',
    explanation: 'Pestana completa na 2ª casa. Dedo 2 na 3ª casa da corda G. Dedo 3 na 4ª casa da corda A. Dedo 4 na 4ª casa da corda D.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 2/12), 196.00 * Math.pow(2, 3/12), 146.83 * Math.pow(2, 4/12), 110.00 * Math.pow(2, 4/12), 82.41 * Math.pow(2, 2/12)],
    positions: [
      {
        frets: [2, 2, 3, 4, 4, 2],
        fingers: [1, 1, 2, 4, 3, 1],
        barre: 2,
        startFret: 2
      }
    ]
  },
  {
    id: 'g-sustenido-maior',
    name: 'G#',
    category: 'sustenidos',
    explanation: 'Pestana completa na 4ª casa. Dedo 2 na 5ª casa da corda G. Dedo 3 na 6ª casa da corda A. Dedo 4 na 6ª casa da corda D.',
    audioNotes: [329.63 * Math.pow(2, 4/12), 246.94 * Math.pow(2, 4/12), 196.00 * Math.pow(2, 5/12), 146.83 * Math.pow(2, 6/12), 110.00 * Math.pow(2, 6/12), 82.41 * Math.pow(2, 4/12)],
    positions: [
      {
        frets: [4, 4, 5, 6, 6, 4],
        fingers: [1, 1, 2, 4, 3, 1],
        barre: 4,
        startFret: 4
      }
    ]
  },
  {
    id: 'b-bemol-maior',
    name: 'Bb',
    category: 'bemois',
    explanation: 'Pestana na 1ª casa da 5ª corda para baixo. Dedos 2, 3 e 4 na 3ª casa das cordas D, G e B.',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94 * Math.pow(2, 3/12), 196.00 * Math.pow(2, 3/12), 146.83 * Math.pow(2, 3/12), 110.00 * Math.pow(2, 1/12), 0],
    positions: [
      {
        frets: [1, 3, 3, 3, 1, 'x'],
        fingers: [1, 4, 3, 2, 1, 'x'],
        barre: 1,
        startFret: 1
      }
    ]
  },
  {
    id: 'e-bemol-maior',
    name: 'Eb',
    category: 'bemois',
    explanation: 'Pestana na 6ª casa da 5ª corda para baixo. Dedos 2, 3 e 4 na 8ª casa das cordas D, G e B.',
    audioNotes: [329.63 * Math.pow(2, 6/12), 246.94 * Math.pow(2, 8/12), 196.00 * Math.pow(2, 8/12), 146.83 * Math.pow(2, 8/12), 110.00 * Math.pow(2, 6/12), 0],
    positions: [
      {
        frets: [6, 8, 8, 8, 6, 'x'],
        fingers: [1, 4, 3, 2, 1, 'x'],
        barre: 6,
        startFret: 6
      }
    ]
  },
  {
    id: 'a-bemol-maior',
    name: 'Ab',
    category: 'bemois',
    explanation: 'Pestana completa na 4ª casa. Dedo 2 na 5ª casa do G, Dedo 3 no 6º traste do A, Dedo 4 no 6º traste do D.',
    audioNotes: [329.63 * Math.pow(2, 4/12), 246.94 * Math.pow(2, 4/12), 196.00 * Math.pow(2, 5/12), 146.83 * Math.pow(2, 6/12), 110.00 * Math.pow(2, 6/12), 82.41 * Math.pow(2, 4/12)],
    positions: [
      {
        frets: [4, 4, 5, 6, 6, 4],
        fingers: [1, 1, 2, 4, 3, 1],
        barre: 4,
        startFret: 4
      }
    ]
  },
  // Sétimas
  {
    id: 'c-setima',
    name: 'C7',
    category: 'setimas',
    explanation: 'Como o C Maior básico, mas adicione o dedo 4 na 3ª casa da corda G.',
    audioNotes: [329.63, 261.63, 196.00 * Math.pow(2, 3/12), 146.8 * Math.pow(2, 2/12), 110.0 * Math.pow(2, 3/12), 0],
    positions: [
      {
        frets: [0, 1, 3, 2, 3, 'x'],
        fingers: ['', 1, 4, 2, 3, 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'd-setima',
    name: 'D7',
    category: 'setimas',
    explanation: 'Dedo 1 na 1ª casa da corda B. Dedo 2 na 2ª casa da corda G. Dedo 3 na 2ª casa da corda e-zinho.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 2/12), 146.83, 0, 0],
    positions: [
      {
        frets: [2, 1, 2, 0, 'x', 'x'],
        fingers: [3, 1, 2, '', 'x', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'e-setima',
    name: 'E7',
    category: 'setimas',
    explanation: 'Dedo 1 na 1ª casa da corda G. Dedo 2 na 2ª casa da corda A. Outras cordas soltas.',
    audioNotes: [329.63, 246.94, 196.00 * Math.pow(2, 1/12), 146.83, 110.00 * Math.pow(2, 2/12), 82.41],
    positions: [
      {
        frets: [0, 0, 1, 0, 2, 0],
        fingers: ['', '', 1, '', 2, ''],
        startFret: 1
      }
    ]
  },
  {
    id: 'g-setima',
    name: 'G7',
    category: 'setimas',
    explanation: 'Dedo 1 na 1ª casa da corda e-zinho. Dedo 2 na 2ª casa da corda A. Dedo 3 na 3ª casa da corda E.',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94, 196.00, 146.83, 110.00 * Math.pow(2, 2/12), 82.41 * Math.pow(2, 3/12)],
    positions: [
      {
        frets: [1, 0, 0, 0, 2, 3],
        fingers: [1, '', '', '', 2, 3],
        startFret: 1
      }
    ]
  },
  {
    id: 'a-setima',
    name: 'A7',
    category: 'setimas',
    explanation: 'Dedo 1 na 2ª casa da corda D. Dedo 2 na 2ª casa da corda B.',
    audioNotes: [329.63, 246.94 * Math.pow(2, 2/12), 196.00, 146.83 * Math.pow(2, 2/12), 110.00, 0],
    positions: [
      {
        frets: [0, 2, 0, 2, 0, 'x'],
        fingers: ['', 2, '', 1, '', 'x'],
        startFret: 1
      }
    ]
  },
  // Diminutos
  {
    id: 'c-diminuto',
    name: 'Cdim',
    category: 'diminutos',
    explanation: 'Dedo 1 na 1ª casa da corda D. Dedo 2 na 1ª casa da corda B. Dedo 3 na 2ª casa da corda G. Dedo 4 na 2ª casa da corda e.',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 2/12), 146.83 * Math.pow(2, 1/12), 0, 0],
    positions: [
      {
        frets: [2, 1, 2, 1, 'x', 'x'],
        fingers: [4, 1, 3, 2, 'x', 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'a-diminuto',
    name: 'Adim',
    category: 'diminutos',
    explanation: 'Dedo 1 na 1ª casa da corda D. Dedo 2 na 1ª casa da corda B. Dedo 3 na 2ª casa da corda G. Dedo 4 na 2ª casa da corda e (posição móvel).',
    audioNotes: [329.63 * Math.pow(2, 2/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 2/12), 146.83 * Math.pow(2, 1/12), 110.00, 0],
    positions: [
      {
        frets: [2, 1, 2, 1, 0, 'x'],
        fingers: [4, 2, 3, 1, '', 'x'],
        startFret: 1
      }
    ]
  },
  // Aumentados
  {
    id: 'c-aumentado',
    name: 'Caug',
    category: 'aumentados',
    explanation: 'Dedo 1 na 1ª casa da corda G (Sol#). Dedo 2 na 1ª casa da corda e-zinho. Dedo 3 na 2ª casa da corda D (Mi). Dedo 4 na 3ª casa da corda A (Dó).',
    audioNotes: [329.63 * Math.pow(2, 1/12), 246.94 * Math.pow(2, 1/12), 196.00 * Math.pow(2, 1/12), 146.83 * Math.pow(2, 2/12), 110.00 * Math.pow(2, 3/12), 0],
    positions: [
      {
        frets: [0, 1, 1, 2, 3, 'x'],
        fingers: ['', 1, 2, 3, 4, 'x'],
        startFret: 1
      }
    ]
  },
  {
    id: 'g-aumentado',
    name: 'Gaug',
    category: 'aumentados',
    explanation: 'Dedo 1 na 1ª casa da corda e-zinho (Fá# - abaixado ou Sol#). Dedo 2 na 2ª casa da corda A. Dedo 3 na 3ª casa da corda E.',
    audioNotes: [329.63 * Math.pow(2, 3/12), 246.94, 196.00, 146.83, 110.00 * Math.pow(2, 2/12), 82.41 * Math.pow(2, 3/12)],
    positions: [
      {
        frets: [3, 0, 0, 0, 2, 3],
        fingers: [4, '', '', '', 1, 2],
        startFret: 1
      }
    ]
  }
];
