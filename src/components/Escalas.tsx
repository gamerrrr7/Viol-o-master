/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SCALE_NOTES_MAP_FRETBOARD, noteMatches } from '../data/scales';
import { Search, Info, HelpCircle, Bookmark, BookmarkCheck, GraduationCap, Check } from 'lucide-react';
import { ScaleDetail } from '../types';

export default function Escalas() {
  const {
    scales,
    currentUser,
    toggleFavoriteScale,
    markLessonComplete,
    addStudyHistory,
    incrementPageView
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('todos');
  const [selectedScale, setSelectedScale] = useState<ScaleDetail | null>(null);
  const [viewMode, setViewMode] = useState<'notes' | 'positions'>('notes'); // view notes or fret markers

  useEffect(() => {
    incrementPageView('scales');
  }, []);

  // Filter scales
  const filteredScales = scales.filter(s => {
    const matchesType = selectedType === 'todos' || s.type === selectedType;
    const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.theory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  // Set default
  useEffect(() => {
    if (filteredScales.length > 0) {
      if (!selectedScale || !filteredScales.some(fs => fs.id === selectedScale.id)) {
        setSelectedScale(filteredScales[0]);
      }
    } else {
      setSelectedScale(null);
    }
  }, [selectedType, searchQuery, scales]);

  const handleLessonComplete = (s: ScaleDetail) => {
    markLessonComplete(s.id, `Escala ${s.name}`);
  };

  const isFavorited = (scaleId: string) => {
    return currentUser?.favoriteScales.includes(scaleId) || false;
  };

  const isCompleted = (scaleId: string) => {
    return currentUser?.completedLessons.includes(scaleId) || false;
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4" id="secao-escalas">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-sans tracking-tight text-white">Mapeamento de Escalas no Braço</h2>
        <p className="text-neutral-400 mt-2 max-w-xl mx-auto text-sm">
          Domine o braço do violão mapeando visualmente as notas de escalas maiores, menores, pentatônicas e de blues por toda a extensão da escala.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar filters (cols: 4) */}
        <div className="lg:col-span-4 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-4 shadow-xl">
          {/* Search */}
          <div className="relative mb-4">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="search-scales-input"
              type="text"
              placeholder="Pesquisar escala... (ex: Pentatônica, Blues)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
            />
          </div>

          {/* Type filters */}
          <div className="mb-4">
            <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">Tipos de Escala</label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'todos', label: 'Todos' },
                { id: 'maiores', label: 'Maiores' },
                { id: 'menores', label: 'Menores' },
                { id: 'pentatonicas', label: 'Pentatônicas' },
                { id: 'blues', label: 'Blues' }
              ].map(type => (
                <button
                  id={`tab-scale-type-${type.id}`}
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    selectedType === type.id
                      ? 'bg-[#FF7A00] border-[#FF7A00] text-black font-semibold'
                      : 'bg-[#111111] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Escalas Disponíveis ({filteredScales.length})</label>
          {/* Scales List */}
          <div className="max-h-[380px] overflow-y-auto pr-1 space-y-1">
            {filteredScales.length > 0 ? (
              filteredScales.map(s => {
                const isFav = isFavorited(s.id);
                const isComp = isCompleted(s.id);
                return (
                  <button
                    id={`btn-select-scale-${s.id}`}
                    key={s.id}
                    onClick={() => setSelectedScale(s)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedScale?.id === s.id
                        ? 'bg-[#1D1107] border-[#FF7A00] text-[#FF7A00]'
                        : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm text-white font-sans">{s.name}</div>
                      <div className="text-[10px] uppercase font-mono text-neutral-500">
                        {s.type} • {s.notes.length} notas
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isComp && <Check className="w-4 h-4 text-emerald-500" />}
                      {isFav && <Bookmark className="w-4 h-4 text-[#FF7A00] fill-[#FF7A00]" />}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-neutral-500 text-xs">
                Nenhuma escala encontrada.
              </div>
            )}
          </div>
        </div>

        {/* Scaled display detail panel (cols: 8) */}
        <div className="lg:col-span-8 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl relative flex flex-col justify-between">
          {selectedScale ? (
            <div id={`detail-scale-${selectedScale.id}`} className="space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-neutral-800 pb-4">
                <div>
                  <h3 className="text-3xl font-extrabold font-sans text-white tracking-tight">
                    {selectedScale.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-xs font-mono font-medium uppercase text-[#FF7A00] bg-[#FF7A00]/10 px-2 py-0.5 rounded border border-[#FF7A00]/20">
                      Escala {selectedScale.type}
                    </span>
                    {selectedScale.notes.map((note, index) => (
                      <span key={index} className="text-xs font-mono text-neutral-300 bg-neutral-800 px-2.5 py-0.5 rounded font-bold">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Favorite button */}
                  <button
                    id={`btn-fav-scale-${selectedScale.id}`}
                    onClick={() => toggleFavoriteScale(selectedScale.id)}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                      isFavorited(selectedScale.id)
                        ? 'bg-[#FF7A00]/10 border-[#FF7A00] text-[#FF7A00]'
                        : 'bg-[#111111] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    {isFavorited(selectedScale.id) ? (
                      <BookmarkCheck className="w-5 h-5 animate-pulse-slow" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>

                  {/* Mark learned button */}
                  <button
                    id={`btn-complete-scale-${selectedScale.id}`}
                    onClick={() => handleLessonComplete(selectedScale)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-medium border text-xs transition-colors cursor-pointer ${
                      isCompleted(selectedScale.id)
                        ? 'bg-[#1b3c21] border-[#10b981]/30 text-emerald-400'
                        : 'bg-[#111111] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    {isCompleted(selectedScale.id) ? 'Completo!' : 'Feito'}
                  </button>
                </div>
              </div>

              {/* Theoretical lesson summary card */}
              <div className="bg-[#111111]/60 p-4 rounded-xl border border-neutral-800/60 leading-relaxed text-sm text-neutral-300">
                <h4 className="text-xs font-mono text-[#FF7A00] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Info className="w-4 h-4" /> Sobre esta Escala & Uso Prático
                </h4>
                <p>{selectedScale.theory}</p>
              </div>

              {/* GUITAR FRETBOARD INTERACTIVE DISPLAY */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-mono text-[#FF7A00] uppercase tracking-widest">MAPA INTERATIVO DO BRAÇO (ATÉ A 12ª CASA)</span>
                  <div className="flex bg-[#111111] p-1 rounded-lg border border-neutral-800 text-xs">
                    <button
                      id="btn-scale-view-notes"
                      onClick={() => setViewMode('notes')}
                      className={`px-2 py-1 rounded cursor-pointer transition-colors ${viewMode === 'notes' ? 'bg-[#FF7A00] text-black font-bold' : 'text-neutral-400'}`}
                    >
                      Notas
                    </button>
                    <button
                      id="btn-scale-view-positions"
                      onClick={() => setViewMode('positions')}
                      className={`px-2 py-1 rounded cursor-pointer transition-colors ${viewMode === 'positions' ? 'bg-[#FF7A00] text-black font-bold' : 'text-neutral-400'}`}
                    >
                      Destaques
                    </button>
                  </div>
                </div>

                {/* Horizontal scrollable neck */}
                <div className="overflow-x-auto bg-[#171717] border border-neutral-800 rounded-xl p-4 shadow-inner">
                  <div className="min-w-[800px] relative pb-8">
                    {/* Fret indices (Tuning counts) */}
                    <div className="flex mb-2 text-center text-[10px] font-mono text-[#FF7A00] font-bold">
                      <div className="w-[60px] text-left text-neutral-500">CORDA</div>
                      <div className="w-[60px]">0 (Solta)</div>
                      {Array.from({ length: 12 }).map((_, fIndex) => (
                        <div key={fIndex} className="flex-1">
                          Casa {fIndex + 1}
                          {/* Dot markers on 3, 5, 7, 9, 12 */}
                          {[3, 5, 7, 9, 12].includes(fIndex + 1) && (
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-neutral-600 ml-1"></span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Fretboard strings neck layout */}
                    <div className="space-y-4 relative">
                      {/* Strings from 1 (thin, top) to 6 (thick, bottom) */}
                      {SCALE_NOTES_MAP_FRETBOARD.map((stringNotes, stringIdx) => {
                        const stringNum = stringIdx + 1;
                        const stringLabel = ['e', 'B', 'G', 'D', 'A', 'E'][stringIdx];

                        return (
                          <div key={stringIdx} className="flex items-center relative h-8">
                            {/* String Label Indicator */}
                            <div className="w-[60px] font-mono text-xs text-neutral-400 flex items-center gap-2">
                              <span className="text-[10px] text-neutral-600 block">{stringNum}ª</span>
                              <span className="font-bold text-[#FF7A00] text-sm">{stringLabel}</span>
                            </div>

                            {/* Open fret string note */}
                            <div className="w-[60px] flex justify-center items-center relative z-10">
                              {/* Open string line */}
                              <div className="absolute left-[30px] right-0 h-0.5 bg-neutral-700"></div>
                              
                              {/* Circle badge if note is on scale */}
                              {noteMatches(stringNotes[0], selectedScale.notes) ? (
                                <div className="w-7 h-7 rounded-full bg-[#FF7A00] hover:scale-115 transition-transform text-black flex items-center justify-center font-bold text-xs ring-2 ring-white z-20 shadow cursor-pointer">
                                  {viewMode === 'notes' ? stringNotes[0] : '●'}
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full bg-[#111111] border border-neutral-800 text-neutral-500 text-[10px] flex items-center justify-center z-10 font-mono">
                                  {stringNotes[0]}
                                </div>
                              )}
                            </div>

                            {/* Remaining 12 Frets */}
                            {stringNotes.slice(1).map((note, fretIdx) => {
                              const fretNum = fretIdx + 1;
                              const isScaleNote = noteMatches(note, selectedScale.notes);

                              return (
                                <div key={fretIdx} className="flex-1 flex justify-center items-center relative h-full">
                                  {/* Fret Wire line separator */}
                                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-neutral-800 border-r border-[#FF7A00]/20"></div>
                                  
                                  {/* Core String Line */}
                                  <div className="absolute left-0 right-0 h-[1.5px] bg-[#3A3A3A] hover:bg-[#FF7A00]/30 transition-colors z-[1]"></div>

                                  {/* Interactive node */}
                                  {isScaleNote ? (
                                    <div 
                                      className={`w-7 h-7 rounded-full text-xs font-bold font-mono text-black flex items-center justify-center transition-transform hover:scale-125 cursor-pointer z-10 shadow-lg ${
                                        selectedScale.notes[0] === note 
                                          ? 'bg-[#FF7A00] ring-4 ring-white shadow-orange-500/20' 
                                          : 'bg-amber-100 ring-2 ring-[#FF7A00] text-black'
                                      }`}
                                      title={`Nota da Escala: ${note} (Traste ${fretNum})`}
                                    >
                                      {viewMode === 'notes' ? note : '●'}
                                    </div>
                                  ) : (
                                    <span className="text-[9px] font-mono text-neutral-700 opacity-0 hover:opacity-100 transition-opacity bg-[#111111] px-1 rounded z-10">
                                      {note}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Subtitle / Legend */}
                <div className="bg-[#111111]/40 px-3 py-2 rounded-lg border border-neutral-800/40 mt-3 flex justify-between items-center text-xs text-neutral-500">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#FF7A00]"></span> Nota Tônica (Raiz)</span>
                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-100 border border-[#FF7A00]"></span> Notas de Apoio da Escala</span>
                  </div>
                  <span>Dica: Pase o mouse sobre o braço para revelar as notas ocultas.</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center text-neutral-500 text-sm">
              Nenhuma escala selecionada.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
