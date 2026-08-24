import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { OpportunityCard } from './components/OpportunityCard';
import { OpportunitiesListView } from './components/OpportunitiesListView';
import { OpportunityDetailView } from './components/OpportunityDetailView';
import { CandidateDashboard } from './components/CandidateDashboard';
import { OrganizationDashboard } from './components/OrganizationDashboard';
import { PublishOpportunityView } from './components/PublishOpportunityView';
import { AdminDashboard } from './components/AdminDashboard';
import { HowItWorks } from './components/HowItWorks';
import { AuthModal } from './components/AuthModal';
import { ApplyModal } from './components/ApplyModal';
import { ShareModal } from './components/ShareModal';
import { ReportModal } from './components/ReportModal';
import { MozambiqueMapExplorer } from './components/MozambiqueMapExplorer';
import { Logo } from './components/Logo';
import {
  Sparkles,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Heart,
  Phone,
  Mail,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  X
} from 'lucide-react';
import { MOZAMBIQUE_PROVINCES, CATEGORY_METADATA } from './data/mozambiqueData';

const ToastNotification: React.FC = () => {
  const { toastMessage, setToastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold ${
          toastMessage.type === 'success'
            ? 'bg-emerald-900 text-emerald-100 border-emerald-700'
            : toastMessage.type === 'error'
            ? 'bg-rose-900 text-rose-100 border-rose-700'
            : 'bg-slate-900 text-slate-100 border-slate-700'
        }`}
      >
        <span>{toastMessage.message}</span>
        <button
          onClick={() => setToastMessage(null)}
          className="text-slate-400 hover:text-white p-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const {
    opportunities,
    setSelectedOpportunity,
    setActiveView,
    setFilters,
    filters,
    setIsAuthModalOpen,
    setAuthModalTab,
    setAuthDefaultRole
  } = useApp();

  const featuredOpportunities = opportunities.filter(o => o.featured && o.status === 'active');
  const latestOpportunities = opportunities
    .filter(o => o.status === 'active')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  return (
    <div id="home-page" className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. Hero Search Section */}
      <HeroSearch />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* 2. Category Filter Exploration */}
        <CategoryFilterBar />

        {/* 3. Featured Opportunities */}
        {featuredOpportunities.length > 0 && (
          <section id="featured-opportunities-section" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-[11px] font-bold border border-amber-200/80 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                  <span>Destaques Nacionais</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Oportunidades em Destaque
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Vagas e bolsas de alto impacto com candidaturas abertas esta semana.
                </p>
              </div>

              <button
                onClick={() => {
                  setFilters({ ...filters, featuredOnly: true });
                  setActiveView('opportunities');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors self-start sm:self-auto cursor-pointer"
              >
                <span>Ver todos os destaques</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredOpportunities.map(opp => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  onSelect={o => {
                    setSelectedOpportunity(o);
                    setActiveView('opportunity_detail');
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* 4. Interactive Mozambique Map & Provincial Exploration */}
        <MozambiqueMapExplorer />

        {/* 5. Latest Opportunities with Quick Filters */}
        <section id="latest-opportunities-section" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Atualização Diária
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Últimas Oportunidades Publicadas
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Explore as publicações mais recentes nas 11 províncias de Moçambique.
              </p>
            </div>

            <button
              onClick={() => {
                setFilters({ ...filters, featuredOnly: false });
                setActiveView('opportunities');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer self-start sm:self-auto"
            >
              <span>Ver Catálogo Completo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestOpportunities.map(opp => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                onSelect={o => {
                  setSelectedOpportunity(o);
                  setActiveView('opportunity_detail');
                }}
              />
            ))}
          </div>
        </section>

        {/* 5. National Trust & Statistics Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white">11 Províncias</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                De Niassa a Maputo, cobrindo distritos rurais e centros urbanos com oportunidades reais.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white">Empresas Verificadas</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Instituições, ONGs e organismos oficiais com conferência de dados contra fraudes.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white">100% Gratuito</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nenhum processo seletivo cobra valores por M-Pesa. Candidatura transparente para todos.
              </p>
            </div>
          </div>
        </div>

        {/* 6. Dual Action Callouts: Candidates & Organizations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Candidates CTA */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">
                À Procura da Sua Próxima Oportunidade?
              </h3>
              <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed">
                Crie o seu perfil gratuito, anexe o seu CV em PDF e candidate-se com um clique às melhores vagas e bolsas nacionais e internacionais.
              </p>
            </div>

            <button
              onClick={() => {
                setAuthModalTab('register');
                setAuthDefaultRole('candidate');
                setIsAuthModalOpen(true);
              }}
              className="px-6 py-3.5 rounded-2xl bg-white text-emerald-950 hover:bg-emerald-50 font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer self-start"
            >
              <span>Criar Conta de Candidato</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Organization CTA */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">
                Empresa ou Instituição a Recrutar?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Divulgue as suas vagas, estágios ou concursos para milhares de talentos qualificados em todo o território nacional.
              </p>
            </div>

            <button
              onClick={() => {
                setAuthModalTab('register');
                setAuthDefaultRole('organization');
                setIsAuthModalOpen(true);
              }}
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer self-start"
            >
              <span>Registar Organização</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MainAppContent: React.FC = () => {
  const { activeView, setActiveView, setFilters, filters } = useApp();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <div id="portal-root" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main View Router */}
      <main className="flex-1">
        {activeView === 'home' && <HomePage />}
        {activeView === 'opportunities' && <OpportunitiesListView />}
        {activeView === 'opportunity_detail' && <OpportunityDetailView />}
        {activeView === 'candidate_dashboard' && <CandidateDashboard />}
        {activeView === 'org_dashboard' && <OrganizationDashboard />}
        {activeView === 'publish_opportunity' && <PublishOpportunityView />}
        {activeView === 'admin_dashboard' && <AdminDashboard />}
        {activeView === 'how_it_works' && <HowItWorks />}
      </main>

      {/* Global Modals */}
      <AuthModal />
      <ApplyModal />
      <ShareModal />
      <ReportModal />
      <ToastNotification />

      {/* Professional Footer */}
      <footer id="portal-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Column 1: Brand & Mozambique Flag Motif */}
            <div className="space-y-4">
              <div 
                onClick={() => { setActiveView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="cursor-pointer inline-block"
              >
                <Logo size="md" variant="light" />
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                A plataforma central de oportunidades que conecta jovens, profissionais e instituições para o desenvolvimento de Moçambique.
              </p>

              {/* Mozambique Flag Ribbon */}
              <div className="flex h-1.5 w-36 rounded-full overflow-hidden">
                <div className="flex-1 bg-[#009639]" title="Verde"></div>
                <div className="flex-1 bg-[#000000]" title="Preto"></div>
                <div className="flex-1 bg-[#FCD116]" title="Amarelo"></div>
                <div className="flex-1 bg-[#DA291C]" title="Vermelho"></div>
              </div>
            </div>

            {/* Column 2: Quick Categories */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Categorias Principais
              </h4>
              <ul className="space-y-2 text-xs">
                {Object.keys(CATEGORY_METADATA).slice(0, 6).map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        setFilters({ ...filters, category: cat as any });
                        setActiveView('opportunities');
                      }}
                      className="hover:text-emerald-400 transition-colors text-left cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Provinces */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Por Província
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-xs">
                {Object.keys(MOZAMBIQUE_PROVINCES).slice(0, 8).map(prov => (
                  <li key={prov}>
                    <button
                      onClick={() => {
                        setFilters({ ...filters, province: prov as any });
                        setActiveView('opportunities');
                      }}
                      className="hover:text-emerald-400 transition-colors text-left cursor-pointer truncate max-w-[120px]"
                    >
                      {prov}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Institutional & Safety */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Informações & Apoio
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    onClick={() => setActiveView('how_it_works')}
                    className="hover:text-emerald-400 transition-colors text-left cursor-pointer"
                  >
                    Como Funciona a Plataforma
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveView('how_it_works')}
                    className="hover:text-emerald-400 transition-colors text-left cursor-pointer"
                  >
                    Segurança e Prevenção de Fraudes
                  </button>
                </li>
                <li>
                  <span className="text-slate-500 block pt-1">
                    Suporte Nacional:
                  </span>
                  <a href="mailto:suporte@oportunidades.co.mz" className="text-emerald-400 hover:underline">
                    suporte@oportunidades.co.mz
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Guarantee */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              © {new Date().getFullYear()} Oportunidades Moçambique. Todos os direitos reservados.
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Vagas 100% Gratuitas e Verificadas
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
