/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, Music, Eye, Plus, Trash2, Edit2, ShieldCheck, 
  BarChart3, Settings, BookOpen, Key, AlertTriangle, Check, RefreshCw
} from 'lucide-react';
import { SongDetail, ChordDetail, ScaleDetail, UserProfile } from '../types';

export default function AdminPanel() {
  const {
    currentUser,
    users,
    songs,
    chords,
    scales,
    statistics,
    adminAddSong,
    adminUpdateSong,
    adminDeleteSong,
    adminAddChord,
    adminDeleteChord,
    adminAddScale,
    adminDeleteScale,
    adminDeleteUser,
    adminUpdateUserRole,
    addStudyHistory
  } = useApp();

  // Selected administrative sub-tab
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<'stats' | 'songs' | 'chords' | 'scales' | 'users'>('stats');

  // Forms states
  const [songForm, setSongForm] = useState<Omit<SongDetail, 'id'>>({
    name: '',
    artist: '',
    genre: 'Rock',
    difficulty: 'Iniciante',
    lyrics: '',
    originalKey: 'G'
  });

  const [chordForm, setChordForm] = useState<Omit<ChordDetail, 'id'>>({
    name: '',
    category: 'maiores',
    positions: [{ frets: [0, 0, 0, 0, 0, 0], fingers: ['', '', '', '', '', ''], startFret: 1 }],
    explanation: '',
    audioNotes: [261.63, 196.0, 146.8, 110.0, 82.41, 0]
  });

  const [scaleForm, setScaleForm] = useState<Omit<ScaleDetail, 'id'>>({
    name: '',
    type: 'maiores',
    notes: [],
    intervals: [],
    theory: '',
    fretboardPattern: []
  });

  // Scale temp notes inputs
  const [tempScaleNotes, setTempScaleNotes] = useState('');

  // Editing state placeholders
  const [editingSongId, setEditingSongId] = useState<string | null>(null);

  // Status logs
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Auth gate check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-12 px-4" id="secao-admin-unauthorized">
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-8 shadow-2xl text-center relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-650"></div>
          <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-bold text-white mb-2">Acesso Restrito ao Administrador</h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            O Painel Administrativo do "Violão Master" é exclusivo para contas qualificadas com prerrogativas de sistema (role: admin).
          </p>

          <div className="bg-[#111111] p-4 rounded-xl border border-neutral-800 text-xs text-neutral-400 mb-6 text-left space-y-2">
            <p><strong>Como testar este painel?</strong></p>
            <p>1. Vá na aba "Área do Usuário".</p>
            <p>2. Clique em <strong>"Conta do Administrador"</strong> nos atalhos e faça o login instantâneo.</p>
            <p>3. Ou promova sua conta de teste atual se tornando um admin com o botão abaixo!</p>
          </div>

          {currentUser ? (
            <button
              id="btn-admin-promote-self"
              onClick={() => {
                adminUpdateUserRole(currentUser.id, 'admin');
                addStudyHistory('Se promoveu a administrador para fins de demonstração');
              }}
              className="bg-[#FF7A00] hover:bg-[#e06c00] text-black font-bold py-3 px-6 rounded-xl text-sm cursor-pointer transition-colors inline-flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Promover-me a Administrador
            </button>
          ) : (
            <p className="text-xs text-neutral-500 italic pb-2">Por favor, faça logon com um usuário para poder se promover temporariamente.</p>
          )}
        </div>
      </div>
    );
  }

  // Handle forms submit
  const handleAddSongSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!songForm.name || !songForm.artist || !songForm.lyrics) {
      alert('Preencha os campos obrigatórios!');
      return;
    }

    if (editingSongId) {
      adminUpdateSong(editingSongId, songForm);
      setStatusMsg(`Música "${songForm.name}" atualizada com sucesso!`);
      setEditingSongId(null);
    } else {
      adminAddSong(songForm);
      setStatusMsg(`Música "${songForm.name}" cadastrada com sucesso!`);
    }

    // Reset Form
    setSongForm({
      name: '',
      artist: '',
      genre: 'Rock',
      difficulty: 'Iniciante',
      lyrics: '',
      originalKey: 'G'
    });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleEditSong = (s: SongDetail) => {
    setEditingSongId(s.id);
    setSongForm({
      name: s.name,
      artist: s.artist,
      genre: s.genre,
      difficulty: s.difficulty,
      lyrics: s.lyrics,
      originalKey: s.originalKey
    });
    setActiveAdminSubTab('songs');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleDeleteSong = (id: string, sname: string) => {
    if (confirm(`Excluir permanentemente a música "${sname}"?`)) {
      adminDeleteSong(id);
      setStatusMsg(`Música excluída!`);
      setTimeout(() => setStatusMsg(null), 2500);
    }
  };

  const handleAddChordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!chordForm.name || !chordForm.explanation) return;
    adminAddChord(chordForm);
    setStatusMsg(`Acorde "${chordForm.name}" cadastrado!`);
    setChordForm({
      name: '',
      category: 'maiores',
      positions: [{ frets: [0, 0, 0, 0, 0, 0], fingers: ['', '', '', '', '', ''], startFret: 1 }],
      explanation: '',
      audioNotes: [261.63, 196.0, 146.8, 110.0, 82.41, 0]
    });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleAddScaleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!scaleForm.name || !scaleForm.theory || !tempScaleNotes) return;
    const parsedNotes = tempScaleNotes.split(',').map(n => n.trim().toUpperCase());
    adminAddScale({
      ...scaleForm,
      notes: parsedNotes
    });
    setStatusMsg(`Escala "${scaleForm.name}" cadastrada!`);
    setScaleForm({
      name: '',
      type: 'maiores',
      notes: [],
      intervals: [],
      theory: '',
      fretboardPattern: []
    });
    setTempScaleNotes('');
    setTimeout(() => setStatusMsg(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4" id="secao-painel-admin">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-800 pb-6 mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <Settings className="text-[#FF7A00] w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} /> Painel Administrativo Violão Master
          </h2>
          <p className="text-neutral-400 mt-1 text-sm">
            Console global de coordenação e cadastramento de recursos educacionais do sistema.
          </p>
        </div>

        {/* Administration navigation subtabs selector */}
        <div className="flex flex-wrap gap-1 bg-[#111111] border border-neutral-800 p-1 rounded-xl">
          {[
            { id: 'stats', label: 'Estatísticas', icon: BarChart3 },
            { id: 'songs', label: 'Cifras/Músicas', icon: Music },
            { id: 'chords', label: 'Acordes', icon: BookOpen },
            { id: 'scales', label: 'Escalas', icon: Key },
            { id: 'users', label: 'Usuários', icon: Users }
          ].map(sb => {
            const Icon = sb.icon;
            return (
              <button
                id={`btn-admin-subtab-${sb.id}`}
                key={sb.id}
                onClick={() => setActiveAdminSubTab(sb.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeAdminSubTab === sb.id 
                    ? 'bg-[#FF7A00] text-black font-extrabold' 
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {sb.label}
              </button>
            );
          })}
        </div>
      </div>

      {statusMsg && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-900 text-emerald-400 text-sm flex items-center gap-2 font-mono">
          <Check className="w-5 h-5 flex-shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* SUB-PANEL: SITE STATISTICS */}
      {activeAdminSubTab === 'stats' && (
        <div className="space-y-8" id="admin-subtab-panel-stats">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Contas de Alunos</span>
              <span className="text-3xl font-black text-white block mt-1.5">{users.length}</span>
              <span className="text-[10px] text-emerald-400 font-mono mt-1 block">✓ Cadastrados localmente</span>
            </div>

            <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Total de Cifras</span>
              <span className="text-3xl font-black text-white block mt-1.5">{songs.length}</span>
              <span className="text-[10px] text-[#FF7A00] font-mono mt-1 block">✓ {songs.filter(s => s.isCustom).length} inseridas no painel</span>
            </div>

            <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block font-mono">Acordes Mapeados</span>
              <span className="text-3xl font-black text-white block mt-1.5">{chords.length}</span>
              <span className="text-[10px] text-neutral-500 mt-1 block">Dicionário estruturado</span>
            </div>

            <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Uso Simultâneo</span>
              <span className="text-3xl font-black text-emerald-400 block mt-1.5">● {statistics.activeUsersToday}</span>
              <span className="text-[10px] text-neutral-500 font-mono mt-1 block">Alunos ativos no dia</span>
            </div>
          </div>

          {/* Page views visualization layout */}
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold font-sans text-neutral-200 mb-6 flex items-center gap-2">
              <BarChart3 className="text-[#FF7A00] w-5 h-5" /> Audiência da Plataforma (Visualização de Páginas)
            </h3>

            <div className="space-y-4">
              {[
                { label: 'Página Inicial', key: 'home', views: statistics.viewsByPage.home },
                { label: 'Dicionário de Acordes', key: 'chords', views: statistics.viewsByPage.chords },
                { label: 'Tabela de Escalas', key: 'scales', views: statistics.viewsByPage.scales },
                { label: 'Repertório de Cifras', key: 'songs', views: statistics.viewsByPage.songs },
                { label: 'Afinador Online por Mic', key: 'tuner', views: statistics.viewsByPage.tuner }
              ].map(item => {
                // Calculate scale bar width percentage
                const max = Math.max(...(Object.values(statistics.viewsByPage) as number[]));
                const pct = max > 0 ? (item.views / max) * 100 : 0;

                return (
                  <div key={item.key} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-neutral-300">{item.label}</span>
                      <span className="font-mono text-white font-bold">{item.views} visualizações</span>
                    </div>
                    <div className="w-full h-3 bg-[#111111] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FF7A00] to-amber-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PANEL: MANAGE SONGS */}
      {activeAdminSubTab === 'songs' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="admin-subtab-panel-songs">
          {/* Creation Form */}
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold font-sans text-neutral-200 border-b border-neutral-800 pb-3 flex items-center gap-2">
              <Plus className="text-[#FF7A00]" /> {editingSongId ? 'Editar Cifra Cadastrada' : 'Adicionar Nova Música'}
            </h3>

            <form onSubmit={handleAddSongSubmit} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-500 block mb-1">TITULO DA MÚSICA *</label>
                  <input
                    id="input-admin-song-name"
                    type="text"
                    required
                    placeholder="Ex: Tempo Perdido"
                    value={songForm.name}
                    onChange={(e) => setSongForm({ ...songForm, name: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] p-2.5 rounded-lg text-white font-sans outline-none"
                  />
                </div>

                <div>
                  <label className="text-neutral-500 block mb-1">ARTISTA / BANDA *</label>
                  <input
                    id="input-admin-song-artist"
                    type="text"
                    required
                    placeholder="Ex: Legião Urbana"
                    value={songForm.artist}
                    onChange={(e) => setSongForm({ ...songForm, artist: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] p-2.5 rounded-lg text-white font-sans outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-neutral-500 block mb-1">GÊNERO</label>
                  <select
                    id="select-admin-song-genre"
                    value={songForm.genre}
                    onChange={(e) => setSongForm({ ...songForm, genre: e.target.value as any })}
                    className="w-full bg-[#111111] border border-neutral-800 p-2 text-white rounded-lg outline-none cursor-pointer"
                  >
                    <option value="Rock">Rock</option>
                    <option value="Pop">Pop</option>
                    <option value="MPB">MPB</option>
                    <option value="Sertanejo">Sertanejo</option>
                    <option value="Reggae">Reggae</option>
                    <option value="Gospel">Gospel</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-500 block mb-1">DIFICULDADE</label>
                  <select
                    id="select-admin-song-diff"
                    value={songForm.difficulty}
                    onChange={(e) => setSongForm({ ...songForm, difficulty: e.target.value as any })}
                    className="w-full bg-[#111111] border border-neutral-800 p-2 text-white rounded-lg outline-none cursor-pointer"
                  >
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-500 block mb-1">TOM ORIGINAL</label>
                  <input
                    id="input-admin-song-key"
                    type="text"
                    placeholder="C, Am, G"
                    value={songForm.originalKey}
                    onChange={(e) => setSongForm({ ...songForm, originalKey: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] p-2 rounded-lg text-white font-sans outline-none text-center"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-500 block mb-1">LETRA COM ACORDES EM COLCHETES *</label>
                <span className="text-[9px] text-neutral-600 mb-1.5 block leading-normal">
                  Insira as acordes entre colchetes exatamente acima ou antes das sílabas. Exemplo: <strong className="text-[#FF7A00]">[C]</strong> Quando [G] oiei a terra...
                </span>
                <textarea
                  id="textarea-admin-song-lyrics"
                  required
                  rows={8}
                  placeholder="DIGITE A LETRA COM ACORDES NO FORMATO:
[C] Hoje é o [G] dia de...
[D] Você entender..."
                  value={songForm.lyrics}
                  onChange={(e) => setSongForm({ ...songForm, lyrics: e.target.value })}
                  className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] p-3 rounded-lg text-white outline-none font-mono text-xs leading-relaxed"
                ></textarea>
              </div>

              <div className="flex gap-2">
                <button
                  id="btn-admin-song-save"
                  type="submit"
                  className="flex-1 bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold py-3 rounded-xl transition-colors text-sm cursor-pointer"
                >
                  {editingSongId ? 'Salvar Edições' : 'Cadastrar Cifra'}
                </button>
                {editingSongId && (
                  <button
                    onClick={() => {
                      setEditingSongId(null);
                      setSongForm({ name: '', artist: '', genre: 'Rock', difficulty: 'Iniciante', lyrics: '', originalKey: 'G' });
                    }}
                    className="bg-neutral-850 hover:bg-neutral-800 text-neutral-300 px-4 py-2 text-xs rounded-xl"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Directory deletion and management view list */}
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold font-sans text-neutral-200 border-b border-neutral-800 pb-3">Repertório Cadastrado ({songs.length})</h3>
            <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
              {songs.map(song => (
                <div key={song.id} className="flex justify-between items-center p-3.5 bg-[#111111] border border-neutral-800 rounded-xl hover:border-neutral-700 transition-all gap-4">
                  <div>
                    <strong className="text-sm text-white font-sans font-bold block">{song.name}</strong>
                    <span className="text-[10px] font-mono text-neutral-500 mt-0.5 block">{song.artist} • <span className="text-[#FF7A00] font-sans font-bold">{song.genre}</span> • {song.difficulty}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      id={`btn-admin-song-edit-${song.id}`}
                      onClick={() => handleEditSong(song)}
                      className="p-2 border border-neutral-800 bg-[#1E1E1E] rounded-lg hover:border-[#FF7A00] hover:text-[#FF7A00] transition-colors cursor-pointer"
                      title="Editar cifra"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id={`btn-admin-song-del-${song.id}`}
                      onClick={() => handleDeleteSong(song.id, song.name)}
                      className="p-2 border border-neutral-800 bg-[#1E1E1E] rounded-lg hover:border-red-500 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                      title="Deletar permanentemente"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PANEL: MANAGE CHORDS */}
      {activeAdminSubTab === 'chords' && (
        <div className="max-w-2xl mx-auto bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl" id="admin-subtab-panel-chords">
          <h3 className="text-xl font-bold font-sans text-neutral-200 border-b border-neutral-800 pb-3 mb-4 flex items-center gap-2">
            <Plus className="text-[#FF7A00]" /> Cadastrar Novo Acorde
          </h3>

          <form onSubmit={handleAddChordSubmit} className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-neutral-500 block mb-1">NOME DO ACORDE * (EX: AM7, C#9)</label>
                <input
                  id="input-admin-chord-name"
                  type="text"
                  required
                  placeholder="EX: Cmaj7"
                  value={chordForm.name}
                  onChange={(e) => setChordForm({ ...chordForm, name: e.target.value })}
                  className="w-full bg-[#111111] border border-neutral-800 p-2.5 rounded-lg text-white font-sans font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-neutral-500 block mb-1">CATEGORIA *</label>
                <select
                  id="select-admin-chord-cat"
                  value={chordForm.category}
                  onChange={(e) => setChordForm({ ...chordForm, category: e.target.value as any })}
                  className="w-full bg-[#111111] border border-neutral-800 p-2.5 text-white rounded-lg cursor-pointer text-sm"
                >
                  <option value="maiores">Maiores</option>
                  <option value="menores">Menores</option>
                  <option value="sustenidos">Sustenidos</option>
                  <option value="bemois">Bemóis</option>
                  <option value="setimas">Sétimas</option>
                  <option value="diminutos">Diminutos</option>
                  <option value="aumentados">Aumentados</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-neutral-500 block mb-1">EXPLICAÇÃO PRÁTICA DETALHADA *</label>
              <textarea
                id="textarea-admin-chord-exp"
                required
                rows={3}
                placeholder="Dedo 1 na casa X... abafe a corda..."
                value={chordForm.explanation}
                onChange={(e) => setChordForm({ ...chordForm, explanation: e.target.value })}
                className="w-full bg-[#111111] border border-neutral-800 p-2.5 rounded-lg text-white font-sans outline-none"
              ></textarea>
            </div>

            <button
              id="btn-admin-chord-save"
              type="submit"
              className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold py-3 rounded-xl transition-colors text-sm cursor-pointer"
            >
              Adicionar Acorde ao Banco de Dados
            </button>
          </form>
        </div>
      )}

      {/* SUB-PANEL: MANAGE SCALES */}
      {activeAdminSubTab === 'scales' && (
        <div className="max-w-2xl mx-auto bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl" id="admin-subtab-panel-scales">
          <h3 className="text-xl font-bold font-sans text-neutral-200 border-b border-neutral-800 pb-3 mb-4 flex items-center gap-2">
            <Plus className="text-[#FF7A00]" /> Cadastrar Nova Escala Harmonizada
          </h3>

          <form onSubmit={handleAddScaleSubmit} className="space-y-4 text-xs font-mono">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-neutral-500 block mb-1">NOME DA ESCALA *</label>
                <input
                  id="input-admin-scale-name"
                  type="text"
                  required
                  placeholder="EX: Sol Menor Pentatônica"
                  value={scaleForm.name}
                  onChange={(e) => setScaleForm({ ...scaleForm, name: e.target.value })}
                  className="w-full bg-[#111111] border border-neutral-800 p-2.5 rounded-lg text-white font-sans font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-neutral-500 block mb-1">TIPO *</label>
                <select
                  id="select-admin-scale-type"
                  value={scaleForm.type}
                  onChange={(e) => setScaleForm({ ...scaleForm, type: e.target.value as any })}
                  className="w-full bg-[#111111] border border-neutral-800 p-2.5 text-white rounded-lg cursor-pointer text-sm"
                >
                  <option value="maiores">Maiores</option>
                  <option value="menores">Menores</option>
                  <option value="pentatonicas">Pentatônicas</option>
                  <option value="blues">Blues</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-neutral-500 block mb-1">NOTAS DA ESCALA * (SEPARADAS POR VÍRGULA)</label>
              <input
                id="input-admin-scale-notes"
                type="text"
                required
                placeholder="Ex: G, A, Bb, C, D, Eb, F"
                value={tempScaleNotes}
                onChange={(e) => setTempScaleNotes(e.target.value)}
                className="w-full bg-[#111111] border border-neutral-800 p-2.5 rounded-lg text-[#FF7A00] font-sans font-bold text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-neutral-500 block mb-1">EXPLICAÇÃO PRÁTICA & TEORIA DA ESCALA *</label>
              <textarea
                id="textarea-admin-scale-theory"
                required
                rows={4}
                placeholder="Esta escala é formada por X e muito recomendada no gênero..."
                value={scaleForm.theory}
                onChange={(e) => setScaleForm({ ...scaleForm, theory: e.target.value })}
                className="w-full bg-[#111111] border border-neutral-800 p-2.5 rounded-lg text-white font-sans outline-none leading-relaxed"
              ></textarea>
            </div>

            <button
              id="btn-admin-scale-save"
              type="submit"
              className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold py-3 rounded-xl transition-colors text-sm cursor-pointer"
            >
              Adicionar Escala ao Mapa do Braço
            </button>
          </form>
        </div>
      )}

      {/* SUB-PANEL: MANAGE USERS */}
      {activeAdminSubTab === 'users' && (
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4 font-sans" id="admin-subtab-panel-users">
          <h3 className="text-xl font-bold text-neutral-200 border-b border-neutral-800 pb-3">Controle Geral de Contas Cadastradas ({users.length})</h3>
          
          <div className="overflow-x-auto bg-[#111111] border border-neutral-800 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#171717] border-b border-neutral-850 text-neutral-400 font-mono">
                  <th className="p-3">ALUNO / NOME</th>
                  <th className="p-3">E-MAIL</th>
                  <th className="p-3">ASSINATURA</th>
                  <th className="p-3">ROLE (NÍVEL)</th>
                  <th className="p-3">XP TOTAL</th>
                  <th className="p-3 text-right">AÇÕES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-850 text-neutral-300">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-[#151515] transition-colors">
                    <td className="p-3 font-semibold text-white">{u.name}</td>
                    <td className="p-3 font-mono">{u.email}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        u.plan === 'Premium' ? 'bg-[#FF7A00]/10 text-[#FF7A00] border border-[#FF7A00]/25' : 'bg-neutral-800 text-neutral-500'
                      }`}>
                        {u.plan}
                      </span>
                    </td>
                    <td className="p-3">
                      <select
                        id={`select-user-role-${u.id}`}
                        value={u.role}
                        onChange={(e) => adminUpdateUserRole(u.id, e.target.value as any)}
                        className="bg-[#1E1E1E] border border-neutral-850 p-1 rounded font-mono text-white cursor-pointer outline-none text-[11px]"
                      >
                        <option value="student">Estudante</option>
                        <option value="admin">Administrador</option>
                      </select>
                    </td>
                    <td className="p-3 font-mono font-bold text-[#FF7A00]">{u.xp} XP</td>
                    <td className="p-3 text-right">
                      {currentUser.id !== u.id ? (
                        <button
                          id={`btn-admin-user-del-${u.id}`}
                          onClick={() => {
                            if (confirm(`Remover permanentemente a conta de "${u.name}"?`)) {
                              adminDeleteUser(u.id);
                              setStatusMsg(`Usuário removido!`);
                              setTimeout(() => setStatusMsg(null), 2500);
                            }
                          }}
                          className="text-neutral-500 hover:text-red-400 font-bold p-1 cursor-pointer underline hover:no-underline text-[11px]"
                        >
                          Deletar
                        </button>
                      ) : (
                        <span className="text-[10px] text-neutral-600 block">Sua conta</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
