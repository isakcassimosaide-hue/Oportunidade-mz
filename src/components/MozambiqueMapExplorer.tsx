import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Building2,
  ChevronRight,
  Sparkles,
  Search,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Layers,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES } from '../data/mozambiqueData';
import { MozambiqueProvince, Opportunity } from '../types';

interface ProvinceMeta {
  name: MozambiqueProvince;
  shortCode: string;
  region: 'Norte' | 'Centro' | 'Sul';
  capital: string;
  keySectors: string[];
  description: string;
  // SVG coordinates for visual representation
  svgPath: string;
  labelPos: { x: number; y: number };
  badgePos: { x: number; y: number };
}

// Mozambique 11 Provinces with customized, stylized geographic SVG paths scaled in a 440x600 coordinate viewbox
const PROVINCES_DATA: ProvinceMeta[] = [
  {
    name: 'Niassa',
    shortCode: 'NS',
    region: 'Norte',
    capital: 'Lichinga',
    keySectors: ['Agricultura & Silvicultura', 'ONGs & Desenvolvimento', 'Educação', 'Conservação'],
    description: 'Maior província em extensão territorial, com forte potencial agro-florestal, reservas naturais e comércio transfronteiriço.',
    // North-West
    svgPath: 'M 145 28 L 220 30 L 225 90 L 195 145 L 140 148 L 105 95 Z',
    labelPos: { x: 165, y: 85 },
    badgePos: { x: 165, y: 105 }
  },
  {
    name: 'Cabo Delgado',
    shortCode: 'CD',
    region: 'Norte',
    capital: 'Pemba',
    keySectors: ['Energia, Petróleo & Gás', 'Ajuda Humanitária', 'Construção Civil', 'Logística'],
    description: 'Polo energético nacional com grandes projetos de gás natural liquefeito (LNG), programas humanitários e desenvolvimento costeiro.',
    // North-East
    svgPath: 'M 220 30 L 315 45 L 305 135 L 245 130 L 225 90 Z',
    labelPos: { x: 265, y: 80 },
    badgePos: { x: 265, y: 100 }
  },
  {
    name: 'Nampula',
    shortCode: 'NP',
    region: 'Norte',
    capital: 'Nampula',
    keySectors: ['Comércio & Logística Portuária', 'Agro-negócio', 'Saúde & Educação', 'Banca'],
    description: 'A província mais populosa do país, centro econômico do norte e hub do Corredor de Desenvolvimento de Nacala.',
    // East coast below Cabo Delgado
    svgPath: 'M 225 90 L 245 130 L 305 135 L 340 185 L 300 240 L 220 205 L 195 145 Z',
    labelPos: { x: 265, y: 175 },
    badgePos: { x: 265, y: 195 }
  },
  {
    name: 'Tete',
    shortCode: 'TT',
    region: 'Centro',
    capital: 'Tete',
    keySectors: ['Mineração & Carvão', 'Energia Hidroelétrica', 'Engenharia', 'Transportes'],
    description: 'Coração mineral e energético de Moçambique, sede da Hidroelétrica de Cahora Bassa e grandes indústrias extrativas.',
    // Inland West
    svgPath: 'M 50 165 L 140 148 L 195 145 L 180 220 L 125 240 L 80 230 Z',
    labelPos: { x: 125, y: 190 },
    badgePos: { x: 125, y: 210 }
  },
  {
    name: 'Zambézia',
    shortCode: 'ZB',
    region: 'Centro',
    capital: 'Quelimane',
    keySectors: ['Agropecuária & Chá', 'Pescas & Aquacultura', 'Saúde Pública', 'Construção'],
    description: 'Segunda província mais populosa, fértil bacia agrícola com grande relevância na produção alimentar e projetos sociais.',
    // Center East
    svgPath: 'M 180 220 L 220 205 L 300 240 L 270 305 L 190 295 L 170 250 Z',
    labelPos: { x: 235, y: 260 },
    badgePos: { x: 235, y: 280 }
  },
  {
    name: 'Manica',
    shortCode: 'MN',
    region: 'Centro',
    capital: 'Chimoio',
    keySectors: ['Fruticultura & Agroindústria', 'Turismo Ecológico', 'Mineração Artesanal', 'Logística'],
    description: 'Importante corredor rodoviário e ferroviário Beira-Machipanda, clima temperado favorável ao agro-negócio de exportação.',
    // Center West below Tete
    svgPath: 'M 100 250 L 170 250 L 165 340 L 105 345 L 90 290 Z',
    labelPos: { x: 130, y: 295 },
    badgePos: { x: 130, y: 315 }
  },
  {
    name: 'Sofala',
    shortCode: 'SF',
    region: 'Centro',
    capital: 'Beira',
    keySectors: ['Porto & Navegação', 'Transporte Ferroviário', 'Engenharia Civil', 'Comércio Internacional'],
    description: 'Abrigando a segunda maior cidade (Beira), constitui a principal porta logística para o interior do país, Zimbabué e Maláui.',
    // Center East coast below Zambezia
    svgPath: 'M 170 250 L 190 295 L 270 305 L 235 375 L 165 340 Z',
    labelPos: { x: 205, y: 330 },
    badgePos: { x: 205, y: 350 }
  },
  {
    name: 'Inhambane',
    shortCode: 'IN',
    region: 'Sul',
    capital: 'Inhambane',
    keySectors: ['Turismo & Hotelaria', 'Gás Natural (Pande/Temane)', 'Pescas', 'Artesanato & Serviços'],
    description: 'Capital do turismo com praias de renome mundial (Tofo, Vilankulo, Bazaruto) e exploração sustentável de gás natural.',
    // South East coast
    svgPath: 'M 165 340 L 235 375 L 210 455 L 155 450 L 145 390 Z',
    labelPos: { x: 185, y: 410 },
    badgePos: { x: 185, y: 430 }
  },
  {
    name: 'Gaza',
    shortCode: 'GZ',
    region: 'Sul',
    capital: 'Xai-Xai',
    keySectors: ['Regadio do Limpopo', 'Arroz & Hortícolas', 'Turismo de Praia', 'Construção'],
    description: 'Berço do maior perímetro irrigado do país (Chókwè), forte vocação agrícola e ligação estratégica com a África do Sul.',
    // South West inland
    svgPath: 'M 90 375 L 145 390 L 155 450 L 140 505 L 85 470 L 80 410 Z',
    labelPos: { x: 115, y: 440 },
    badgePos: { x: 115, y: 460 }
  },
  {
    name: 'Maputo Província',
    shortCode: 'MP',
    region: 'Sul',
    capital: 'Matola',
    keySectors: ['Parque Industrial', 'Manufatura & Fundição', 'Bebidas & Alimentos', 'Logística'],
    description: 'Maior polo industrial nacional, sede do Parque de Beluluane, porto de águas profundas e grandes fábricas na Matola.',
    // Far South surround
    svgPath: 'M 75 490 L 135 510 L 130 575 L 60 550 Z',
    labelPos: { x: 95, y: 535 },
    badgePos: { x: 95, y: 555 }
  },
  {
    name: 'Maputo Cidade',
    shortCode: 'MC',
    region: 'Sul',
    capital: 'Maputo',
    keySectors: ['TI & Telecomunicações', 'Banca & Seguros', 'Embaixadas & ONGs', 'Sedes Corporativas'],
    description: 'Capital política e financeira de Moçambique, concentra sedes de ministérios, corporações multinacionais e universidades.',
    // Coastal capital dot on Maputo Bay
    svgPath: 'M 128 535 L 148 532 L 146 552 L 126 550 Z',
    labelPos: { x: 155, y: 545 },
    badgePos: { x: 155, y: 565 }
  }
];

export const MozambiqueMapExplorer: React.FC = () => {
  const { opportunities, setFilters, filters, setActiveView, setSelectedOpportunity } = useApp();
  const [selectedProvinceName, setSelectedProvinceName] = useState<MozambiqueProvince>('Maputo Cidade');
  const [hoveredProvinceName, setHoveredProvinceName] = useState<MozambiqueProvince | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<'Todas' | 'Norte' | 'Centro' | 'Sul'>('Todas');
  const [searchFilter, setSearchFilter] = useState('');

  // Calculate opportunity counts by province
  const opportunitiesByProvince = useMemo(() => {
    const counts: Record<string, number> = {};
    PROVINCES_DATA.forEach(p => {
      counts[p.name] = 0;
    });
    counts['Nacional (Várias Províncias)'] = 0;
    counts['Remoto'] = 0;

    opportunities.forEach(opp => {
      if (opp.status === 'active') {
        if (counts[opp.province] !== undefined) {
          counts[opp.province]++;
        } else {
          counts[opp.province] = 1;
        }
      }
    });

    return counts;
  }, [opportunities]);

  const maxCount = useMemo(() => {
    const values = Object.values(opportunitiesByProvince) as number[];
    return Math.max(...values, 1);
  }, [opportunitiesByProvince]);

  const activeProvince = useMemo(() => {
    return PROVINCES_DATA.find(p => p.name === (hoveredProvinceName || selectedProvinceName)) || PROVINCES_DATA[0];
  }, [selectedProvinceName, hoveredProvinceName]);

  // Filtered preview opportunities for currently selected province
  const provinceOpportunities = useMemo(() => {
    return opportunities.filter(
      opp =>
        opp.status === 'active' &&
        (opp.province === activeProvince.name ||
          opp.province === 'Nacional (Várias Províncias)' ||
          opp.province === 'Remoto')
    ).slice(0, 3);
  }, [opportunities, activeProvince]);

  // Handler to filter catalog by province
  const handleApplyProvinceFilter = (provinceName: MozambiqueProvince | 'Todas') => {
    setFilters(prev => ({
      ...prev,
      province: provinceName,
      district: 'Todos'
    }));
    setActiveView('opportunities');
    
    // Smooth scroll to catalog
    setTimeout(() => {
      const el = document.getElementById('opportunities-results-section') || document.getElementById('opportunities-page');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Color intensity calculation helper
  const getProvinceColor = (provinceName: MozambiqueProvince, isSelected: boolean, isHovered: boolean) => {
    const count = opportunitiesByProvince[provinceName] || 0;
    
    if (isSelected) {
      return 'fill-emerald-600 stroke-emerald-950 stroke-2';
    }
    if (isHovered) {
      return 'fill-emerald-500 stroke-emerald-800 stroke-2';
    }

    if (count === 0) {
      return 'fill-slate-100 stroke-slate-300 hover:fill-emerald-200';
    }
    const ratio = count / maxCount;
    if (ratio > 0.6) {
      return 'fill-emerald-500 stroke-emerald-700 hover:fill-emerald-600';
    }
    if (ratio > 0.3) {
      return 'fill-emerald-400 stroke-emerald-600 hover:fill-emerald-500';
    }
    return 'fill-emerald-300 stroke-emerald-500 hover:fill-emerald-400';
  };

  // Filtered list of provinces for quick browsing
  const filteredProvinces = useMemo(() => {
    return PROVINCES_DATA.filter(p => {
      const matchRegion = selectedRegion === 'Todas' || p.region === selectedRegion;
      const matchSearch =
        !searchFilter ||
        p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        p.capital.toLowerCase().includes(searchFilter.toLowerCase()) ||
        p.keySectors.some(s => s.toLowerCase().includes(searchFilter.toLowerCase()));
      return matchRegion && matchSearch;
    });
  }, [selectedRegion, searchFilter]);

  const totalActive = useMemo(() => {
    return opportunities.filter(o => o.status === 'active').length;
  }, [opportunities]);

  return (
    <section id="mozambique-map-section" className="space-y-6">
      {/* Header with Title and Region Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-[11px] font-bold border border-emerald-200/80 mb-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>Distribuição Geográfica Nacional</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Oportunidades por Província
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Clique no mapa interativo de Moçambique ou nas províncias abaixo para filtrar vagas e bolsas na sua região.
          </p>
        </div>

        {/* Region selector tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200/80 self-start md:self-auto overflow-x-auto max-w-full">
          {(['Todas', 'Norte', 'Centro', 'Sul'] as const).map(reg => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedRegion === reg
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {reg === 'Todas' ? 'Todas as Regiões' : `Região ${reg}`}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Map & Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Map Canvas (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 rounded-3xl p-5 sm:p-6 text-white shadow-xl border border-slate-800 relative overflow-hidden flex flex-col justify-between min-h-[540px]">
          {/* Ambient Map Glow */}
          <div className="absolute top-10 right-10 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Top Map Bar */}
          <div className="flex items-center justify-between relative z-10 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                Mapa de Moçambique
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
              11 Províncias • {totalActive} Vagas
            </div>
          </div>

          {/* SVG Map Container */}
          <div className="relative flex items-center justify-center my-auto py-2 z-10">
            <svg
              viewBox="40 10 320 580"
              className="w-full max-h-[460px] drop-shadow-md select-none"
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4))' }}
            >
              {/* Regional Watermark Guides */}
              <text x="320" y="100" fill="#475569" fontSize="10" fontWeight="bold" textAnchor="end">NORTE</text>
              <text x="320" y="280" fill="#475569" fontSize="10" fontWeight="bold" textAnchor="end">CENTRO</text>
              <text x="320" y="450" fill="#475569" fontSize="10" fontWeight="bold" textAnchor="end">SUL</text>

              {/* Canal de Moçambique label */}
              <text
                x="310"
                y="380"
                fill="#334155"
                fontSize="8"
                fontWeight="bold"
                letterSpacing="2"
                transform="rotate(65, 310, 380)"
              >
                OCEANO ÍNDICO
              </text>

              {/* Province SVG Polygons */}
              {PROVINCES_DATA.map(p => {
                const isSelected = selectedProvinceName === p.name;
                const isHovered = hoveredProvinceName === p.name;
                const count = opportunitiesByProvince[p.name] || 0;
                const colorClasses = getProvinceColor(p.name, isSelected, isHovered);

                return (
                  <g
                    key={p.name}
                    className="cursor-pointer transition-all duration-200 group"
                    onClick={() => setSelectedProvinceName(p.name)}
                    onMouseEnter={() => setHoveredProvinceName(p.name)}
                    onMouseLeave={() => setHoveredProvinceName(null)}
                  >
                    {/* Main Province Shape */}
                    <path
                      d={p.svgPath}
                      className={`${colorClasses} transition-all duration-150 cursor-pointer`}
                      strokeWidth={isSelected ? '2.5' : isHovered ? '2' : '1.2'}
                    />

                    {/* Province Label & Code */}
                    <text
                      x={p.labelPos.x}
                      y={p.labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9"
                      fontWeight="bold"
                      className={
                        isSelected
                          ? 'fill-white'
                          : count > 0
                          ? 'fill-slate-900 group-hover:fill-white'
                          : 'fill-slate-600'
                      }
                      style={{ pointerEvents: 'none' }}
                    >
                      {p.shortCode}
                    </text>

                    {/* Opportunity Count Marker Pill */}
                    {count > 0 && (
                      <g transform={`translate(${p.badgePos.x}, ${p.badgePos.y})`}>
                        <rect
                          x="-10"
                          y="-7"
                          width="20"
                          height="14"
                          rx="7"
                          fill={isSelected ? '#0f172a' : '#1e293b'}
                          stroke={isSelected ? '#34d399' : '#475569'}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="3"
                          textAnchor="middle"
                          fontSize="8"
                          fontWeight="bold"
                          fill="#ffffff"
                          style={{ pointerEvents: 'none' }}
                        >
                          {count}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Legend */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 relative z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-emerald-600 border border-emerald-400"></span>
              <span>Selecionada</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-emerald-400"></span>
              <span>Com Vagas</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-slate-200"></span>
              <span>Sem Vagas</span>
            </div>
          </div>
        </div>

        {/* Right Column: Selected Province Detail & Quick Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Spotlight Card for the Selected Province */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold border border-emerald-200">
                    Região {activeProvince.region}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Capital: <strong>{activeProvince.capital}</strong>
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Província de {activeProvince.name}</span>
                  <span className="text-sm font-bold text-slate-400">({activeProvince.shortCode})</span>
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-xl">
                  {activeProvince.description}
                </p>
              </div>

              {/* Big Count Badge & Filter CTA */}
              <div className="flex flex-col sm:items-end gap-2 bg-slate-50 sm:bg-transparent p-4 sm:p-0 rounded-2xl border sm:border-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <span className="text-3xl font-black text-emerald-700">
                    {opportunitiesByProvince[activeProvince.name] || 0}
                  </span>
                  <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Vagas Disponíveis
                  </span>
                </div>

                <button
                  onClick={() => handleApplyProvinceFilter(activeProvince.name)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Explorar Vagas em {activeProvince.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Key Economic Sectors */}
            <div className="py-4 border-b border-slate-100 space-y-2">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                Principais Áreas com Demanda de Talento
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeProvince.keySectors.map((sector, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/60"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{sector}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Live Opportunities Preview in this Province */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-800">
                  Oportunidades Recentes na Província ({provinceOpportunities.length})
                </span>
                {provinceOpportunities.length > 0 && (
                  <button
                    onClick={() => handleApplyProvinceFilter(activeProvince.name)}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    Ver todas &rarr;
                  </button>
                )}
              </div>

              {provinceOpportunities.length === 0 ? (
                <div className="py-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-500 space-y-1">
                  <p className="text-xs font-medium">Nenhuma vaga específica registada neste momento para {activeProvince.name}.</p>
                  <p className="text-[11px] text-slate-400">Pode explorar vagas com regime <strong>Remoto</strong> ou <strong>Nacional</strong> que cobrem todo o país.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {provinceOpportunities.map(opp => (
                    <div
                      key={opp.id}
                      onClick={() => {
                        setSelectedOpportunity(opp);
                        setActiveView('opportunity_detail');
                      }}
                      className="group p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                            {opp.category}
                          </span>
                          <span className="text-xs text-slate-400 font-medium truncate">
                            {opp.organizationName}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                          {opp.title}
                        </h4>
                        <div className="flex items-center gap-3 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {opp.district ? `${opp.district}, ${opp.province}` : opp.province}
                          </span>
                          <span>•</span>
                          <span>{opp.workType}</span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <div className="w-8 h-8 rounded-xl bg-white group-hover:bg-emerald-600 text-slate-400 group-hover:text-white flex items-center justify-center border border-slate-200 group-hover:border-emerald-600 transition-all shadow-2xs">
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Province Matrix & Search Grid */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Todas as 11 Províncias + Nacional
                </h4>
              </div>

              {/* Quick search province input */}
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={e => setSearchFilter(e.target.value)}
                  placeholder="Pesquisar província..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                />
              </div>
            </div>

            {/* Provinces Pills / Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredProvinces.map(p => {
                const count = opportunitiesByProvince[p.name] || 0;
                const isSelected = selectedProvinceName === p.name;

                return (
                  <button
                    key={p.name}
                    onClick={() => {
                      setSelectedProvinceName(p.name);
                    }}
                    onDoubleClick={() => handleApplyProvinceFilter(p.name)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400 shadow-xs'
                        : 'bg-slate-50/70 hover:bg-slate-100 border-slate-200/70 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                        {p.shortCode}
                      </span>
                      <span
                        className={`text-xs font-black px-2 py-0.5 rounded-full ${
                          count > 0
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {count}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        Cap: {p.capital}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Remote & National Quick Cards */}
              <button
                onClick={() => handleApplyProvinceFilter('Remoto')}
                className="p-3 rounded-2xl text-left border border-slate-200/70 bg-slate-50/70 hover:bg-slate-100 transition-all cursor-pointer flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                    REM
                  </span>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-blue-600 text-white">
                    {opportunitiesByProvince['Remoto'] || 0}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 truncate">100% Remoto</div>
                  <div className="text-[10px] text-slate-500 truncate">Trabalhe de casa</div>
                </div>
              </button>

              <button
                onClick={() => handleApplyProvinceFilter('Nacional (Várias Províncias)')}
                className="p-3 rounded-2xl text-left border border-slate-200/70 bg-slate-50/70 hover:bg-slate-100 transition-all cursor-pointer flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                    NAC
                  </span>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-amber-600 text-white">
                    {opportunitiesByProvince['Nacional (Várias Províncias)'] || 0}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 truncate">Nacional</div>
                  <div className="text-[10px] text-slate-500 truncate">Várias províncias</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
