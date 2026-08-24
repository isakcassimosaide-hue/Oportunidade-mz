import React from 'react';
import {
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Rocket,
  Coins,
  HeartHandshake,
  Trophy,
  Globe,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORY_METADATA } from '../data/mozambiqueData';
import { OpportunityCategory } from '../types';

export const CategoryFilterBar: React.FC = () => {
  const { filters, setFilters, opportunities, setActiveView } = useApp();

  const getCategoryIcon = (iconName: string) => {
    const props = { className: 'w-5 h-5' };
    switch (iconName) {
      case 'Briefcase': return <Briefcase {...props} />;
      case 'GraduationCap': return <GraduationCap {...props} />;
      case 'Award': return <Award {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'Rocket': return <Rocket {...props} />;
      case 'Coins': return <Coins {...props} />;
      case 'HeartHandshake': return <HeartHandshake {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      case 'Globe': return <Globe {...props} />;
      default: return <Briefcase {...props} />;
    }
  };

  const getCategoryCount = (category: OpportunityCategory) => {
    return opportunities.filter(o => o.status === 'active' && o.category === category).length;
  };

  const handleSelectCategory = (cat: OpportunityCategory | 'Todas') => {
    setFilters(prev => ({
      ...prev,
      category: prev.category === cat ? 'Todas' : cat
    }));
    setActiveView('opportunities');
  };

  return (
    <section id="categories-bar-section" className="py-10 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-emerald-600">
              Categorias
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Explore por Tipo de Oportunidade
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 sm:mt-0">
            Mais de 9 áreas estratégicas para o desenvolvimento nacional
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* All button */}
          <button
            onClick={() => handleSelectCategory('Todas')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
              filters.category === 'Todas'
                ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 shadow-xs'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
              filters.category === 'Todas' ? 'bg-slate-800 text-emerald-400' : 'bg-slate-100 text-slate-700'
            }`}>
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Todas as Vagas</div>
              <div className={`text-xs mt-0.5 ${filters.category === 'Todas' ? 'text-slate-300' : 'text-slate-500'}`}>
                {opportunities.filter(o => o.status === 'active').length} ativas
              </div>
            </div>
          </button>

          {/* Individual Category Cards */}
          {(Object.keys(CATEGORY_METADATA) as OpportunityCategory[]).map(catKey => {
            const meta = CATEGORY_METADATA[catKey];
            const isSelected = filters.category === catKey;
            const count = getCategoryCount(catKey);

            return (
              <button
                key={catKey}
                onClick={() => handleSelectCategory(catKey)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-md'
                    : 'bg-white border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/20 text-slate-800 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                    isSelected
                      ? 'bg-emerald-800 text-white'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}>
                    {getCategoryIcon(meta.iconName)}
                  </div>
                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-semibold text-sm leading-snug line-clamp-1">{meta.label}</div>
                  <div className={`text-xs mt-0.5 ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                    {count} {count === 1 ? 'oportunidade' : 'oportunidades'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
