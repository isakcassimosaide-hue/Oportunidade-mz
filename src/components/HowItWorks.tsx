import React from 'react';
import {
  UserCheck,
  Search,
  Send,
  Bell,
  Building2,
  PlusCircle,
  Users,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HowItWorks: React.FC = () => {
  const { setActiveView, setIsAuthModalOpen, setAuthModalTab, setAuthDefaultRole } = useApp();

  const handleStartCandidate = () => {
    setAuthModalTab('register');
    setAuthDefaultRole('candidate');
    setIsAuthModalOpen(true);
  };

  const handleStartOrg = () => {
    setAuthModalTab('register');
    setAuthDefaultRole('organization');
    setIsAuthModalOpen(true);
  };

  return (
    <div id="how-it-works-page" className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Intro Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200/60">
            Guia Completo da Plataforma
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-4 tracking-tight">
            Como Funciona o Oportunidades Moçambique
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Uma ponte digital moderna e transparente que une cidadãos em busca de crescimento a instituições, empresas e programas em todo o país.
          </p>
        </div>

        {/* Section 1: For Candidates */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Para Quem Procura Oportunidades</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Como Candidatar-se a Vagas e Bolsas</h2>
            </div>
            <button
              onClick={handleStartCandidate}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <span>Criar Conta de Candidato</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm">
                1
              </div>
              <h3 className="font-bold text-sm text-slate-900">Crie o seu Perfil</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Registe os seus dados, nível de formação, competências e anexe o seu CV em PDF uma única vez.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm">
                2
              </div>
              <h3 className="font-bold text-sm text-slate-900">Filtre por Província</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pesquise por palavra-chave ou filtre diretamente pela sua província, distrito e área de interesse.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm">
                3
              </div>
              <h3 className="font-bold text-sm text-slate-900">Candidate-se em 1 Clique</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Envie a sua candidatura diretamente para a organização ou aceda ao link oficial das bolsas internacionais.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-sm">
                4
              </div>
              <h3 className="font-bold text-sm text-slate-900">Acompanhe o Estado</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receba notificações em tempo real quando o seu perfil for analisado ou selecionado para entrevista.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: For Organizations */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Para Empresas, ONGs e Instituições</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Como Divulgar Vagas e Recrutar</h2>
            </div>
            <button
              onClick={handleStartOrg}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <span>Registar Organização</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm">
                1
              </div>
              <h3 className="font-bold text-sm text-slate-900">Publique em Minutos</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Adicione requisitos, província, responsabilidades, prazo de candidatura e benefícios com nosso formulário intuitivo.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm">
                2
              </div>
              <h3 className="font-bold text-sm text-slate-900">Alcance Nacional</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                As suas oportunidades chegam instantaneamente a milhares de candidatos qualificados em todas as 11 províncias.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm">
                3
              </div>
              <h3 className="font-bold text-sm text-slate-900">Gestão Simplificada</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visualize os CVs, filtre candidatos, altere o status das inscrições e envie mensagens diretas de feedback.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Trust & Anti-Fraud Guarantee */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Compromisso com a Segurança e Transparência</h3>
              <p className="text-xs text-slate-400">Protegendo o cidadão moçambicano contra fraudes</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <strong className="text-white block mb-1">Cobrança Zero</strong>
              Nenhum processo seletivo pode cobrar taxas por M-Pesa, E-Mola ou depósito. O portal é 100% gratuito.
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <strong className="text-white block mb-1">Empresas Verificadas</strong>
              Instituições são submetidas a conferência de NUIT e registo comercial para garantir a idoneidade.
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <strong className="text-white block mb-1">Canal de Denúncias</strong>
              Qualquer usuário pode sinalizar uma oportunidade irregular para intervenção imediata da moderação.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
