/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { playChordSound } from '../utils/audio';
import { Search, Heart, SlidersHorizontal, ArrowUpRight, ChevronRight, Play, Eye, BookOpen, Volume2, ArrowUpDown, ChevronDown } from 'lucide-react';
import { SongDetail, ChordDetail } from '../types';

const CHROMATIC_SCALE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function Cifras() {
  const {
    songs,
    chords,
    currentUser,
    toggleFavoriteSong,
    markLessonComplete,
    addStudyHistory,
    incrementPageView
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('todos');
  const [selectedSong, setSelectedSong] = useState<SongDetail | null>(null);
  const [transposeOffset, setTransposeOffset] = useState<number>(0);
  const [scrollSpeed, setScrollSpeed] = useState<number>(0); // 0 = stopped, 1-3 speeds
  const [activeTabHoverChord, setActiveTabHoverChord] = useState<ChordDetail | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<any | null>(null);

  useEffect(() => {
    incrementPageView('songs');
  }, []);

  // Filter songs
  const filteredSongs = songs.filter(s => {
    const matchesGenre = selectedGenre === 'todos' || s.genre === selectedGenre;
    const matchesDiff = selectedDifficulty === 'todos' || s.difficulty === selectedDifficulty;
    const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGenre && matchesDiff && matchesQuery;
  });

  // Set default
  useEffect(() => {
    if (filteredSongs.length > 0) {
      if (!selectedSong || !filteredSongs.some(fs => fs.id === selectedSong.id)) {
        setSelectedSong(filteredSongs[0]);
        setTransposeOffset(0);
        setScrollSpeed(0);
      }
    } else {
      setSelectedSong(null);
    }
  }, [selectedGenre, selectedDifficulty, searchQuery, songs]);

  // Handle auto scroll
  useEffect(() => {
    if (scrollSpeed > 0 && containerRef.current) {
      timerRef.current = setInterval(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop += scrollSpeed * 0.5;
        }
      }, 30);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [scrollSpeed]);

  const handleSelectSong = (song: SongDetail) => {
    setSelectedSong(song);
    setTransposeOffset(0);
    setScrollSpeed(0);
    addStudyHistory(`Abriu a cifra da música: ${song.name}`);
  };

  const handleToggleFavorite = (song: SongDetail) => {
    toggleFavoriteSong(song.id);
  };

  const handleMarkComplete = (song: SongDetail) => {
    markLessonComplete(song.id, `${song.name} (${song.artist})`);
  };

  const isFavorited = (songId: string) => {
    return currentUser?.favoriteSongs.includes(songId) || false;
  };

  const isCompleted = (songId: string) => {
    return currentUser?.completedLessons.includes(songId) || false;
  };

  // Chord Transposition Helper
  const transposeChord = (chordStr: string, offset: number): string => {
    if (offset === 0) return chordStr;
    
    // Find chords root note
    // Look for matching roots: e.g. C#, B, etc. Match root first
    const match = chordStr.match(/^([A-G]#?|Bb|Db|Eb|Gb|Ab)(.*)$/);
    if (!match) return chordStr;

    let root = match[1];
    const modifier = match[2];

    // Standardize note enarmonics to chromatic scale matching
    if (root === 'Bb') root = 'A#';
    if (root === 'Db') root = 'C#';
    if (root === 'Eb') root = 'D#';
    if (root === 'Gb') root = 'F#';
    if (root === 'Ab') root = 'G#';

    const index = CHROMATIC_SCALE.indexOf(root);
    if (index === -1) return chordStr;

    // Shift
    let shiftedIdx = (index + offset) % 12;
    if (shiftedIdx < 0) shiftedIdx += 12;

    return CHROMATIC_SCALE[shiftedIdx] + modifier;
  };

  // Extract all chords present in the song lyrics as bracket variables [C]
  const extractSongChords = (lyrics: string): string[] => {
    const list: string[] = [];
    const regex = /\[(.*?)\]/g;
    let match;
    while ((match = regex.exec(lyrics)) !== null) {
      if (!list.includes(match[1])) {
        list.push(match[1]);
      }
    }
    return list;
  };

  const renderTransposeLyrics = (lyrics: string) => {
    // Process lyrics row by row for elegant double spacing render
    const rows = lyrics.split('\n');

    return rows.map((row, rIdx) => {
      // If row is empty, just render empty divider
      if (row.trim() === '') return <div key={rIdx} className="h-4"></div>;

      // Check if it has chords template like [C]
      if (row.includes('[')) {
        // Build lyrics with matching chords offset aligned!
        // We will separate the row segments
        const segments: { type: 'chord' | 'text'; val: string }[] = [];
        let cur = '';
        let inside = false;

        for (let i = 0; i < row.length; i++) {
          const char = row[i];
          if (char === '[') {
            if (cur) {
              segments.push({ type: 'text', val: cur });
              cur = '';
            }
            inside = true;
          } else if (char === ']') {
            segments.push({ type: 'chord', val: cur });
            cur = '';
            inside = false;
          } else {
            cur += char;
          }
        }
        if (cur) {
          segments.push({ type: 'text', val: cur });
        }

        // Render aligned
        return (
          <div key={rIdx} className="flex flex-wrap items-end py-1 leading-none font-mono">
            {segments.map((seg, sIdx) => {
              if (seg.type === 'chord') {
                const transposed = transposeChord(seg.val, transposeOffset);
                const matchingChord = chords.find(c => c.name.toLowerCase() === transposed.toLowerCase() || c.name.toLowerCase() === seg.val.toLowerCase());

                return (
                  <span 
                    key={sIdx} 
                    onClick={() => {
                      if (matchingChord) {
                        setActiveTabHoverChord(matchingChord);
                        playChordSound(matchingChord.audioNotes);
                      }
                    }}
                    className="mr-1 text-[#FF7A00] font-black cursor-pointer hover:bg-neutral-800 px-1 py-0.5 rounded transition-all select-none border-b border-dashed border-[#FF7A00]/50"
                    title="Clique para ver o diagrama & ouvir som"
                  >
                    {transposed}
                  </span>
                );
              } else {
                return (
                  <span key={sIdx} className="text-neutral-300 mr-2 whitespace-pre text-sm select-text">
                    {seg.val}
                  </span>
                );
              }
            })}
          </div>
        );
      } else {
        return (
          <div key={rIdx} className="text-neutral-400 py-1 text-sm font-sans select-text">
            {row}
          </div>
        );
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4" id="secao-cifras">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-sans tracking-tight text-white">Reptório de Músicas & Cifras</h2>
        <p className="text-neutral-400 mt-2 max-w-xl mx-auto text-sm">
          Acesse centenas de cifras completas com transpositor de tom, acelerador de auto-rolagem e diagramas de acordes interativos que surgem com um clique.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar directory (cols: 4) */}
        <div className="lg:col-span-4 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between">
          <div>
            {/* Search inputs */}
            <div className="relative mb-4">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="search-songs-input"
                type="text"
                placeholder="Pesquisar música ou artista..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
              />
            </div>

            {/* Filter selectors row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {/* Genre Filter */}
              <div>
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Gênero</label>
                <div className="relative">
                  <select
                    id="select-songs-genre"
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 hover:border-neutral-700 text-neutral-300 py-1.5 px-2.5 text-xs rounded-lg outline-none cursor-pointer appearance-none"
                  >
                    <option value="todos">Todos Gêneros</option>
                    <option value="Rock">Rock</option>
                    <option value="Pop">Pop</option>
                    <option value="MPB">MPB</option>
                    <option value="Sertanejo">Sertanejo</option>
                    <option value="Reggae">Reggae</option>
                    <option value="Gospel">Gospel</option>
                  </select>
                </div>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Dificuldade</label>
                <div className="relative">
                  <select
                    id="select-songs-diff"
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 hover:border-neutral-700 text-neutral-300 py-1.5 px-2.5 text-xs rounded-lg outline-none cursor-pointer appearance-none"
                  >
                    <option value="todos">Todas</option>
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                  </select>
                </div>
              </div>
            </div>

            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Repertório ({filteredSongs.length})</label>
            {/* Scrollable song cards */}
            <div className="max-h-[380px] overflow-y-auto pr-1 space-y-1">
              {filteredSongs.length > 0 ? (
                filteredSongs.map(s => {
                  const isFav = isFavorited(s.id);
                  const isComp = isCompleted(s.id);
                  return (
                    <button
                      id={`btn-select-song-${s.id}`}
                      key={s.id}
                      onClick={() => handleSelectSong(s)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedSong?.id === s.id
                          ? 'bg-[#1D1107] border-[#FF7A00] text-[#FF7A00]'
                          : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-white font-sans">{s.name}</div>
                        <div className="text-[10px] font-mono text-neutral-500 mt-0.5">
                          {s.artist} • <span className="text-[#FF7A00]">{s.genre}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                          s.difficulty === 'Iniciante' ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/60' :
                          s.difficulty === 'Intermediário' ? 'bg-amber-950/50 text-amber-400 border border-amber-900/60' :
                          'bg-red-950/50 text-red-400 border border-red-900/60'
                        }`}>
                          {s.difficulty}
                        </span>
                        {isComp && <span className="text-emerald-500 font-bold text-xs" title="Completo">✓</span>}
                        {isFav && <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="py-8 text-center text-neutral-500 text-xs">
                  Nenhuma música encontrada com os filtros selecionados.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Selected cifra sheet & controls (cols: 8) */}
        <div className="lg:col-span-8 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl relative min-h-[500px] flex flex-col justify-between">
          {selectedSong ? (
            <div id={`detail-song-${selectedSong.id}`} className="space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-neutral-800 pb-4">
                <div>
                  <h3 className="text-3xl font-extrabold font-sans text-white tracking-tight">
                    {selectedSong.name}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">
                    Por <strong className="text-neutral-200">{selectedSong.artist}</strong> • canção de <strong className="text-[#FF7A00]">{selectedSong.genre}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Favorite toggle */}
                  <button
                    id={`btn-fav-song-${selectedSong.id}`}
                    onClick={() => handleToggleFavorite(selectedSong)}
                    className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                      isFavorited(selectedSong.id)
                        ? 'bg-red-950/30 border-red-800 text-red-500'
                        : 'bg-[#111111] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorited(selectedSong.id) ? 'fill-red-500' : ''}`} />
                  </button>

                  {/* Complete check */}
                  <button
                    id={`btn-complete-song-${selectedSong.id}`}
                    onClick={() => handleMarkComplete(selectedSong)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium border text-xs transition-colors cursor-pointer ${
                      isCompleted(selectedSong.id)
                        ? 'bg-[#1b3c21] border-[#10b981]/30 text-emerald-400'
                        : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    {isCompleted(selectedSong.id) ? 'Aprazível! (Praticada)' : 'Marcar Praticada'}
                  </button>
                </div>
              </div>

              {/* Utility controller bar (Transpose & Autoscroll) */}
              <div className="bg-[#111111]/80 rounded-xl p-3.5 border border-neutral-800 flex flex-wrap gap-4 items-center justify-between text-xs font-mono">
                {/* Tone Transposer */}
                <div className="flex items-center gap-2">
                  <span className="text-neutral-500">Tom Original: <strong className="text-white bg-neutral-800 px-1.5 py-0.5 rounded">{selectedSong.originalKey}</strong></span>
                  <div className="h-4 w-[1px] bg-neutral-800"></div>
                  <span className="text-neutral-400">Transposição:</span>
                  <div className="flex items-center bg-[#171717] rounded-lg border border-neutral-800 p-0.5">
                    <button
                      id="btn-transpose-down"
                      onClick={() => setTransposeOffset(prev => prev - 1)}
                      className="px-2 py-1 text-[#FF7A00] font-black hover:bg-neutral-800 rounded min-w-[24px] cursor-pointer"
                    >
                      -1
                    </button>
                    <span className="px-2.5 font-bold text-white min-w-[32px] text-center">
                      {transposeOffset > 0 ? `+${transposeOffset}` : transposeOffset}
                    </span>
                    <button
                      id="btn-transpose-up"
                      onClick={() => setTransposeOffset(prev => prev + 1)}
                      className="px-2 py-1 text-[#FF7A00] font-black hover:bg-neutral-800 rounded min-w-[24px] cursor-pointer"
                    >
                      +1
                    </button>
                  </div>
                  {transposeOffset !== 0 && (
                    <button
                      id="btn-transpose-reset"
                      onClick={() => setTransposeOffset(0)}
                      className="text-neutral-500 hover:text-white underline cursor-pointer"
                    >
                      Restaurar
                    </button>
                  )}
                </div>

                {/* Autoscroller speed */}
                <div className="flex items-center gap-2">
                  <span className="text-neutral-400">Rolagem Automática:</span>
                  <div className="flex bg-[#171717] rounded-lg border border-neutral-800 p-0.5">
                    {[0, 1, 2, 3].map((speed) => (
                      <button
                        id={`btn-scroll-speed-${speed}`}
                        key={speed}
                        onClick={() => setScrollSpeed(speed)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors ${
                          scrollSpeed === speed
                            ? 'bg-[#FF7A00] text-black'
                            : 'text-neutral-500 hover:text-neutral-300'
                        }`}
                      >
                        {speed === 0 ? 'Parar' : `Vel-${speed}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Layout Content wrapper (Lyrics sheet + Side chords helper) */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Main sheet scroll window (cols: 3) */}
                <div className="md:col-span-3">
                  <div 
                    ref={containerRef}
                    className="bg-[#111111] p-6 rounded-2xl border border-neutral-800/80 max-h-[480px] overflow-y-auto font-mono scroll-smooth shadow-inner"
                  >
                    {renderTransposeLyrics(selectedSong.lyrics)}
                  </div>
                  <p className="text-[10px] text-neutral-500 mt-2 font-mono text-center">
                    Clique nos nomes laranjas acima para ver as posições e ouvir os acordes individuais!
                  </p>
                </div>

                {/* Right utility info pane about involved chords (cols: 1) */}
                <div className="space-y-4">
                  <div className="bg-[#111111]/40 p-3.5 rounded-xl border border-neutral-800/60">
                    <h4 className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2.5">Acordes Usados</h4>
                    <div className="flex flex-wrap gap-2">
                      {extractSongChords(selectedSong.lyrics).map((ch, idx) => {
                        const transposedCh = transposeChord(ch, transposeOffset);
                        const existsInDb = chords.find(c => c.name.toLowerCase() === transposedCh.toLowerCase() || c.name.toLowerCase() === ch.toLowerCase());

                        return (
                          <button
                            id={`btn-song-chord-quick-${idx}`}
                            key={idx}
                            onClick={() => {
                              if (existsInDb) {
                                setActiveTabHoverChord(existsInDb);
                                playChordSound(existsInDb.audioNotes);
                              }
                            }}
                            className={`px-2 py-1.5 rounded-lg border text-xs font-mono font-bold cursor-pointer transition-colors ${
                              activeTabHoverChord?.name === transposedCh
                                ? 'bg-[#FF7A00] border-[#FF7A00] text-black'
                                : 'bg-[#1E1E1E] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                            }`}
                          >
                            {transposedCh}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mini-diagram interactive display */}
                  {activeTabHoverChord ? (
                    <div className="bg-[#171717] p-3 rounded-xl border border-neutral-800/80 flex flex-col items-center">
                      <div className="flex justify-between w-full items-center mb-2.5 px-0.5">
                        <span className="font-bold text-xs text-white">{activeTabHoverChord.name}</span>
                        <button
                          onClick={() => playChordSound(activeTabHoverChord.audioNotes)}
                          className="text-neutral-500 hover:text-white"
                          title="Tocar acorde"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#FF7A00]" />
                        </button>
                      </div>

                      {/* Micro guitar tab diagram preview */}
                      <div className="text-[10px] font-mono text-neutral-400 space-y-0.5 bg-[#111111] p-2 rounded border border-neutral-800 w-full">
                        {['e', 'B', 'G', 'D', 'A', 'E'].map((letter, idx) => (
                          <div key={letter} className="flex justify-between">
                            <span>{letter}|</span>
                            <span className="text-[#FF7A00] font-bold">
                              {activeTabHoverChord.positions[0]?.frets[idx] === 'x' ? 'X' : activeTabHoverChord.positions[0]?.frets[idx]}
                            </span>
                          </div>
                        ))}
                      </div>
                      <span className="text-[9px] text-[#FF7A00]/70 text-center block mt-2">Dedicado: {activeTabHoverChord.positions[0]?.fingers.join(' ')}</span>
                    </div>
                  ) : (
                    <div className="bg-[#111111]/30 p-4 rounded-xl border border-dashed border-neutral-800/60 text-center text-xs text-neutral-500">
                      Toque em um acorde para ver o dedilhado aqui.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center text-neutral-500 text-sm">
              Nenhuma cifra selecionada.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
