/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { playChordSound } from '../utils/audio';
import { Search, Volume2, Bookmark, BookmarkCheck, GraduationCap, CheckCircle } from 'lucide-react';
import { ChordDetail } from '../types';

export default function Acordes() {
  const {
    chords,
    currentUser,
    toggleFavoriteChord,
    markLessonComplete,
    addStudyHistory,
    incrementPageView
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedChord, setSelectedChord] = useState<ChordDetail | null>(null);

  useEffect(() => {
    incrementPageView('chords');
  }, []);

  // Filter chords based on category tabs & search query
  const filteredChords = chords.filter(c => {
    const matchesCategory = selectedCategory === 'todos' || c.category === selectedCategory;
    const matchesQuery = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // Set first chord as default if none selected or if selected one is filtered out
  useEffect(() => {
    if (filteredChords.length > 0) {
      if (!selectedChord || !filteredChords.some(fc => fc.id === selectedChord.id)) {
        setSelectedChord(filteredChords[0]);
      }
    } else {
      setSelectedChord(null);
    }
  }, [selectedCategory, searchQuery, chords]);

  const handlePlayChord = (c: ChordDetail) => {
    playChordSound(c.audioNotes);
    addStudyHistory(`Ouviu som do acorde ${c.name}`);
  };

  const handleToggleFavorite = (c: ChordDetail) => {
    toggleFavoriteChord(c.id);
  };

  const handleLessonComplete = (c: ChordDetail) => {
    markLessonComplete(c.id, `Acorde ${c.name}`);
  };

  const isFavorited = (chordId: string) => {
    return currentUser?.favoriteChords.includes(chordId) || false;
  };

  const isCompleted = (chordId: string) => {
    return currentUser?.completedLessons.includes(chordId) || false;
  };

  // HTML IDs for testing and automation
  return (
    <div className="max-w-7xl mx-auto py-6 px-4" id="secao-acordes">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-sans tracking-tight text-white">Dicionário de Acordes de Violão</h2>
        <p className="text-neutral-400 mt-2 max-w-xl mx-auto text-sm">
          Aprenda o posicionamento correto de cada acorde, de forma visual, com guias de dedilhado e áudios de violão acústico realísticos.
        </p>
      </div>

      {/* Main layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar chords select & filters (cols: 4) */}
        <div className="lg:col-span-4 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-4 shadow-xl">
          {/* Search */}
          <div className="relative mb-4">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="search-chords-input"
              type="text"
              placeholder="Pesquisar acorde... (ex: C, Am, G7)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
            />
          </div>

          {/* Categories Tab list */}
          <div className="mb-4">
            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Categorias</label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'todos', label: 'Todos' },
                { id: 'maiores', label: 'Maiores' },
                { id: 'menores', label: 'Menores' },
                { id: 'setimas', label: 'Sétimas' },
                { id: 'sustenidos', label: 'Sustenidos' },
                { id: 'bemois', label: 'Bemóis' },
                { id: 'diminutos', label: 'Diminutos' },
                { id: 'aumentados', label: 'Aumentados' }
              ].map(cat => (
                <button
                  id={`tab-chord-cat-${cat.id}`}
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#FF7A00] border-[#FF7A00] text-black font-semibold'
                      : 'bg-[#111111] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Resultados ({filteredChords.length})</label>
          {/* Scrollable chords list */}
          <div className="max-h-[380px] overflow-y-auto pr-1 space-y-1">
            {filteredChords.length > 0 ? (
              filteredChords.map(c => {
                const isFav = isFavorited(c.id);
                const isComp = isCompleted(c.id);
                return (
                  <button
                    id={`btn-select-chord-${c.id}`}
                    key={c.id}
                    onClick={() => setSelectedChord(c)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedChord?.id === c.id
                        ? 'bg-[#1D1107] border-[#FF7A00] text-[#FF7A00]'
                        : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono font-bold text-lg">{c.name}</span>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-500">
                        {c.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isComp && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                      {isFav && <Bookmark className="w-4 h-4 text-[#FF7A00] fill-[#FF7A00]" />}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-neutral-500 text-xs">
                Nenhum acorde encontrado para a pesquisa.
              </div>
            )}
          </div>
        </div>

        {/* Selected chord detail editor panel (cols: 8) */}
        <div className="lg:col-span-8 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl relative min-h-[450px]">
          {selectedChord ? (
            <div id={`detail-chord-${selectedChord.id}`} className="h-full flex flex-col justify-between">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-neutral-800 pb-4 mb-6">
                <div>
                  <h3 className="text-4xl font-extrabold font-sans text-white tracking-tight flex items-center gap-2">
                    {selectedChord.name}
                    <span className="text-sm font-mono font-normal uppercase text-[#FF7A00] bg-[#FF7A00]/10 px-2.5 py-1 rounded-full border border-[#FF7A00]/20">
                      Acorde {selectedChord.category}
                    </span>
                  </h3>
                  <p className="text-neutral-400 text-sm mt-1">Dicionário Violão Master</p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Favorite button */}
                  <button
                    id={`btn-fav-chord-${selectedChord.id}`}
                    onClick={() => handleToggleFavorite(selectedChord)}
                    className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                      isFavorited(selectedChord.id)
                        ? 'bg-[#FF7A00]/10 border-[#FF7A00] text-[#FF7A00]'
                        : 'bg-[#111111] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                    title={isFavorited(selectedChord.id) ? 'Remover dos favoritos' : 'Favoritar acorde'}
                  >
                    {isFavorited(selectedChord.id) ? (
                      <BookmarkCheck className="w-5 h-5" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>

                  {/* Mark learned button */}
                  <button
                    id={`btn-complete-chord-${selectedChord.id}`}
                    onClick={() => handleLessonComplete(selectedChord)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium border text-xs transition-colors cursor-pointer ${
                      isCompleted(selectedChord.id)
                        ? 'bg-[#1b3c21] border-[#10b981]/30 text-emerald-400'
                        : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    {isCompleted(selectedChord.id) ? 'Domado! (Repetir)' : 'Marcar como Estudado'}
                  </button>

                  {/* Play sound CTA */}
                  <button
                    id={`btn-play-chord-${selectedChord.id}`}
                    onClick={() => handlePlayChord(selectedChord)}
                    className="flex items-center gap-1.5 bg-[#FF7A00] hover:bg-[#e06c00] text-black px-4 py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer shadow-lg shadow-[#FF7A00]/10"
                  >
                    <Volume2 className="w-4 h-4" /> Ouvir Acorde
                  </button>
                </div>
              </div>

              {/* Body Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
                {/* Visual Vector Chord Diagram */}
                <div className="flex flex-col items-center justify-center p-4 bg-[#171717] rounded-xl border border-neutral-800/60 shadow-inner">
                  <span className="text-xs font-mono text-neutral-600 block mb-6">DIAGRAMA VETORIAL DE ACORDE</span>
                  
                  {/* Fretboard Canvas */}
                  <div className="relative w-48 h-64 border-l border-r border-[#FF7A00]/10">
                    {/* Horizontal Fret Lines (typically 5 frets) */}
                    {[1, 2, 3, 4, 5].map((fret) => (
                      <div
                        key={fret}
                        className="absolute left-0 right-0 border-b border-neutral-700"
                        style={{ top: `${(fret - 1) * 20 + 15}%` }}
                      >
                        {/* Fret label */}
                        {fret === 1 && (
                          <span className="absolute -left-6 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-500 uppercase">
                            casa {selectedChord.positions[0]?.startFret || 1}
                          </span>
                        )}
                      </div>
                    ))}

                    {/* Thick line for Nut if startFret is 1 */}
                    {(selectedChord.positions[0]?.startFret || 1) === 1 && (
                      <div className="absolute top-[14%] left-0 right-0 h-1.5 bg-neutral-300 rounded-sm"></div>
                    )}

                    {/* Vertical String Lines (6 strings) */}
                    {[1, 2, 3, 4, 5, 6].map((stNum) => (
                      <div
                        key={stNum}
                        className="absolute top-[15%] bottom-[5%] bg-neutral-600"
                        style={{ 
                          left: `${(stNum - 1) * 19 + 2.5}%`,
                          width: `${1 + (6 - stNum) * 0.4}px` // thickens low strings
                        }}
                      ></div>
                    ))}

                    {/* Open/Mute string labels top */}
                    <div className="absolute top-1 left-0 right-0 flex justify-between px-0.5 text-xs font-mono text-neutral-600 font-bold">
                      {/* String index mapping from e (thin string) to E (thick string) */}
                      {selectedChord.positions[0]?.frets.map((val, idx) => (
                        <div
                          key={idx}
                          className="w-4 text-center"
                          style={{ marginLeft: idx === 0 ? '0' : '2%' }}
                        >
                          {val === 'x' || val === 'X' ? (
                            <span className="text-red-500 font-bold text-[10px]">X</span>
                          ) : val === 0 ? (
                            <span className="text-emerald-500 font-bold text-[10px]">O</span>
                          ) : (
                            <span className="opacity-0">.</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Fret Marker circles based on positions */}
                    {selectedChord.positions[0]?.frets.map((fretVal, stringIdx) => {
                      if (typeof fretVal === 'number' && fretVal > 0) {
                        const startFret = selectedChord.positions[0].startFret || 1;
                        // Calculate relative fret index inside the diagram layout (0 to 4)
                        const relativeFret = fretVal - startFret;
                        const topPercent = 15 + relativeFret * 20 + 10; // offset inside the fret compartment
                        const leftPercent = stringIdx * 19 + 2.5;
                        const finger = selectedChord.positions[0].fingers[stringIdx] || '';

                        return (
                          <div
                            key={stringIdx}
                            className="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#FF7A00] text-black text-xs font-bold flex items-center justify-center border-2 border-white shadow-md shadow-[#FF7A00]/20"
                            style={{ 
                              top: `${topPercent}%`, 
                              left: `${leftPercent}%` 
                            }}
                            title={`Dedo ${finger} no traste ${fretVal}`}
                          >
                            {finger}
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Stave string labels beneath the board */}
                  <div className="w-full flex justify-between px-2.5 mt-4 text-[10px] font-mono text-neutral-500 font-bold border-t border-neutral-800/60 pt-2 text-center">
                    <div>1ª<span className="text-[#FF7A00] font-sans ml-0.5">e</span></div>
                    <div>2ª<span className="text-neutral-400 font-sans ml-0.5">B</span></div>
                    <div>3ª<span className="text-[#FF7A00] font-sans ml-0.5">G</span></div>
                    <div>4ª<span className="text-neutral-400 font-sans ml-0.5">D</span></div>
                    <div>5ª<span className="text-[#FF7A00] font-sans ml-0.5">A</span></div>
                    <div>6ª<span className="text-neutral-400 font-sans ml-0.5">E</span></div>
                  </div>
                </div>

                {/* Text Explanation & Positioning Tabs (cols: 1) */}
                <div className="space-y-4">
                  <div className="bg-[#111111]/60 p-4 rounded-xl border border-neutral-800/40">
                    <h4 className="text-xs font-mono text-[#FF7A00] uppercase tracking-wider mb-2">Instruções de Posicionamento</h4>
                    <p className="text-neutral-300 text-sm leading-relaxed">{selectedChord.explanation}</p>
                  </div>

                  {/* Tab representation display (Cifra/Tab layout) */}
                  <div className="bg-[#111111] p-4 rounded-xl border border-neutral-800 font-mono text-xs">
                    <h4 className="text-[10px] text-neutral-500 uppercase tracking-widest block mb-3 font-sans">Representação em Cifra/Tab</h4>
                    <div className="space-y-1 text-neutral-300">
                      {/* Read backwards: e on top, E on bottom */}
                      {['e', 'B', 'G', 'D', 'A', 'E'].map((letter, index) => {
                        const fretVal = selectedChord.positions[0]?.frets[index];
                        const displayVal = fretVal === 'x' || fretVal === 'X' ? 'X' : fretVal;
                        return (
                          <div key={letter} className="flex gap-2">
                            <span className="w-4 text-right text-[#FF7A00] font-sans font-bold">{letter}|</span>
                            <span className="text-neutral-500">--</span>
                            <span className="bg-[#1E1E1E] px-1.5 py-0.5 text-white font-bold rounded">{displayVal}</span>
                            <span className="text-neutral-500">--</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary of notes involved */}
                  <div className="bg-[#111111]/40 px-4 py-3 rounded-xl border border-neutral-800/40 flex justify-between items-center text-xs">
                    <span className="text-neutral-400">Pestana?</span>
                    <span className="font-bold text-white uppercase font-mono">
                      {selectedChord.positions[0]?.barre ? `Sim (casa ${selectedChord.positions[0].barre})` : 'Não'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center text-neutral-500 text-sm">
              Nenhum acorde selecionado.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
