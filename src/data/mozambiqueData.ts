import { MozambiqueProvince, OpportunityCategory, Opportunity, User, Application } from '../types';

export const MOZAMBIQUE_PROVINCES: Record<MozambiqueProvince, string[]> = {
  'Maputo Cidade': [
    'KaMpfumo',
    'Nlhamankulu',
    'KaMaxakeni',
    'KaMavota',
    'KaMubukwana',
    'KaTembe',
    'KaNyaka'
  ],
  'Maputo Província': [
    'Cidade da Matola',
    'Boane',
    'Magude',
    'Manhiça',
    'Marracuene',
    'Matutuíne',
    'Moamba',
    'Namaacha'
  ],
  'Gaza': [
    'Cidade de Xai-Xai',
    'Distrito de Xai-Xai',
    'Chibuto',
    'Chókwè',
    'Bilene',
    'Guijá',
    'Mabalane',
    'Manjacaze',
    'Massangena',
    'Massingir',
    'Chicualacuala',
    'Chigubo',
    'Limpopo',
    'Mapai'
  ],
  'Inhambane': [
    'Cidade de Inhambane',
    'Cidade da Maxixe',
    'Morrumbene',
    'Massinga',
    'Vilankulo',
    'Inhassoro',
    'Govuro',
    'Panda',
    'Homoíne',
    'Jangamo',
    'Zavala',
    'Mabote',
    'Funhalouro'
  ],
  'Sofala': [
    'Cidade da Beira',
    'Dondo',
    'Nhamatanda',
    'Búzi',
    'Chibabava',
    'Gorongosa',
    'Marínguè',
    'Caia',
    'Chemba',
    'Cheringoma',
    'Marromeu',
    'Machanga',
    'Muanza'
  ],
  'Manica': [
    'Cidade de Chimoio',
    'Gondola',
    'Sussundenga',
    'Manica',
    'Mossurize',
    'Báruè',
    'Guro',
    'Macossa',
    'Tambara',
    'Macate',
    'Vanduzi'
  ],
  'Tete': [
    'Cidade de Tete',
    'Moatize',
    'Changara',
    'Cahora Bassa (Songo)',
    'Angónia',
    'Tsangano',
    'Macanga',
    'Marávia',
    'Chifunde',
    'Zumbo',
    'Mutarara',
    'Dôa',
    'Marara',
    'Chiúta'
  ],
  'Zambézia': [
    'Cidade de Quelimane',
    'Mocuba',
    'Gurué',
    'Alto Molócuè',
    'Milange',
    'Morrumbala',
    'Nicoadala',
    'Namacurra',
    'Maganja da Costa',
    'Pebane',
    'Inhassunge',
    'Chinde',
    'Gilé',
    'Ile',
    'Lugela',
    'Mopeia',
    'Derre',
    'Luabo',
    'Mulevala',
    'Mocubela'
  ],
  'Nampula': [
    'Cidade de Nampula',
    'Nacala-Porto',
    'Ilha de Moçambique',
    'Angoche',
    'Monapo',
    'Meconta',
    'Ribáuè',
    'Malema',
    'Mossuril',
    'Mogovolas',
    'Murrupula',
    'Moma',
    'Mogincual',
    'Mecubúri',
    'Memba',
    'Nacala-a-Velha',
    'Eráti',
    'Lalaua',
    'Larde',
    'Liúpo'
  ],
  'Cabo Delgado': [
    'Cidade de Pemba',
    'Montepuez',
    'Palma',
    'Mocímboa da Praia',
    'Chiúre',
    'Ancuabe',
    'Macomia',
    'Mueda',
    'Muidumbe',
    'Nangade',
    'Quissanga',
    'Ibo',
    'Balama',
    'Namuno',
    'Meluco',
    'Metuge'
  ],
  'Niassa': [
    'Cidade de Lichinga',
    'Cuamba',
    'Mandimba',
    'Marrupa',
    'Lago (Metangula)',
    'Mecanhelas',
    'Majune',
    'Maúa',
    'Metarica',
    'Muembe',
    "N'gauma",
    'Nipepe',
    'Sanga',
    'Mavago',
    'Chimbonila'
  ],
  'Nacional (Várias Províncias)': [
    'Todas as Províncias',
    'Zona Sul (Maputo, Gaza, Inhambane)',
    'Zona Centro (Sofala, Manica, Tete, Zambézia)',
    'Zona Norte (Nampula, Cabo Delgado, Niassa)'
  ],
  'Remoto': [
    'Trabalho 100% Remoto (Moçambique)'
  ],
  'Internacional': [
    'Portugal',
    'África do Sul',
    'Brasil',
    'Estados Unidos',
    'Reino Unido',
    'Outros Países'
  ]
};

export const CATEGORY_METADATA: Record<
  OpportunityCategory,
  { label: string; description: string; color: string; iconName: string }
> = {
  'Emprego': {
    label: 'Emprego',
    description: 'Vagas de trabalho a tempo inteiro, parcial e regime contratual.',
    color: 'emerald',
    iconName: 'Briefcase'
  },
  'Estágio': {
    label: 'Estágio',
    description: 'Estágios profissionais e remunerados para recém-graduados e estudantes.',
    color: 'blue',
    iconName: 'GraduationCap'
  },
  'Bolsa de estudo': {
    label: 'Bolsa de estudo',
    description: 'Bolsas nacionais e internacionais para Licenciatura, Mestrado e Doutoramento.',
    color: 'amber',
    iconName: 'Award'
  },
  'Formação e cursos': {
    label: 'Formação e Cursos',
    description: 'Cursos técnicos, capacitações profissionais, certificações e workshops.',
    color: 'indigo',
    iconName: 'BookOpen'
  },
  'Empreendedorismo': {
    label: 'Empreendedorismo',
    description: 'Programas de aceleração, incubação e apoio a startups moçambicanas.',
    color: 'purple',
    iconName: 'Rocket'
  },
  'Financiamento': {
    label: 'Financiamento',
    description: 'Subsídios, fundos a fundo perdido, microcrédito e investimentos para projetos.',
    color: 'teal',
    iconName: 'Coins'
  },
  'Voluntariado': {
    label: 'Voluntariado',
    description: 'Oportunidades em ONGs e projetos comunitários para ganhar experiência e impacto.',
    color: 'rose',
    iconName: 'HeartHandshake'
  },
  'Concursos e programas': {
    label: 'Concursos e Programas',
    description: 'Concursos públicos do Estado, editais abertos e prémios de inovação.',
    color: 'cyan',
    iconName: 'Trophy'
  },
  'Oportunidades internacionais': {
    label: 'Internacionais',
    description: 'Conferências, estágios no exterior, intercâmbios e bolsas globais para moçambicanos.',
    color: 'orange',
    iconName: 'Globe'
  }
};

export const INITIAL_USERS: User[] = [
  {
    id: 'user_cand_1',
    role: 'candidate',
    name: 'Amélia Sitoe',
    email: 'amelia.sitoe@exemplo.co.mz',
    phone: '+258 84 123 4567',
    province: 'Maputo Cidade',
    district: 'KaMpfumo',
    education: 'Licenciatura / Bacharelato',
    interests: ['Tecnologia e TI', 'Finanças', 'Gestão de Projetos'],
    skills: ['Análise de Dados', 'Excel Avançado', 'Gestão Financeira', 'Inglês Fluente', 'Comunicação'],
    experienceYears: 2,
    bio: 'Licenciada em Gestão de Empresas pela UEM com 2 anos de experiência em análise financeira e entusiasmo por inovação digital.',
    cvFileName: 'CV_Amelia_Sitoe_2025.pdf',
    cvUpdatedAt: '2025-08-15',
    createdAt: '2025-01-10'
  },
  {
    id: 'user_org_1',
    role: 'organization',
    name: 'Vodacom Moçambique',
    email: 'recrutamento@vodacom.co.mz',
    phone: '+258 84 000 0000',
    province: 'Maputo Cidade',
    district: 'KaMpfumo',
    orgName: 'Vodacom Moçambique SA',
    orgType: 'Empresa Privada',
    orgDescription: 'Líder em telecomunicações móveis e serviços digitais inovadores em Moçambique.',
    orgWebsite: 'https://www.vm.co.mz',
    orgAddress: 'Rua dos Desportistas, Edifício Jat V, Maputo',
    isVerified: true,
    nuit: '400123987',
    createdAt: '2024-11-20'
  },
  {
    id: 'user_admin_1',
    role: 'admin',
    name: 'Administrador Nacional',
    email: 'admin@oportunidades.gov.mz',
    phone: '+258 82 999 8888',
    province: 'Maputo Cidade',
    district: 'KaMpfumo',
    createdAt: '2024-01-01'
  }
];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Engenheiro(a) de Redes e Telecomunicações Júnior',
    organizationId: 'user_org_1',
    organizationName: 'Vodacom Moçambique',
    isOrgVerified: true,
    category: 'Emprego',
    province: 'Maputo Cidade',
    district: 'KaMpfumo',
    workType: 'Híbrido',
    employmentType: 'Tempo Inteiro',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: '1 a 3 anos',
    salaryOrStipend: '65.000 - 85.000 MT/mês + Benefícios',
    description: 'A Vodacom Moçambique está a recrutar um(a) Engenheiro(a) de Redes Júnior para integrar a equipa de Operações e Infraestruturas. O profissional será responsável por monitorar, configurar e garantir a estabilidade da rede móvel e transmissão de dados.',
    responsibilities: [
      'Monitorar a performance e disponibilidade da rede core e RAN.',
      'Auxiliar na resolução e diagnóstico de incidentes de telecomunicações.',
      'Executar rotinas de manutenção preventiva e testes de novas tecnologias (5G/LTE).',
      'Elaborar relatórios técnicos diários e propostas de otimização de tráfego.'
    ],
    requirements: [
      'Licenciatura em Engenharia de Telecomunicações, Informática ou Eletrotécnica.',
      'Conhecimentos sólidos de protocolos IP, roteamento BGP/OSPF e arquitetura GSM/LTE.',
      'Certificação CCNA ou equivalente é uma vantagem competitiva.',
      'Domínio da língua portuguesa e bom nível de inglês técnico.',
      'Capacidade de trabalhar sob pressão e em regime de plantão/escalas quando necessário.'
    ],
    benefits: [
      'Seguro de Saúde familiar de topo',
      'Plano de Formação Contínua & Certificações internacionais',
      'Subsídio de comunicação móvel e dados ilimitados',
      'Ambiente de trabalho inclusivo e flexível'
    ],
    documentsRequired: [
      'Curriculum Vitae detalhado e atualizado',
      'Carta de Apresentação dirigida à Direção de RH',
      'Cópia do Certificado de Habilitações Literárias',
      'Cópia do BI / Documento de Identificação'
    ],
    applicationType: 'internal',
    contactEmail: 'recrutamento@vodacom.co.mz',
    publishedAt: '2026-08-20',
    deadline: '2026-09-15',
    featured: true,
    status: 'active',
    viewsCount: 1420,
    applicationsCount: 48,
    tags: ['Telecomunicações', 'Redes', 'CCNA', 'Maputo', 'TI']
  },
  {
    id: 'opp-2',
    title: 'Programa de Estágio Profissional em Banca & Finanças 2026',
    organizationId: 'org-banco-bim',
    organizationName: 'Millennium BIM',
    isOrgVerified: true,
    category: 'Estágio',
    province: 'Sofala',
    district: 'Cidade da Beira',
    workType: 'Presencial',
    employmentType: 'Estágio Remunerado',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: 'Sem experiência prévia (Recém-graduados)',
    salaryOrStipend: 'Subsídio mensal de 25.000 MT + Almoço',
    description: 'O maior banco comercial de Moçambique abre candidaturas para o Programa Jovens Talentos na Região Centro (Beira). Uma oportunidade única de imersão nos sectores de Operações Bancárias, Análise de Crédito e Atendimento a Clientes Corporativos.',
    responsibilities: [
      'Apoio à gestão de balcão e processamento de operações cambiais e depósitos.',
      'Conferência de documentação de crédito para Pequenas e Médias Empresas (PME).',
      'Participação em projetos de digitalização bancária e experiência do cliente.',
      'Apoio administrativo e contacto direto com clientes institucionais.'
    ],
    requirements: [
      'Recém-licenciados (conclusão em 2024, 2025 ou 2026) em Economia, Gestão, Contabilidade ou Finanças.',
      'Média final de curso igual ou superior a 14 valores.',
      'Excelente domínio de ferramentas informáticas (especialmente Excel).',
      'Residência na Província de Sofala (Cidade da Beira ou arredores).',
      'Idade máxima: 26 anos à data da candidatura.'
    ],
    benefits: [
      'Subsídio de estágio competitivo',
      'Possibilidade real de integração nos quadros permanentes do Banco após 9 meses',
      'Mentoria com executivos séniores do sector bancário'
    ],
    documentsRequired: [
      'CV com foto',
      'Certificado de notas ou Declaração de conclusão de licenciatura',
      'Cópia de BI',
      'Carta de recomendação académica (opcional)'
    ],
    applicationType: 'internal',
    contactEmail: 'estagios@millenniumbim.co.mz',
    publishedAt: '2026-08-18',
    deadline: '2026-09-08',
    featured: true,
    status: 'active',
    viewsCount: 2150,
    applicationsCount: 89,
    tags: ['Banca', 'Finanças', 'Estágio', 'Beira', 'Sofala', 'Jovens Talentos']
  },
  {
    id: 'opp-3',
    title: 'Bolsas de Estudo de Mestrado no Reino Unido (Chevening Mozambique)',
    organizationId: 'org-embaixada-uk',
    organizationName: 'Embaixada Britânica em Maputo / Chevening',
    isOrgVerified: true,
    category: 'Bolsa de estudo',
    province: 'Nacional (Várias Províncias)',
    district: 'Todas as Províncias',
    workType: 'Presencial',
    employmentType: 'Bolsa Integral',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: 'Mínimo 2 anos de experiência profissional',
    salaryOrStipend: 'Financiamento 100% (Propinas + Passagens + Bolsa Mensal £1.400 + Alojamento)',
    description: 'Estão abertas as candidaturas para as prestigiadas Bolsas Chevening do Governo Britânico, destinadas a líderes moçambicanos emergentes que queiram frequentar um mestrado de 1 ano em qualquer universidade do Reino Unido com todas as despesas pagas.',
    responsibilities: [
      'Frequentar e concluir com sucesso o programa de mestrado no Reino Unido.',
      'Regressar a Moçambique por um período mínimo de dois anos após a conclusão do curso para aplicar os conhecimentos adquiridos.',
      'Participar na rede global de bolseiros e eventos de liderança.'
    ],
    requirements: [
      'Nacionalidade moçambicana e residência no país.',
      'Licenciatura concluída com classificação equivalente a upper second-class honours (2:1).',
      'Pelo menos dois anos (2.800 horas) de experiência de trabalho comprovada.',
      'Candidatar-se a três cursos de mestrado elegíveis no Reino Unido.',
      'Demonstrar potencial de liderança e compromisso com o desenvolvimento de Moçambique.'
    ],
    benefits: [
      'Pagamento integral de todas as propinas universitárias',
      'Passagens aéreas ida e volta em classe económica',
      'Subsídio de instalação na chegada e bolsa de subsistência mensal',
      'Acesso exclusivo à rede Chevening Alumni Global'
    ],
    documentsRequired: [
      'Histórico académico e Diploma de Licenciatura traduzidos para Inglês',
      'Dois ensaios de liderança e networking em língua inglesa',
      'Duas cartas de recomendação profissionais/académicas',
      'Passaporte moçambicano válido'
    ],
    applicationType: 'external',
    externalUrl: 'https://www.chevening.org/scholarship/mozambique/',
    publishedAt: '2026-08-10',
    deadline: '2026-11-05',
    featured: true,
    status: 'active',
    viewsCount: 4320,
    applicationsCount: 142,
    tags: ['Bolsa Internacional', 'Mestrado', 'Reino Unido', 'Liderança', 'Chevening']
  },
  {
    id: 'opp-4',
    title: 'Oficial de Monitoria e Avaliação de Projetos Comunitários (M&A)',
    organizationId: 'org-technoserve',
    organizationName: 'TechnoServe Moçambique',
    isOrgVerified: true,
    category: 'Emprego',
    province: 'Nampula',
    district: 'Cidade de Nampula',
    workType: 'Presencial',
    employmentType: 'Contrato a Termo',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: 'Mínimo 3 anos',
    salaryOrStipend: '90.000 - 110.000 MT/mês líquido',
    description: 'A TechnoServe procura um Oficial de M&A experiente para coordenar a recolha de dados, avaliação de impacto e relatórios no âmbito de programas de fomento da agricultura comercial e cadeias de valor de castanha de caju e gergelim no Norte de Moçambique.',
    responsibilities: [
      'Desenvolver e implementar planos e quadros lógicos de Monitoria & Avaliação.',
      'Gerir inquéritos de campo usando ferramentas digitais como KoboToolbox / CommCare.',
      'Conduzir análise estatística de dados quantitativos e qualitativos.',
      'Elaborar relatórios trimestrais e anuais para doadores internacionais (USAID / Embaixada da Suécia).'
    ],
    requirements: [
      'Licenciatura em Estatística, Economia Agrária, Ciências Sociais ou área afim.',
      'Experiência demonstrada em M&A de projetos de desenvolvimento agrário.',
      'Domínio avançado de SPSS, Stata, R ou Power BI.',
      'Disponibilidade para viagens frequentes aos distritos de Angoche, Meconta e Monapo.',
      'Fluência em Português e língua local (Emakhuwa é forte vantagem).'
    ],
    benefits: [
      'Seguro de saúde privado de cobertura alargada',
      'Subsídio de deslocação e per-diem em missões de campo',
      'Plano de previdência complementar'
    ],
    documentsRequired: [
      'CV circunstanciado (máximo 4 páginas)',
      'Carta de motivação indicando pretensão salarial',
      'Três referências profissionais verificáveis',
      'Certificados de formação relevante'
    ],
    applicationType: 'internal',
    contactEmail: 'rh-mocambique@tns.org',
    publishedAt: '2026-08-15',
    deadline: '2026-09-20',
    featured: false,
    status: 'active',
    viewsCount: 1870,
    applicationsCount: 34,
    tags: ['ONG', 'Agricultura', 'M&A', 'Estatística', 'Nampula', 'KoboToolbox']
  },
  {
    id: 'opp-5',
    title: 'Fundo de Apoio a Startups e Empreendedores Jovens (Até $15.000 USD)',
    organizationId: 'org-ideia-lab',
    organizationName: 'IdeiaLab & Mozup',
    isOrgVerified: true,
    category: 'Financiamento',
    province: 'Cabo Delgado',
    district: 'Cidade de Pemba',
    workType: 'Híbrido',
    employmentType: 'Fundo a Fundo Perdido',
    educationLevel: 'Sem escolaridade mínima',
    experienceYears: 'Qualquer nível',
    salaryOrStipend: 'Até 1.000.000 MT em capital semente (Não reembolsável)',
    description: 'Programa de financiamento e aceleração para micro, pequenas e médias empresas (MPMEs) fundadas por jovens moçambicanos nas províncias de Cabo Delgado e Nampula. O objetivo é impulsionar negócios locais com impacto social e criação de postos de trabalho.',
    responsibilities: [
      'Participar no bootcamp intensivo de capacitação empresarial de 4 semanas.',
      'Implementar o plano de negócios e marcos operacionais acordados.',
      'Apresentar prestação de contas trimestral sobre o uso dos fundos disponibilizados.'
    ],
    requirements: [
      'Negócio em fase de arranque ou existente com pelo menos 6 meses de operações.',
      'Pelo menos 50% do capital social detido por cidadãos moçambicanos com idades entre 18 e 35 anos.',
      'Foco em sectores prioritários: Agro-processamento, Tecnologias Verdes, Logística, Serviços ou Economia Circular.',
      'Apresentar proposta de impacto comunitário clara.'
    ],
    benefits: [
      'Capital semente a fundo perdido até 1.000.000 MT',
      '6 meses de mentoria empresarial individual com especialistas',
      'Apoio jurídico e contabilístico para regularização formal'
    ],
    documentsRequired: [
      'Formulário de inscrição do projeto preenchido',
      'Sumário executivo do plano de negócios (máximo 5 páginas)',
      'Identificação dos membros fundadores (BI)',
      'Registo da empresa / NUIT (ou compromisso de formalização)'
    ],
    applicationType: 'internal',
    contactEmail: 'fundojovem@ideialab.biz',
    publishedAt: '2026-08-12',
    deadline: '2026-09-30',
    featured: true,
    status: 'active',
    viewsCount: 3100,
    applicationsCount: 76,
    tags: ['Financiamento', 'Empreendedorismo', 'Startups', 'Pemba', 'Cabo Delgado', 'Capital Semente']
  },
  {
    id: 'opp-6',
    title: 'Curso Certificado Gratuito em Desenvolvimento Web Fullstack e IA',
    organizationId: 'org-uem-ci',
    organizationName: 'Centro de Informática da UEM (CIUEM)',
    isOrgVerified: true,
    category: 'Formação e cursos',
    province: 'Nacional (Várias Províncias)',
    district: 'Todas as Províncias',
    workType: 'Remoto',
    employmentType: 'Bolsa Integral',
    educationLevel: 'Ensino Médio / Técnico (12ª Classe)',
    experienceYears: 'Iniciante / Básico',
    salaryOrStipend: '100% Gratuito com Certificado Oficial + Subsídio de Internet',
    description: 'Em parceria com a UNESCO e o Ministério da Ciência e Tecnologia, o CIUEM oferece 300 vagas para formação intensiva de 6 meses em programação web moderna (JavaScript, React, Node.js e Inteligência Artificial Aplicada), com foco na empregabilidade jovem.',
    responsibilities: [
      'Dedicar 15 horas semanais às aulas síncronas online e laboratórios práticos.',
      'Desenvolver projetos práticos individuais e em grupo durante o bootcamp.',
      'Participar na feira de emprego e hackathon final com empresas parceiras.'
    ],
    requirements: [
      'Nacionalidade moçambicana e idade entre 18 e 30 anos.',
      '12ª classe concluída ou frequência universitária.',
      'Computador funcional com acesso à internet (será fornecido voucher mensal de dados).',
      'Aprovação no teste básico de raciocínio lógico online.'
    ],
    benefits: [
      'Certificado de conclusão reconhecido pelo CIUEM e parceiros internacionais',
      'Pacote mensal de internet de 50GB durante o curso',
      'Acesso direto a entrevistas de emprego com parceiros tecnológicos de Moçambique'
    ],
    documentsRequired: [
      'Cópia do BI',
      'Certificado da 12ª classe ou comprovativo de matrícula',
      'Carta de motivação pessoal (1 página)'
    ],
    applicationType: 'internal',
    contactEmail: 'formacao@ciuem.uem.mz',
    publishedAt: '2026-08-21',
    deadline: '2026-09-12',
    featured: true,
    status: 'active',
    viewsCount: 5400,
    applicationsCount: 230,
    tags: ['Programação', 'TI', 'UEM', 'Curso Gratuito', 'Remoto', 'Fullstack']
  },
  {
    id: 'opp-7',
    title: 'Técnico(a) de Manutenção Mecânica de Equipamento Pesado',
    organizationId: 'org-vulcan-mining',
    organizationName: 'Vulcan Mining Moatize',
    isOrgVerified: true,
    category: 'Emprego',
    province: 'Tete',
    district: 'Moatize',
    workType: 'Presencial',
    employmentType: 'Tempo Inteiro',
    educationLevel: 'Ensino Médio / Técnico (12ª Classe)',
    experienceYears: 'Mínimo 2 anos',
    salaryOrStipend: '55.000 - 75.000 MT/mês + Alojamento no Songo/Moatize',
    description: 'A Vulcan Mozambique, operadora da mina de carvão de Moatize em Tete, recruta Técnicos de Manutenção para atuar na manutenção preventiva e corretiva de camiões fora-de-estrada Caterpillar e escavadoras hidráulicas.',
    responsibilities: [
      'Diagnosticar falhas em sistemas hidráulicos, transmissões e motores diesel pesados.',
      'Cumprir rigorosamente os procedimentos de Saúde, Segurança e Meio Ambiente (HSE).',
      'Executar ordens de serviço no sistema SAP e registar tempos de reparação.',
      'Auxiliar na gestão de inventário de peças e ferramentas especializadas.'
    ],
    requirements: [
      'Certificado de Nível Médio Técnico em Mecânica Geral, Autotécnica ou Eletromecânica.',
      'Experiência mínima de 2 anos em manutenção de equipamentos móveis de mineração ou construção.',
      'Carta de condução de veículos ligeiros / pesados.',
      'Disponibilidade para trabalhar em regime de turnos rotativos (diurno/noturno).'
    ],
    benefits: [
      'Alojamento em acampamento moderno com alimentação incluída',
      'Transporte assegurado e assistência médica para a família',
      'Plano de carreira estruturado na indústria extrativa'
    ],
    documentsRequired: [
      'Curriculum Vitae',
      'Certificado de Habilitações Técnicas',
      'Carta de Condução',
      'Atestado de Aptidão Física e Médica recente'
    ],
    applicationType: 'internal',
    contactEmail: 'recrutamento@vulcanmines.com',
    publishedAt: '2026-08-16',
    deadline: '2026-09-25',
    featured: false,
    status: 'active',
    viewsCount: 1640,
    applicationsCount: 42,
    tags: ['Mineração', 'Mecânica', 'Tete', 'Moatize', 'Vulcan', 'Manutenção']
  },
  {
    id: 'opp-8',
    title: 'Voluntariado Jovem: Educadores Comunitários em Saúde e Nutrição',
    organizationId: 'org-unicef-mz',
    organizationName: 'UNICEF Moçambique & Cruz Vermelha',
    isOrgVerified: true,
    category: 'Voluntariado',
    province: 'Zambézia',
    district: 'Cidade de Quelimane',
    workType: 'Presencial',
    employmentType: 'Voluntariado',
    educationLevel: 'Ensino Básico (7ª / 9ª Classe)',
    experienceYears: 'Sem necessidade de experiência',
    salaryOrStipend: 'Subsídio de transporte e alimentação (12.000 MT/mês)',
    description: 'Campanha humanitária de 6 meses para sensibilização comunitária sobre vacinação infantil, saneamento básico e prevenção da desnutrição nos distritos de Quelimane, Nicoadala e Namacurra.',
    responsibilities: [
      'Realizar visitas porta-a-porta e palestras educativas em centros de saúde comunitários.',
      'Apoiar as brigadas móveis de vacinação com registo e mobilização das mães.',
      'Distribuir kits de higiene e suplementos alimentares sob supervisão técnica.'
    ],
    requirements: [
      'Idade mínima de 18 anos e residência na Província da Zambézia.',
      'Empatia, capacidade de comunicação interpessoal e dinamismo.',
      'Conhecimento da língua local Chuabo é altamente valorizado.',
      'Disponibilidade para 20 horas de serviço voluntário por semana.'
    ],
    benefits: [
      'Certificado de serviço voluntário emitido pelas Nações Unidas (UNICEF)',
      'Treinamento especializado em saúde pública e primeiros socorros',
      'Subsídio mensal de apoio às despesas de campo'
    ],
    documentsRequired: [
      'Cópia de BI',
      'Declaração de residência no bairro/distrito',
      'Breve carta explicando motivação para ser voluntário'
    ],
    applicationType: 'internal',
    contactEmail: 'voluntarios@unicef.org.mz',
    publishedAt: '2026-08-19',
    deadline: '2026-09-10',
    featured: false,
    status: 'active',
    viewsCount: 1980,
    applicationsCount: 65,
    tags: ['Saúde', 'Voluntariado', 'Zambézia', 'Quelimane', 'UNICEF', 'Comunidade']
  },
  {
    id: 'opp-9',
    title: 'Concurso Nacional de Inovação Digital e Sustentabilidade 2026',
    organizationId: 'org-mctestp',
    organizationName: 'Ministério da Ciência, Tecnologia e Ensino Superior (MCTESTP)',
    isOrgVerified: true,
    category: 'Concursos e programas',
    province: 'Nacional (Várias Províncias)',
    district: 'Todas as Províncias',
    workType: 'Híbrido',
    employmentType: 'Fundo a Fundo Perdido',
    educationLevel: 'Sem escolaridade mínima',
    experienceYears: 'Qualquer',
    salaryOrStipend: '1º Lugar: 1.500.000 MT | 2º: 800.000 MT | 3º: 400.000 MT',
    description: 'O MCTESTP abre o edital do Concurso Nacional de Inovação para premiar as melhores soluções tecnológicas moçambicanas nas áreas de agricultura inteligente, energias renováveis, educação digital e saúde.',
    responsibilities: [
      'Submeter o protótipo funcional ou modelo conceitual no portal oficial.',
      'Apresentar o pitch presencial durante a Semana Nacional da Ciência em Maputo.',
      'Comprometer-se a aplicar o prémio no desenvolvimento da solução no território moçambicano.'
    ],
    requirements: [
      'Equipas de 1 a 4 membros, todos moçambicanos ou residentes.',
      'Proposta de solução inovadora testada ou com protótipo demonstrável.',
      'Foco em desafios concretos da realidade social e económica de Moçambique.'
    ],
    benefits: [
      'Prémios em dinheiro não reembolsáveis',
      'Incubação e mentoria de 1 ano num centro de inovação',
      'Viagem internacional para representar Moçambique na feira de tecnologia em Lisboa'
    ],
    documentsRequired: [
      'Documento do projeto em PDF (máx. 10 páginas)',
      'Link para vídeo de demonstração do protótipo (máx. 3 minutos)',
      'Cópias dos documentos de identificação dos membros da equipa'
    ],
    applicationType: 'external',
    externalUrl: 'https://inovacao.mctestp.gov.mz/concurso2026',
    publishedAt: '2026-08-01',
    deadline: '2026-10-15',
    featured: true,
    status: 'active',
    viewsCount: 3890,
    applicationsCount: 112,
    tags: ['Inovação', 'Prémio', 'Governo', 'Tecnologia', 'Concurso']
  },
  {
    id: 'opp-10',
    title: 'Bolsa de Investigação e Conservação Marinha em Vilankulo',
    organizationId: 'org-bazaruto-center',
    organizationName: 'Centro de Conservação do Arquipélago de Bazaruto',
    isOrgVerified: true,
    category: 'Oportunidades internacionais',
    province: 'Inhambane',
    district: 'Vilankulo',
    workType: 'Presencial',
    employmentType: 'Bolsa Integral',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: 'Mínimo 1 ano',
    salaryOrStipend: 'Bolsa de $800 USD/mês + Alojamento à beira-mar + Equipamento',
    description: 'Programa de investigação científica de 1 ano em parceria com a Universidade de Oxford para monitoramento de dugongos, tartarugas marinhas e recifes de coral no Parque Nacional de Bazaruto em Inhambane.',
    responsibilities: [
      'Conduzir censos aéreos e marinhos da população de dugongos e golfinhos.',
      'Coletar amostras de água e dados de temperatura nos recifes de corais.',
      'Trabalhar com as comunidades pesqueiras locais em práticas de pesca sustentável.'
    ],
    requirements: [
      'Licenciatura em Biologia Marinha, Ecologia, Ciências do Mar ou Geografia.',
      'Certificação de mergulho autônomo (PADI Open Water ou superior) é uma vantagem.',
      'Bom nível de conversação em Inglês e Português.',
      'Resistência física para saídas regulares de barco no mar.'
    ],
    benefits: [
      'Alojamento em estação de pesquisa em Vilankulo',
      'Alimentação completa e transporte náutico',
      'Co-autoria em artigos científicos em revistas internacionais de alto impacto'
    ],
    documentsRequired: [
      'CV com detalhes de experiência em pesquisa de campo',
      'Carta de motivação científica',
      'Duas cartas de recomendação de professores ou supervisores'
    ],
    applicationType: 'internal',
    contactEmail: 'research@bazarutoconservation.org',
    publishedAt: '2026-08-14',
    deadline: '2026-09-28',
    featured: false,
    status: 'active',
    viewsCount: 2450,
    applicationsCount: 29,
    tags: ['Biologia Marinha', 'Ambiente', 'Inhambane', 'Vilankulo', 'Bolsa', 'Pesquisa']
  },
  {
    id: 'opp-11',
    title: 'Agrónomo(a) de Campo para Cadeias de Hortícolas e Citrinos',
    organizationId: 'org-vanduzi-farms',
    organizationName: 'Companhia de Vanduzi & Agromoz',
    isOrgVerified: true,
    category: 'Emprego',
    province: 'Manica',
    district: 'Vanduzi',
    workType: 'Presencial',
    employmentType: 'Tempo Inteiro',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: '2 a 5 anos',
    salaryOrStipend: '60.000 - 80.000 MT/mês + Casa de função na fazenda',
    description: 'Procuramos um(a) Engenheiro(a) Agrónomo(a) para gerir as operações agrícolas em estufa e campo aberto nas fazendas de produção e exportação de hortícolas em Manica.',
    responsibilities: [
      'Supervisionar os sistemas de fertirrigação gota-a-gota e nutrição vegetal.',
      'Controlar pragas e doenças respeitando as normas internacionais GlobalGAP.',
      'Liderar equipas de mais de 80 trabalhadores rurais na colheita e pós-colheita.',
      'Monitorar índices de produtividade e perdas no campo.'
    ],
    requirements: [
      'Licenciatura em Engenharia Agronómica ou Produção Vegetal.',
      'Experiência comprovada em explorações agrícolas comerciais.',
      'Conhecimento prático de normas GlobalGAP e boas práticas agrícolas.',
      'Capacidade de liderança de equipas e resolução de problemas.'
    ],
    benefits: [
      'Casa de função com energia e água asseguradas',
      'Viatura de serviço para deslocações na fazenda',
      'Bónus anual atrelado à produtividade das colheitas'
    ],
    documentsRequired: [
      'CV com descrição dos projetos agrícolas liderados',
      'Cópia autenticada do certificado de habilitações',
      'Cópia da carteira de motorista'
    ],
    applicationType: 'internal',
    contactEmail: 'rh@vanduzi.co.mz',
    publishedAt: '2026-08-17',
    deadline: '2026-09-18',
    featured: false,
    status: 'active',
    viewsCount: 1530,
    applicationsCount: 38,
    tags: ['Agronomia', 'Agricultura', 'Manica', 'Vanduzi', 'GlobalGAP']
  },
  {
    id: 'opp-12',
    title: 'Gestor(a) de Logística e Armazém Hospitalar',
    organizationId: 'org-msf-mz',
    organizationName: 'Médicos Sem Fronteiras (MSF)',
    isOrgVerified: true,
    category: 'Emprego',
    province: 'Cabo Delgado',
    district: 'Cidade de Pemba',
    workType: 'Presencial',
    employmentType: 'Contrato a Termo',
    educationLevel: 'Licenciatura / Bacharelato',
    experienceYears: 'Mínimo 3 anos',
    salaryOrStipend: '95.000 - 120.000 MT/mês líquido',
    description: 'A organização médica humanitária Médicos Sem Fronteiras recruta Gestor de Logística Médica para a sua base operacional em Pemba, com intervenções em Mocímboa da Praia e Mueda.',
    responsibilities: [
      'Garantir a cadeia de frio e armazenamento seguro de medicamentos essenciais.',
      'Organizar frotas de transporte terrestre e aéreo para distribuição rápida.',
      'Supervisionar a equipa de armazém e procedimentos aduaneiros.'
    ],
    requirements: [
      'Formação em Gestão da Cadeia de Suprimentos, Logística, Farmácia ou Administração.',
      'Experiência prévia em ONGs internacionais ou ambientes de resposta de emergência.',
      'Fluência em Português e bom domínio de Inglês ou Francês.'
    ],
    benefits: [
      'Regime de descanso R&R (Rest & Recuperation) a cada 8 semanas',
      'Seguro médico global',
      'Alojamento em guesthouse MSF'
    ],
    documentsRequired: [
      'Curriculum Vitae em Português ou Inglês',
      'Carta de Apresentação',
      'Contatos de três referências profissionais'
    ],
    applicationType: 'internal',
    contactEmail: 'pemba-jobs@msf.org',
    publishedAt: '2026-08-22',
    deadline: '2026-09-14',
    featured: true,
    status: 'active',
    viewsCount: 2210,
    applicationsCount: 51,
    tags: ['Logística', 'Saúde', 'Cabo Delgado', 'Pemba', 'MSF', 'Humanitário']
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    opportunityId: 'opp-1',
    opportunityTitle: 'Engenheiro(a) de Redes e Telecomunicações Júnior',
    organizationId: 'user_org_1',
    organizationName: 'Vodacom Moçambique',
    candidateId: 'user_cand_1',
    candidateName: 'Amélia Sitoe',
    candidateEmail: 'amelia.sitoe@exemplo.co.mz',
    candidatePhone: '+258 84 123 4567',
    candidateProvince: 'Maputo Cidade',
    candidateDistrict: 'KaMpfumo',
    candidateEducation: 'Licenciatura / Bacharelato',
    coverNote: 'Tenho grande interesse em ingressar na equipa da Vodacom e aplicar as minhas competências analíticas e técnicas na infraestrutura da melhor rede de Moçambique.',
    cvFileName: 'CV_Amelia_Sitoe_2025.pdf',
    appliedAt: '2026-08-21T10:30:00Z',
    status: 'Em análise',
    statusNotes: 'Perfil curricular pré-selecionado para teste técnico de redes.',
    statusUpdatedAt: '2026-08-22T14:15:00Z'
  },
  {
    id: 'app-2',
    opportunityId: 'opp-6',
    opportunityTitle: 'Curso Certificado Gratuito em Desenvolvimento Web Fullstack e IA',
    organizationId: 'org-uem-ci',
    organizationName: 'Centro de Informática da UEM (CIUEM)',
    candidateId: 'user_cand_1',
    candidateName: 'Amélia Sitoe',
    candidateEmail: 'amelia.sitoe@exemplo.co.mz',
    candidatePhone: '+258 84 123 4567',
    candidateProvince: 'Maputo Cidade',
    candidateDistrict: 'KaMpfumo',
    candidateEducation: 'Licenciatura / Bacharelato',
    coverNote: 'Desejo aprofundar os meus conhecimentos em programação e inteligência artificial para desenvolver ferramentas digitais para o mercado nacional.',
    cvFileName: 'CV_Amelia_Sitoe_2025.pdf',
    appliedAt: '2026-08-22T08:00:00Z',
    status: 'Selecionada',
    statusNotes: 'Parabéns! A sua inscrição foi confirmada para a turma da manhã. As aulas iniciam em breve.',
    statusUpdatedAt: '2026-08-23T11:00:00Z'
  }
];
