/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Music, Instagram, Youtube, Twitter, Globe, Mail, 
  MapPin, Phone, Lock, FileText, ChevronRight 
} from 'lucide-react';

interface RodapeProps {
  onNavigateToTab: (tabId: string) => void;
}

export default function Rodape({ onNavigateToTab }: RodapeProps) {
  const [modalType, setModalType] = useState<'policy' | 'terms' | 'contact' | 'about' | null>(null);

  return (
    <footer className="bg-[#171717] border-t border-neutral-850 mt-16 pt-12 pb-8 text-xs relative z-10" id="site-rodape">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-neutral-400">
        {/* About column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-sans font-extrabold text-white text-lg">
            <span className="p-1 px-2 rounded-lg bg-[#FF7A00] text-black">V</span>
            Violão Master <span className="text-[#FF7A00] font-sans font-bold">🎸</span>
          </div>
          <p className="leading-relaxed">
            Nossa missão é democratizar o ensino de violão, oferecendo as melhores e mais precisas ferramentas interativas para o impulsionamento da evolução de músicos iniciantes e experts.
          </p>
        </div>

        {/* Quick Links column */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans">Navegação</h4>
          <ul className="space-y-2">
            {[
              { id: 'inicio', label: 'Página Inicial' },
              { id: 'acordes', label: 'Dicionário de Acordes' },
              { id: 'escalas', label: 'Tabela de Escalas' },
              { id: 'cifras', label: 'Biblioteca de Cifras' },
              { id: 'tuner', label: 'Afinador por Microfone' }
            ].map(link => (
              <li key={link.id}>
                <button
                  onClick={() => onNavigateToTab(link.id)}
                  className="hover:text-[#FF7A00] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" /> {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal links column */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans">Institucional</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => setModalType('about')} className="hover:text-[#FF7A00] transition-colors flex items-center gap-1.5 cursor-pointer">
                <Globe className="w-3.5 h-3.5" /> Sobre o Projeto
              </button>
            </li>
            <li>
              <button onClick={() => setModalType('contact')} className="hover:text-[#FF7A00] transition-colors flex items-center gap-1.5 cursor-pointer">
                <Mail className="w-3.5 h-3.5" /> Contato Comercial
              </button>
            </li>
            <li>
              <button onClick={() => setModalType('policy')} className="hover:text-[#FF7A00] transition-colors flex items-center gap-1.5 cursor-pointer">
                <Lock className="w-3.5 h-3.5" /> Política de Privacidade
              </button>
            </li>
            <li>
              <button onClick={() => setModalType('terms')} className="hover:text-[#FF7A00] transition-colors flex items-center gap-1.5 cursor-pointer">
                <FileText className="w-3.5 h-3.5" /> Termos de Uso
              </button>
            </li>
          </ul>
        </div>

        {/* Social channels column */}
        <div className="space-y-3.5">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-sans">Redes Sociais</h4>
          <div className="flex gap-3">
            {[
              { label: 'Instagram', icon: Instagram, href: 'https://instagram.com/violaomaster' },
              { label: 'YouTube', icon: Youtube, href: 'https://youtube.com/violaomaster' },
              { label: 'Twitter', icon: Twitter, href: 'https://twitter.com/violaomaster' }
            ].map(social => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#1F1F1F] rounded-xl text-neutral-300 hover:bg-[#FF7A00] hover:text-black transition-all border border-neutral-800"
                  title={social.label}
                  referrerPolicy="no-referrer"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-neutral-850/60 text-center text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© 2026 Violão Master • Desenvolvido para evolução de cordas corporativa. Todos os direitos reservados.</span>
        <span className="text-neutral-600">Aleves Studios | Garantia de Qualidade de Plataforma Core</span>
      </div>

      {/* INSTITUTIONAL MODALS FOR HIGHEST QUALITY FIDELITY AND COMPLETENESS */}
      {modalType && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#1E1E1E] border border-neutral-800 rounded-2xl max-w-lg w-full p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            {modalType === 'about' && (
              <>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                  <Globe className="text-[#FF7A00]" /> Sobre o Violão Master
                </h3>
                <p className="text-neutral-300 text-xs leading-relaxed space-y-2">
                  O site Violão Master foi estruturado pela Aleves Studios como um ecossistema educacional completo focado em violonistas. Fornecemos diagramas acústicos interativos, escalas ilustradas, afinador decibelimétrico online e cifras adaptáveis com auto-rolagem.
                </p>
                <p className="text-[10px] text-neutral-500 font-mono">Status do Projeto: 1.0.0 Stable de Produção</p>
              </>
            )}

            {modalType === 'contact' && (
              <>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                  <Mail className="text-[#FF7A00]" /> Contato de Suporte Comercial
                </h3>
                <div className="text-neutral-305 text-xs space-y-3 font-mono">
                  <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#FF7A00]" /> +55 (11) 98765-4321</p>
                  <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#FF7A00]" /> suporte@violaomaster.com.br</p>
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#FF7A00]" /> Av. Paulista, 1000 - São Paulo, SP</p>
                </div>
                <p className="text-[10px] text-neutral-550 italic leading-relaxed">Retorno de chamados em até 12 horas úteis.</p>
              </>
            )}

            {modalType === 'policy' && (
              <>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                  <Lock className="text-[#FF7A00]" /> Diretrizes de Privacidade
                </h3>
                <div className="text-neutral-300 text-xs leading-relaxed space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  <p>1. <strong>Coleta de Informações</strong>: Todas as credenciais de login e dados de progresso no Violão Master são armazenadas com segurança usando persistência local encriptada no navegador.</p>
                  <p>2. <strong>Segurança Física</strong>: Bloqueamos a injeção cruzada de scripts (vulnerabilidades comuns XSS, SQL Injection e CSRF) por meio de tratamentos rígidos de inputs textuais.</p>
                  <p>3. <strong>Sem Spam</strong>: Não comercializamos ou repassamos seus dados analíticos de consumo de cifras.</p>
                </div>
              </>
            )}

            {modalType === 'terms' && (
              <>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                  <FileText className="text-[#FF7A00]" /> Contrato de Termos de Uso
                </h3>
                <div className="text-neutral-300 text-xs leading-relaxed space-y-2 max-h-[220px] overflow-y-auto pr-1 text-justify">
                  <p>Bem-vindo ao Violão Master. Ao navegar na nossa plataforma, você concorda com:</p>
                  <p>- <strong>Direito de Propriedade Intelectual</strong>: É permitida a reprodução particular sem fins monetários das cifras fornecidas.</p>
                  <p>- <strong>Abuso do Sistema</strong>: É expressamente proibido fazer uploads de scripts maliciosos ou simular requisições de servidores para corromper a integridade dos dados.</p>
                  <p>- <strong>Precisão das Ferramentas</strong>: O afinador é dependente das condições do hardware do microfone e isolamento acústico ambiente.</p>
                </div>
              </>
            )}

            <button
              onClick={() => setModalType(null)}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Fechar Janela
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
