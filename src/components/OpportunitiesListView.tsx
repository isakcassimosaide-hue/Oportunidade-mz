import React, { useState } from 'react';
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  SlidersHorizontal,
  X,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OpportunityCard } from './OpportunityCard';
import { MOZAMBIQUE_PROVINCES, CATEGORY_METADATA } from '../data/mozambiqueData';
import {
  MozambiqueProvince,
  OpportunityCategory,
  EducationLevel,
  WorkType
} from '../types';

export const OpportunitiesListView: React.FC = () => {
  const {
    filteredOpportunities,
    filters,
    setFilters,
    resetFilters,
    setSelectedOpportunity,
    setActiveView
  } = useApp();

  const [sortBy, setSortBy] = useState<'recent' | 'deadline' | 'views'>('recent');
  const [showMobileFilterModal, setShowMobileFilterModal] = useState(false);

  // Sorting
  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'deadline') {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    }
    if (sortBy === 'views') {
      return (b.viewsCount || 0) - (a.viewsCount || 0);
    }
    return 0;
  });

  const availableDistricts = filters.province && filters.province !== 'Todas as Províncias'
    ? MOZAMBIQUE_PROVINCES[filters.province as MozambiqueProvince] || []
    : [];

  const hasActiveFilters =
    Boolean(filters.query) ||
    Boolean(filters.province && filters.province !== 'Todas as Províncias') ||
    Boolean(filters.category && filters.category !== 'Todas') ||
    Boolean(filters.workType && filters.workType !== 'Todos') ||
    Boolean(filters.featuredOnly);

  return (
    <div id="opportunities-catalog-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Title & Search Row */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Explorar Oportunidades
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Encontre empregos, estágios, bolsas de estudo e financiamento disponíveis em Moçambique.
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="text-xs font-semibold text-slate-500">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="py-2 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="recent">Mais Recentes</option>
                <option value="deadline">Prazo a Terminar</option>
                <option value="views">Mais Populares</option>
              </select>
            </div>
          </div>

          {/* Quick Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
            {/* Search Input */}
            <div className="relative flex items-center sm:col-span-2 md:col-span-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
              <input
                type="text"
                value={filters.query || ''}
                onChange={e => setFilters({ ...filters, query: e.target.value })}
                placeholder="Cargo, palavra-chave..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            {/* Category Select */}
            <div>
              <select
                value={filters.category || 'Todas'}
                onChange={e => setFilters({ ...filters, category: e.target.value as OpportunityCategory })}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
            <div>
              <select
                value={filters.province || 'Todas as Províncias'}
                onChange={e => {
                  const p = e.target.value;
                  setFilters({
                    ...filters,
                    province: p as any,
                    district: 'Todos os Distritos'
                  });
                }}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Todas as Províncias">Todas as Províncias</option>
                {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            {/* Work Type */}
            <div>
              <select
                value={filters.workType || 'Todos'}
                onChange={e => setFilters({ ...filters, workType: e.target.value as WorkType })}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Todos">Todos os Regimes</option>
                <option value="Presencial">Presencial</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Remoto">100% Remoto</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500">Filtros Ativos:</span>
              {filters.query && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                  "{filters.query}"
                  <button onClick={() => setFilters({ ...filters, query: '' })}>
                    <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
                  </button>
                </span>
              )}
              {filters.province && filters.province !== 'Todas as Províncias' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium">
                  {filters.province}
                  <button onClick={() => setFilters({ ...filters, province: 'Todas as Províncias', district: 'Todos os Distritos' })}>
                    <X className="w-3 h-3 text-emerald-600 hover:text-emerald-950" />
                  </button>
                </span>
              )}
              {filters.category && filters.category !== 'Todas' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">
                  {filters.category}
                  <button onClick={() => setFilters({ ...filters, category: 'Todas' })}>
                    <X className="w-3 h-3 text-blue-600 hover:text-blue-950" />
                  </button>
                </span>
              )}
              {filters.workType && filters.workType !== 'Todos' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-medium">
                  {filters.workType}
                  <button onClick={() => setFilters({ ...filters, workType: 'Todos' })}>
                    <X className="w-3 h-3 text-purple-600 hover:text-purple-950" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-rose-600 hover:underline ml-2"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </div>

        {/* Results Counter & Listings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="font-semibold text-slate-700">
              {sortedOpportunities.length} oportunidades encontradas
            </span>
          </div>

          {sortedOpportunities.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900">Nenhuma oportunidade corresponde aos filtros</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">
                Tente ajustar os critérios de pesquisa, escolher outra província ou remover alguns filtros aplicados.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20"
              >
                Ver Todas as Oportunidades
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sortedOpportunities.map(opportunity => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  onSelect={opp => {
                    setSelectedOpportunity(opp);
                    setActiveView('opportunity_detail');
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
