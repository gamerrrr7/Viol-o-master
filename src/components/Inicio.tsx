/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, Check, ArrowRight, Star, Heart, Award, 
  Volume2, Music, ShieldCheck, Zap 
} from 'lucide-react';

interface InicioProps {
  onNavigateToTab: (tabId: string) => void;
}

export default function Inicio({ onNavigateToTab }: InicioProps) {
  const { currentUser, updateUserProfile, addStudyHistory } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const handleUpgradePremium = () => {
    if (!currentUser) {
      onNavigateToTab('usuario');
      return;
    }
    updateUserProfile({ plan: 'Premium' });
    addStudyHistory('Assinou o Plano Premium do Violão Master');
  };

  return (
    <div className="space-y-16 py-4" id="secao-inicio">
      {/* 1. HERO SECTION */}
      <div className="relative rounded-3xl overflow-hidden min-h-[500px] flex items-center bg-[#151515] border border-neutral-800 shadow-2xl">
        {/* Background Image with Dark Vignette overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/acoustic_guitar_hero_1780958910857.png" 
            alt="Violão Acústico" 
            className="w-full h-full object-cover opacity-35 transform scale-105 hover:scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="max-w-2xl px-6 md:px-12 py-16 relative z-10 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FF7A00]/15 text-[#FF7A00] border border-[#FF7A00]/25 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Metodologia Prática 100% Online
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
            Aprenda Violão do <span className="text-[#FF7A00]">Zero ao Avançado</span>
          </h1>

          <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
            Domine acordes, treine escalas e toque suas músicas favoritas com dicionário interativo de áudio, transposição inteligente de cifras e afinador por microfone em tempo real.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              id="hero-btn-start"
              onClick={() => onNavigateToTab('acordes')}
              className="bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold px-8 py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FF7A00]/15 transform hover:-translate-y-0.5"
            >
              Começar Agora <ArrowRight className="w-4 h-4 text-black" />
            </button>
            <button
              id="hero-btn-tuner"
              onClick={() => onNavigateToTab('tuner')}
              className="bg-neutral-850 hover:bg-neutral-800 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 border border-neutral-700 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#FF7A00]" /> Afinar Meu Violão
            </button>
          </div>
        </div>
      </div>

      {/* 2. BENEFÍCIOS DA PLATAFORMA */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Por Que Estudar Conosco?</h2>
          <p className="text-neutral-450 text-sm mt-2 max-w-lg mx-auto">
            Combinamos a herança teórica tradicional com ferramentas tecnológicas focadas na aceleração do aprendizado de guitarra acústica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { 
              title: 'Afinador Inteligente', 
              desc: 'Afine com precisão decimal usando o detector de frequências via microfone.',
              icon: Zap,
              color: 'text-[#FF7A00]'
            },
            { 
              title: 'Dicionário com Áudio', 
              desc: 'Veja os diagramas de dedos e ouça o padrão de arpejo dedilhado em tempo real.',
              icon: Volume2,
              color: 'text-amber-500'
            },
            { 
              title: 'Mapeador de Escalas', 
              desc: 'Explore escalas maiores, menores e blues por todo o braço até a 12ª casa.',
              icon: Award,
              color: 'text-[#FF7A00]'
            },
            { 
              title: 'Transposição de Cifras', 
              desc: 'Suba ou desça o tom de qualquer música sem perder a marcação de letras.',
              icon: Music,
              color: 'text-amber-550'
            }
          ].map((inf, idx) => {
            const Icon = inf.icon;
            return (
              <div key={idx} className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-5 shadow-lg relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-neutral-800 group-hover:bg-[#FF7A00] transition-colors"></div>
                <div className={`p-2.5 bg-neutral-850 rounded-xl w-fit border border-neutral-800 mb-4 ${inf.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-neutral-100 text-sm font-sans mb-2">{inf.title}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{inf.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DEPOIMENTOS DE ALUNOS */}
      <div className="bg-[#181818] border border-neutral-850/80 rounded-2xl px-6 md:px-12 py-10 shadow-xl space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-white">Opinião de Nossos Alunos</h2>
          <p className="text-neutral-500 text-xs mt-2">Veja os depoimentos compartilhados por quem está evoluindo diariamente.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Ricardo Lima',
              role: 'Iniciante do Zero',
              text: 'Sempre achei os diagramas de acordes confusos. A sincronização de áudio e visualização em cifra do "Violão Master" facilitou demais! Toquei minha primeira música em 3 dias.',
              rating: 5
            },
            {
              name: 'Mariana Duarte',
              role: 'Estudante Intermediária',
              text: 'Melhor afinador online que já usei! O autotranspositor é milagroso para mim, já que posso adequar a música perfeitamente para minha tessitura vocal sem ter que reescrever.',
              rating: 5
            },
            {
              name: 'Carlos Albuquerque',
              role: 'Violonista Amador',
              text: 'O mapeamento interativo do braço das escalas de Blues e Pentatônica me ajudou a sair da mesmice e finalmente entender como solar e improvisar de verdade.',
              rating: 5
            }
          ].map((dep, idx) => (
            <div key={idx} className="bg-[#1E1E1E] p-5 rounded-xl border border-neutral-800/80 space-y-3.5 relative flex flex-col justify-between">
              <div className="flex gap-0.5 text-[#FF7A00]">
                {Array.from({ length: dep.rating }).map((_, rIdx) => (
                  <Star key={rIdx} className="w-4 h-4 fill-[#FF7A00]" />
                ))}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed italic">"{dep.text}"</p>
              <div className="border-t border-neutral-850 pt-2.5">
                <span className="font-bold text-xs text-neutral-200 block">{dep.name}</span>
                <span className="text-[10px] text-neutral-500 font-mono mt-0.5 block">{dep.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PLANOS DISPONÍVEIS */}
      <div id="secao-planos" className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Planos que Cabem no seu Bolso</h2>
          <p className="text-neutral-400 text-sm max-w-md mx-auto">
            Desbloqueie todo o seu potencial musical com passes focados na sua evolução de estudos de violão.
          </p>

          {/* Period selector */}
          <div className="flex items-center justify-center bg-[#1E1E1E] w-fit mx-auto p-1 rounded-xl border border-neutral-800 text-xs mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${billingCycle === 'monthly' ? 'bg-[#FF7A00] text-black font-semibold' : 'text-neutral-400'}`}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${billingCycle === 'annual' ? 'bg-[#FF7A00] text-black font-semibold' : 'text-neutral-400'}`}
            >
              Anual (-25%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-8">
          {/* FREE PLAN CARD */}
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block font-bold">Plano Gratuito</span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">R$ 0</span>
                <span className="text-xs text-neutral-550 font-mono">/ sempre</span>
              </div>
              <p className="text-neutral-400 text-xs leading-normal">Ideal para quem está experimentando o instrumento e quer aprender as posições fundamentais de ouvido.</p>
              
              <div className="border-t border-neutral-850 pt-4 space-y-2.5 text-xs text-neutral-300">
                <div className="flex items-center gap-2"><Check className="text-emerald-500 w-4 h-4 flex-shrink-0" /> Afinador online simples</div>
                <div className="flex items-center gap-2"><Check className="text-emerald-500 w-4 h-4 flex-shrink-0" /> Biblioteca de acordes maiores e menores</div>
                <div className="flex items-center gap-2"><Check className="text-emerald-500 w-4 h-4 flex-shrink-0" /> Acesso a 5 cifras selecionadas</div>
              </div>
            </div>

            <button
              onClick={() => onNavigateToTab('usuario')}
              className="w-full bg-neutral-850 border border-neutral-700 hover:bg-neutral-800 text-neutral-300 font-bold py-2.5 rounded-xl text-xs mt-6 transition-all cursor-pointer block text-center"
            >
              {currentUser ? 'Já Ativo' : 'Criar Conta Grátis'}
            </button>
          </div>

          {/* PREMIUM PASS PLAN CARD */}
          <div className="bg-[#1E1E1E] border border-[#FF7A00] rounded-2xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden ring-4 ring-[#FF7A00]/10">
            {/* Best value tag */}
            <div className="absolute top-0 right-0 bg-[#FF7A00] text-black font-extrabold font-mono text-[9px] px-3.5 py-1 rounded-bl-xl uppercase tracking-widest">PRO ACesso</div>

            <div className="space-y-4">
              <span className="text-xs font-mono text-[#FF7A00] uppercase tracking-widest block font-extrabold flex items-center gap-1.5">
                Plano Premium Pass <Sparkles className="w-3.5 h-3.5" />
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">
                  {billingCycle === 'monthly' ? 'R$ 29,90' : 'R$ 22,40'}
                </span>
                <span className="text-xs text-neutral-550 font-mono">/ mês</span>
              </div>
              <p className="text-neutral-400 text-xs leading-normal">Para quem deseja se tornar um profissional de violão com todos os recursos analíticos ilimitados.</p>
              
              <div className="border-t border-neutral-850 pt-4 space-y-2.5 text-xs text-neutral-300">
                <div className="flex items-center gap-2"><Check className="text-[#FF7A00] w-4 h-4 flex-shrink-0" /> Afinador com filtro de microfone preciso</div>
                <div className="flex items-center gap-2"><Check className="text-[#FF7A00] w-4 h-4 flex-shrink-0" /> Transpositor de tons ilimitado</div>
                <div className="flex items-center gap-2"><Check className="text-[#FF7A00] w-4 h-4 flex-shrink-0" /> Biblioteca completa de acordes e escalas</div>
                <div className="flex items-center gap-2"><Check className="text-[#FF7A00] w-4 h-4 flex-shrink-0" /> Histórico de estudos & XP ilimitado</div>
              </div>
            </div>

            <button
              id="btn-buy-premium-pass"
              onClick={handleUpgradePremium}
              className="w-full bg-[#FF7A00] hover:bg-[#e06c00] text-black font-extrabold py-3 rounded-xl text-xs mt-6 transition-all cursor-pointer block text-center"
            >
              {currentUser?.plan === 'Premium' ? 'Pass Já Ativo! (Premium)' : 'Garantir Meu Acesso Premium'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
