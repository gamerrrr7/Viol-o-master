/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import { 
  Music, Menu, X, User, ShieldAlert, Zap, 
  BookOpen, Key, Compass, GraduationCap, Home, Sparkles 
} from 'lucide-react';

// Import our modular components
import Inicio from './components/Inicio';
import Acordes from './components/Acordes';
import Escalas from './components/Escalas';
import Cifras from './components/Cifras';
import Afinador from './components/Afinador';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import Rodape from './components/Rodape';

export default function App() {
  const { currentUser, incrementPageView } = useApp();
  const [currentTab, setCurrentTab] = useState<string>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-scroll up when changing views to ensure excellent user experience
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [currentTab]);

  // Handle page views logging on initialize
  useEffect(() => {
    incrementPageView('home');
  }, []);

  // XSS input sanitization helper
  const sanitizeInput = (text: string): string => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };

  const navItems = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'acordes', label: 'Acordes', icon: GraduationCap },
    { id: 'escalas', label: 'Escalas', icon: BookOpen },
    { id: 'cifras', label: 'Cifras', icon: Music },
    { id: 'tuner', label: 'Afinador', icon: Zap },
    { id: 'usuario', label: 'Área do Aluno', icon: User }
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col justify-between selection:bg-[#FF7A00] selection:text-black">
      
      {/* 1. HEADER SECTION CONTAINER */}
      <header className="sticky top-0 bg-[#111111]/90 backdrop-blur-md border-b border-neutral-850 z-40 navbar-container">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Visual Logo Brand */}
          <button 
            id="btn-brand-logo"
            onClick={() => setCurrentTab('inicio')}
            className="flex items-center gap-2.5 group cursor-pointer text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF7A00] to-[#cb6100] flex items-center justify-center text-black font-extrabold text-xl shadow-lg shadow-[#FF7A00]/20 group-hover:scale-105 transition-transform">
              VM
            </div>
            <div>
              <span className="font-sans font-black text-lg tracking-tight block text-white group-hover:text-[#FF7A00] transition-colors leading-none">
                Violão <span className="text-[#FF7A00]">Master</span>
              </span>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mt-0.5">ESTUDO DE CORDAS</span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  id={`btn-nav-desktop-${item.id}`}
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-xs transition-all cursor-pointer ${
                    currentTab === item.id 
                    ? 'bg-[#FF7A00]/10 text-[#FF7A00] font-black border border-[#FF7A00]/20' 
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-850/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}

            {/* Admin sub-tab button (only if user is admin) */}
            {currentUser?.role === 'admin' && (
              <button
                id="btn-nav-desktop-admin"
                onClick={() => setCurrentTab('admin')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-xs transition-all cursor-pointer border border-[#FF7A00]/20 ${
                  currentTab === 'admin' 
                  ? 'bg-[#FF7A00] text-black font-extrabold' 
                  : 'text-[#FF7A00] bg-[#FF7A00]/5 hover:bg-[#FF7A00]/20'
                }`}
              >
                <ShieldAlert className="w-4 h-4 animate-pulse-slow" />
                Painel Admin
              </button>
            )}
          </nav>

          {/* Right quick details (Header action / logged flag) */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <button
                id="btn-header-profile"
                onClick={() => setCurrentTab('usuario')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-850 border border-neutral-805 hover:border-neutral-700 transition-colors text-xs text-neutral-300 font-medium cursor-pointer"
              >
                <div className="w-5 h-5 rounded bg-[#FF7A00] text-black font-bold flex items-center justify-center text-[10px]">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="truncate max-w-[120px]">{currentUser.name}</span>
              </button>
            ) : (
              <button
                id="btn-header-auth"
                onClick={() => setCurrentTab('usuario')}
                className="bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold px-5 py-2 rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-black" /> Entrar / Registrar
              </button>
            )}
          </div>

          {/* Mobile menu toggle icon */}
          <button 
            id="btn-toggle-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* 2. MOBILE MENU DRAWER (RESPONSIVE VIEW) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-18 bg-black/95 z-30 flex flex-col justify-between p-6 animate-fade-in border-t border-neutral-800">
          <div className="space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  id={`btn-nav-mobile-${item.id}`}
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold text-left transition-colors cursor-pointer ${
                    currentTab === item.id 
                    ? 'bg-[#FF7A00] text-black' 
                    : 'bg-[#1E1E1E] text-neutral-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}

            {/* Mobile Admin tab */}
            {currentUser?.role === 'admin' && (
              <button
                id="btn-nav-mobile-admin"
                onClick={() => setCurrentTab('admin')}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold text-left transition-all cursor-pointer ${
                  currentTab === 'admin' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-red-950/20 border border-red-900/60 text-red-400 hover:bg-red-950/40'
                }`}
              >
                <ShieldAlert className="w-5 h-5" />
                Painel Admin
              </button>
            )}
          </div>

          {/* Drawer auth detail */}
          <div className="mt-8 pt-6 border-t border-neutral-850">
            {currentUser ? (
              <div className="flex items-center justify-between bg-[#1E1E1E] p-3.5 rounded-xl border border-neutral-850">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-[#FF7A00] text-black font-extrabold flex items-center justify-center text-sm">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="font-bold text-xs text-white block">{currentUser.name}</span>
                    <span className="text-[10px] text-neutral-500 font-mono block">{currentUser.email}</span>
                  </div>
                </div>
                <button
                  id="btn-mobile-drawer-logout"
                  onClick={() => setCurrentTab('usuario')}
                  className="text-[10px] text-red-400 font-bold hover:underline"
                >
                  Gerenciar
                </button>
              </div>
            ) : (
              <button
                id="btn-mobile-drawer-login"
                onClick={() => setCurrentTab('usuario')}
                className="w-full bg-[#FF7A00] text-black font-bold py-3 rounded-xl text-sm justify-center flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" /> Entrar ou Registrar-se
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE CONTENT CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-6 py-8 relative">
        <div className="transition-all duration-300">
          {currentTab === 'inicio' && <Inicio onNavigateToTab={setCurrentTab} />}
          {currentTab === 'acordes' && <Acordes />}
          {currentTab === 'escalas' && <Escalas />}
          {currentTab === 'cifras' && <Cifras />}
          {currentTab === 'tuner' && <Afinador />}
          {currentTab === 'usuario' && <Dashboard onNavigateToTab={setCurrentTab} />}
          {currentTab === 'admin' && <AdminPanel />}
        </div>
      </main>

      {/* 4. MODULAR LEGAL FOOTER */}
      <Rodape onNavigateToTab={setCurrentTab} />

    </div>
  );
}
