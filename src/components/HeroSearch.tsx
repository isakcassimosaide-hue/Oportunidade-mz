import React from 'react';
import {
  Search,
  MapPin,
  Tag,
  Briefcase,
  SlidersHorizontal,
  CheckCircle2,
  Building2,
  Users,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES, CATEGORY_METADATA } from '../data/mozambiqueData';
import { MozambiqueProvince, OpportunityCategory } from '../types';

export const HeroSearch: React.FC = () => {
  const { filters, setFilters, setActiveView, opportunities } = useApp();

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const province = e.target.value as MozambiqueProvince | 'Todas';
    setFilters(prev => ({
      ...prev,
      province,
      district: 'Todos'
    }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveView('opportunities');
    // Scroll to results
    const el = document.getElementById('opportunities-results-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const setQuickTag = (tag: string, cat?: OpportunityCategory, prov?: MozambiqueProvince) => {
    setFilters(prev => ({
      ...prev,
      searchQuery: tag,
      category: cat || prev.category,
      province: prov || prev.province
    }));
    setActiveView('opportunities');
  };

  const availableDistricts =
    filters.province !== 'Todas' && MOZAMBIQUE_PROVINCES[filters.province as MozambiqueProvince]
      ? MOZAMBIQUE_PROVINCES[filters.province as MozambiqueProvince]
      : [];

  const activeOppsCount = opportunities.filter(o => o.status === 'active').length;

  return (
    <section id="hero-search-section" className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Decorative subtle national glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* National badge */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs text-slate-300 backdrop-blur-md shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Conectando talentos moçambicanos de <strong>Cabo Delgado a Maputo</strong></span>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Descubra as Melhores <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400">Oportunidades em Moçambique</span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            Empregos, estágios profissionais, bolsas de estudo nacionais e internacionais, formações gratuitas, financiamento e concursos em todas as províncias.
          </p>
        </div>

        {/* Multi-Field Search Card */}
        <div className="bg-white rounded-2xl md:rounded-3xl p-3 sm:p-5 shadow-2xl border border-slate-100 text-slate-900 max-w-5xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-3">
            {/* Keyword Input */}
            <div className="sm:col-span-4 relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="hero-input-keyword"
                type="text"
                value={filters.searchQuery}
                onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Cargo, empresa, habilidade (ex: Engenheiro, Gestão, TI)"
                className="w-full pl-11 pr-3 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-900 placeholder:text-slate-400 transition-all font-medium"
              />
            </div>

            {/* Category Select */}
            <div className="sm:col-span-3 relative flex items-center">
              <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <select
                id="hero-select-category"
                value={filters.category}
                onChange={e => setFilters(prev => ({ ...prev, category: e.target.value as any }))}
                className="w-full pl-10 pr-8 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 appearance-none font-medium truncate"
              >
                <option value="Todas">Todas as Categorias</option>
                {Object.keys(CATEGORY_METADATA).map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Province Select */}
            <div className="sm:col-span-3 relative flex items-center">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <select
                id="hero-select-province"
                value={filters.province}
                onChange={handleProvinceChange}
                className="w-full pl-10 pr-8 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-slate-800 appearance-none font-medium truncate"
              >
                <option value="Todas">Todas as Províncias</option>
                {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Submit Button */}
            <div className="sm:col-span-2">
              <button
                id="hero-search-submit-btn"
                type="submit"
                className="w-full h-full min-h-[46px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-semibold text-sm shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Pesquisar</span>
              </button>
            </div>

            {/* Optional Cascading District Selector when Province is selected */}
            {filters.province !== 'Todas' && availableDistricts.length > 0 && (
              <div className="sm:col-span-12 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Distritos em {filters.province}:
                </span>
                <select
                  id="hero-select-district"
                  value={filters.district}
                  onChange={e => setFilters(prev => ({ ...prev, district: e.target.value }))}
                  className="py-1.5 px-3 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Todos">Todos os Distritos ({availableDistricts.length})</option>
                  {availableDistricts.map(dist => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
                {filters.district !== 'Todos' && (
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                    Filtrando por: {filters.district}
                  </span>
                )}
              </div>
            )}
          </form>

          {/* Quick Filter Tags / Trending searches */}
          <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Tendências:
            </span>
            <button
              type="button"
              onClick={() => setQuickTag('Vodacom')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Vodacom
            </button>
            <button
              type="button"
              onClick={() => setQuickTag('', 'Estágio', 'Sofala')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Estágios Beira
            </button>
            <button
              type="button"
              onClick={() => setQuickTag('Chevening', 'Bolsa de estudo')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Bolsas Mestrado UK
            </button>
            <button
              type="button"
              onClick={() => setQuickTag('Tecnologia', 'Formação e cursos')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Cursos Grátis UEM
            </button>
            <button
              type="button"
              onClick={() => setQuickTag('Financiamento', 'Financiamento', 'Cabo Delgado')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Fundos Cabo Delgado
            </button>
          </div>
        </div>

        {/* Portal Key Trust Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800 text-center">
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeOppsCount}+
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Oportunidades Ativas</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
              11
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Províncias Cobertas</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
              100%
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Gratuito p/ Candidatos</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-teal-400">
              Verificadas
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Empresas e Instituições</div>
          </div>
        </div>
      </div>
    </section>
  );
};
