/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, Mail, Play, Key, Compass, Award, Heart, ShieldAlert,
  ChevronRight, ArrowUpRight, LogOut, CheckCircle, Flame, Star, Sparkles, BookOpen 
} from 'lucide-react';

interface DashboardProps {
  onNavigateToTab: (tabId: string) => void;
}

export default function Dashboard({ onNavigateToTab }: DashboardProps) {
  const {
    currentUser,
    login,
    signup,
    recoverPassword,
    logout,
    updateUserProfile,
    chords,
    scales,
    songs,
    addStudyHistory
  } = useApp();

  // Auth sub-views
  const [authView, setAuthView] = useState<'login' | 'signup' | 'recovery'>('login');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Feedback messages
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Profile Edit Mode
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email || !password) {
      setErrorMsg('Por favor, preencha todos os campos.');
      return;
    }

    const success = await login(email, password);
    if (success) {
      setSuccessMsg('Login efetuado com sucesso!');
    } else {
      setErrorMsg('Credenciais inválidas. Use os botões de atalho abaixo para testar instantaneamente!');
    }
  };

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!name || !email || !password) {
      setErrorMsg('Por favor, preencha todos os campos do cadastro.');
      return;
    }

    if (password.length < 4) {
      setErrorMsg('A senha precisa ter pelo menos 4 caracteres.');
      return;
    }

    const success = await signup(name, email, password);
    if (success) {
      setSuccessMsg('Conta criada com sucesso!');
    } else {
      setErrorMsg('Este e-mail já está cadastrado no sistema.');
    }
  };

  const handleRecovery = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email) {
      setErrorMsg('Insira o seu endereço de e-mail para recuperar.');
      return;
    }

    const success = await recoverPassword(email);
    if (success) {
      setSuccessMsg('Um e-mail de recuperação de senha fictício foi enviado para você!');
    } else {
      setErrorMsg('Nenhuma conta com este e-mail foi localizada.');
    }
  };

  const prefillTestAccount = async (role: 'admin' | 'student') => {
    setEmail(role === 'admin' ? 'admin@violaomaster.com' : 'aluno@violaomaster.com');
    setPassword(role === 'admin' ? 'admin' : 'aluno');
    setAuthView('login');
    setErrorMsg(null);
  };

  const handleSaveProfile = () => {
    if (!editName.trim()) return;
    updateUserProfile({ name: editName });
    setIsEditingProfile(false);
    addStudyHistory('Atualizou seu nome de perfil');
  };

  const handleTogglePlan = () => {
    if (!currentUser) return;
    const nextPlan = currentUser.plan === 'Gratuito' ? 'Premium' : 'Gratuito';
    updateUserProfile({ plan: nextPlan });
    addStudyHistory(`Alterou seu plano de assinatura para ${nextPlan}`);
  };

  // XP level calculation helper
  const getLevelInfo = (xp: number) => {
    const level = Math.floor(xp / 100) + 1;
    const progress = xp % 100;
    const title = level === 1 ? 'Iniciante Desbravador' :
                  level === 2 ? 'Acordista Praticante' :
                  level === 3 ? 'Escalador do Ritmo' :
                  level === 4 ? 'Violeiro Avançado' :
                  'Lenda do Violão';
    return { level, progress, title };
  };

  // Render Logged Out Auth experience
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto py-12 px-4" id="secao-auth-usuario">
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-2xl relative text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF7A00] to-transparent"></div>

          <h3 className="text-2xl font-bold font-sans text-white mb-2">Central do Aluno</h3>
          <p className="text-neutral-400 text-xs mb-6">
            Acompanhe seu progresso, defina suas metas e gerencie suas músicas favoritas de violão.
          </p>

          {/* Tab buttons */}
          <div className="grid grid-cols-2 gap-1.5 bg-[#111111] p-1 rounded-xl border border-neutral-800 mb-6">
            <button
              id="tab-auth-login"
              onClick={() => { setAuthView('login'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${authView === 'login' ? 'bg-[#FF7A00] text-black' : 'text-neutral-400 hover:text-white'}`}
            >
              Fazer Login
            </button>
            <button
              id="tab-auth-signup"
              onClick={() => { setAuthView('signup'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${authView === 'signup' ? 'bg-[#FF7A00] text-black' : 'text-neutral-400 hover:text-white'}`}
            >
              Registrar-se
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-950/40 border border-red-900 rounded-xl text-red-400 text-xs font-mono text-left">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-950/40 border border-emerald-900 rounded-xl text-emerald-400 text-xs font-mono text-left">
              {successMsg}
            </div>
          )}

          {/* VIEW: LOGIN FORM */}
          {authView === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">E-mail</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><Mail className="w-4 h-4" /></span>
                  <input
                    id="login-email-input"
                    type="email"
                    placeholder="aluno@violaomaster.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">Senha</label>
                  <button
                    id="btn-auth-goto-recovery"
                    type="button"
                    onClick={() => { setAuthView('recovery'); setErrorMsg(null); setSuccessMsg(null); }}
                    className="text-[10px] text-neutral-500 hover:text-[#FF7A00] underline"
                  >
                    Esqueceu?
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><Key className="w-4 h-4" /></span>
                  <input
                    id="login-password-input"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                id="btn-login-submit"
                type="submit"
                className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black py-3 rounded-xl font-bold transition-all text-sm cursor-pointer shadow-lg shadow-[#FF7A00]/10"
              >
                Conectar
              </button>
            </form>
          )}

          {/* VIEW: SIGNUP FORM */}
          {authView === 'signup' && (
            <form onSubmit={handleSignup} className="space-y-4 text-left">
              <div>
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">Seu Nome</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><User className="w-4 h-4" /></span>
                  <input
                    id="register-name-input"
                    type="text"
                    required
                    placeholder="Ex: Pedro Henrique"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">E-mail</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><Mail className="w-4 h-4" /></span>
                  <input
                    id="register-email-input"
                    type="email"
                    required
                    placeholder="seu-email@dominio.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">Senha de Acesso</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><Key className="w-4 h-4" /></span>
                  <input
                    id="register-password-input"
                    type="password"
                    required
                    placeholder="Pelo menos 4 digitos"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                id="btn-register-submit"
                type="submit"
                className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black py-3 rounded-xl font-bold transition-all text-sm cursor-pointer shadow-lg shadow-[#FF7A00]/10"
              >
                Criar Minha Conta Grátis
              </button>
            </form>
          )}

          {/* VIEW: RECOVERY FORM */}
          {authView === 'recovery' && (
            <form onSubmit={handleRecovery} className="space-y-4 text-left">
              <div>
                <label className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-1">Informe seu E-mail Cadastrado</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500"><Mail className="w-4 h-4" /></span>
                  <input
                    id="recovery-email-input"
                    type="email"
                    required
                    placeholder="aluno@violaomaster.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#111111] border border-neutral-800 focus:border-[#FF7A00] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <button
                id="btn-recovery-submit"
                type="submit"
                className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black py-3 rounded-xl font-bold transition-all text-sm cursor-pointer"
              >
                Solicitar Instruções por E-mail
              </button>

              <button
                id="btn-recovery-back-login"
                type="button"
                onClick={() => { setAuthView('login'); setErrorMsg(null); setSuccessMsg(null); }}
                className="w-full text-center text-xs text-neutral-500 hover:text-white mt-2 block hover:underline"
              >
                Voltar ao Login
              </button>
            </form>
          )}

          {/* PRE-FILL SHORTCUTS FOR FASTER MANUAL TEST */}
          <div className="mt-8 pt-6 border-t border-neutral-800/80">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-3">CONEXÃO RÁPIDA (CONTAS DE TESTE)</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="btn-shortcut-login-student"
                onClick={() => prefillTestAccount('student')}
                className="py-2 px-2.5 rounded-lg border border-neutral-800 bg-[#171717] hover:border-[#FF7A00] text-left text-xs transition-colors cursor-pointer block"
              >
                <strong className="text-neutral-200 block text-[10px]">Conta de Estudante</strong>
                <span className="text-neutral-500 font-mono block text-[9px] mt-0.5">aluno@violaomaster.com</span>
              </button>

              <button
                id="btn-shortcut-login-admin"
                onClick={() => prefillTestAccount('admin')}
                className="py-2 px-2.5 rounded-lg border border-neutral-800 bg-[#171717] hover:border-[#FF7A00] text-left text-xs transition-colors cursor-pointer block"
              >
                <strong className="text-neutral-200 block text-[10px]">Conta do Administrador</strong>
                <span className="text-neutral-500 font-mono block text-[9px] mt-0.5">admin@violaomaster.com</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loaded logged-in user experience
  const lvl = getLevelInfo(currentUser.xp);

  return (
    <div className="max-w-7xl mx-auto py-6 px-4" id="secao-dashboard-aluno">
      {/* Intro Welcome header banner */}
      <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF7A00]/5 rounded-full filter blur-3xl z-0 pointer-events-none"></div>

        <div className="flex items-center gap-5 relative z-10">
          {/* Avatar frame */}
          <div className="w-18 h-18 rounded-2xl bg-gradient-to-br from-[#FF7A00] to-[#b85a00] flex items-center justify-center text-black font-extrabold text-3xl shadow-lg ring-4 ring-neutral-900 shadow-[#FF7A00]/20 select-none">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <div className="flex items-center gap-2">
              {isEditingProfile ? (
                <div className="flex items-center gap-2">
                  <input
                    id="input-edit-profile-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="bg-[#111111] border border-[#FF7A00] text-white px-2.5 py-1 text-lg rounded-lg outline-none font-bold"
                  />
                  <button
                    id="btn-save-profile-name"
                    onClick={handleSaveProfile}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1 px-3 text-xs rounded-lg cursor-pointer"
                  >
                    Salvar
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white font-sans">{currentUser.name}</h3>
                  <button
                    id="btn-edit-profile-name"
                    onClick={() => { setEditName(currentUser.name); setIsEditingProfile(true); }}
                    className="text-xs text-neutral-500 hover:text-[#FF7A00] underline"
                  >
                    editar
                  </button>
                </>
              )}

              {currentUser.role === 'admin' && (
                <span className="text-[9px] uppercase font-mono bg-[#FF7A00]/20 text-[#FF7A00] border border-[#FF7A00]/30 px-2 py-0.5 rounded-full font-bold">
                  ADMIN
                </span>
              )}
            </div>

            <p className="text-neutral-400 text-xs mt-1 font-mono">{currentUser.email}</p>
            <p className="text-[10px] text-neutral-500 mt-0.5">Membro desde {new Date(currentUser.createdAt).toLocaleDateString('pt-BR')}</p>
          </div>
        </div>

        {/* Statistics & Subscription Action layout */}
        <div className="flex gap-4 items-center relative z-10">
          <div className="text-right flex flex-col justify-center">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">Plano Atual</span>
            <span className="text-lg font-black text-white flex items-center gap-1.5 mt-0.5">
              {currentUser.plan}
              {currentUser.plan === 'Premium' ? (
                <Sparkles className="w-4 h-4 text-[#FF7A00]" />
              ) : (
                <span className="text-xs text-neutral-500 font-normal">(Limitado)</span>
              )}
            </span>
            <button
              id="btn-upgrade-plan-toggle"
              onClick={handleTogglePlan}
              className="text-[10px] text-[#FF7A00] hover:underline text-right block mt-1"
            >
              {currentUser.plan === 'Gratuito' ? 'Alternar para Premium' : 'Retornar ao Gratúito'}
            </button>
          </div>

          <div className="h-10 w-[1px] bg-neutral-800 mx-1"></div>

          <button
            id="btn-dashboard-logout"
            onClick={logout}
            className="flex items-center gap-2 border border-red-950 hover:bg-red-950/20 text-red-400 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </div>

      {/* Gamification progress block */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Core level status */}
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-[#FF7A00]/10 p-2.5 rounded-xl border border-[#FF7A00]/20">
              <Award className="w-6 h-6 text-[#FF7A00]" />
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">Nível Atual</span>
              <span className="text-3xl font-extrabold text-white font-mono">{lvl.level}</span>
            </div>
          </div>
          <h4 className="text-sm font-bold text-neutral-100 mb-1">{lvl.title}</h4>
          <div className="w-full h-1.5 bg-[#111111] rounded-full overflow-hidden">
            <div className="h-full bg-[#FF7A00]" style={{ width: `${lvl.progress}%` }}></div>
          </div>
          <span className="text-[10px] text-neutral-500 font-mono mt-1.5 block text-right">{lvl.progress}/100 XP para próximo nível</span>
        </div>

        {/* Lessons complete tracker */}
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-900/40">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">Aulas Domadas</span>
              <span className="text-3xl font-extrabold text-white font-mono">{currentUser.completedLessons.length}</span>
            </div>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Dedicou estudos em acordes, músicas e escalas.</p>
        </div>

        {/* Total accumulation score */}
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="bg-amber-950/20 p-2.5 rounded-xl border border-amber-900/40">
              <Star className="w-6 h-6 text-amber-400" />
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">Experiência Total</span>
              <span className="text-3xl font-extrabold text-white font-mono">{currentUser.xp} <strong className="text-xs text-amber-400 font-sans">XP</strong></span>
            </div>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Acumulados ao longo da prática diária na plataforma.</p>
        </div>

        {/* Favorite count tracker summary */}
        <div className="bg-[#1E1E1E] border border-neutral-800 rounded-xl p-5 shadow-inner flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="bg-red-950/20 p-2.5 rounded-xl border border-red-900/40">
              <Heart className="w-6 h-6 text-red-400 fill-red-400" />
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-mono">Itens Favoritos</span>
              <span className="text-3xl font-extrabold text-white font-mono">
                {currentUser.favoriteChords.length + currentUser.favoriteScales.length + currentUser.favoriteSongs.length}
              </span>
            </div>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Músicas, acordes e escalas salvas para acesso imediato.</p>
        </div>
      </div>

      {/* Main dashboard body tabs spacing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Favorited Items Board (cols: 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl">
            <h4 className="text-lg font-bold font-sans text-white mb-4 flex items-center gap-2">
              <Heart className="text-[#FF7A00] w-5 h-5 fill-[#FF7A00]/20" /> Seus Favoritos Salvos
            </h4>

            {/* Favorite subdivisions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Chords column */}
              <div>
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Acordes que ama ({currentUser.favoriteChords.length})</label>
                <div className="space-y-1 bg-[#111111]/60 p-2 rounded-xl border border-neutral-800 max-h-[160px] overflow-y-auto">
                  {currentUser.favoriteChords.length > 0 ? (
                    currentUser.favoriteChords.map(id => {
                      const chord = chords.find(c => c.id === id);
                      return (
                        <button
                          key={id}
                          onClick={() => onNavigateToTab('acordes')}
                          className="w-full text-left py-1.5 px-2.5 rounded text-xs text-neutral-300 hover:text-[#FF7A00] hover:bg-[#1E1E1E] transition-all flex justify-between items-center cursor-pointer"
                        >
                          <span className="font-mono font-bold text-sm">{chord?.name || id}</span>
                          <span className="text-[9px] uppercase font-mono text-neutral-500">{chord?.category}</span>
                        </button>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-neutral-500 italic p-3 block text-center">Nenhum acorde favoritado.</span>
                  )}
                </div>
              </div>

              {/* Songs column */}
              <div>
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">Suas cifras favoritas ({currentUser.favoriteSongs.length})</label>
                <div className="space-y-1 bg-[#111111]/60 p-2 rounded-xl border border-neutral-800 max-h-[160px] overflow-y-auto">
                  {currentUser.favoriteSongs.length > 0 ? (
                    currentUser.favoriteSongs.map(id => {
                      const song = songs.find(s => s.id === id);
                      return (
                        <button
                          key={id}
                          onClick={() => onNavigateToTab('cifras')}
                          className="w-full text-left py-1.5 px-2.5 rounded text-xs text-neutral-300 hover:text-[#FF7A00] hover:bg-[#1E1E1E] transition-all flex justify-between items-center cursor-pointer font-sans font-semibold"
                        >
                          <span>{song?.name || id}</span>
                          <span className="text-[9px] uppercase font-mono text-neutral-500">{song?.artist}</span>
                        </button>
                      );
                    })
                  ) : (
                    <span className="text-[10px] text-neutral-500 italic p-3 block text-center">Nenhuma música favoritada.</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Study history (cols: 1) */}
        <div className="lg:col-span-1 bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl">
          <h4 className="text-lg font-bold font-sans text-white mb-4 flex items-center gap-2">
            <Flame className="text-[#FF7A00] w-5 h-5" /> Histórico de Estudos Recentes
          </h4>

          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {currentUser.studyHistory.length > 0 ? (
              currentUser.studyHistory.map((h, index) => (
                <div key={index} className="bg-[#111111] p-3 rounded-xl border border-neutral-800">
                  <div className="flex justify-between items-start text-[11px] mb-1">
                    <span className="font-bold text-neutral-200">{h.action}</span>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      {new Date(h.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  {h.details && <p className="text-[10px] text-neutral-500">{h.details}</p>}
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-xs text-neutral-500 italic">
                Nenhuma atividade de estudo recente registrada. Navegue e marque algumas lições como concluídas!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
