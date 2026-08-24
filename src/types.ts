export type OpportunityCategory =
  | 'Emprego'
  | 'Estágio'
  | 'Bolsa de estudo'
  | 'Formação e cursos'
  | 'Empreendedorismo'
  | 'Financiamento'
  | 'Voluntariado'
  | 'Concursos e programas'
  | 'Oportunidades internacionais';

export type MozambiqueProvince =
  | 'Maputo Cidade'
  | 'Maputo Província'
  | 'Gaza'
  | 'Inhambane'
  | 'Sofala'
  | 'Manica'
  | 'Tete'
  | 'Zambézia'
  | 'Nampula'
  | 'Cabo Delgado'
  | 'Niassa'
  | 'Nacional (Várias Províncias)'
  | 'Remoto'
  | 'Internacional';

export type EducationLevel =
  | 'Sem escolaridade mínima'
  | 'Ensino Básico (7ª / 9ª Classe)'
  | 'Ensino Médio / Técnico (12ª Classe)'
  | 'Licenciatura / Bacharelato'
  | 'Pós-graduação / Mestrado'
  | 'Doutoramento';

export type WorkType = 'Presencial' | 'Híbrido' | 'Remoto';

export type EmploymentType =
  | 'Tempo Inteiro'
  | 'Tempo Parcial'
  | 'Contrato a Termo'
  | 'Estágio Remunerado'
  | 'Estágio Profissional'
  | 'Bolsa Integral'
  | 'Bolsa Parcial'
  | 'Voluntariado'
  | 'Fundo a Fundo Perdido';

export type OpportunityStatus = 'active' | 'pending_approval' | 'closed' | 'rejected';

export type ApplicationStatus =
  | 'Enviada'
  | 'Em análise'
  | 'Selecionada'
  | 'Não selecionada'
  | 'Encerrada';

export type UserRole = 'candidate' | 'organization' | 'admin';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  province?: MozambiqueProvince;
  district?: string;
  createdAt: string;

  // Candidate specific
  education?: EducationLevel;
  interests?: string[];
  skills?: string[];
  experienceYears?: number;
  bio?: string;
  cvFileName?: string;
  cvUpdatedAt?: string;

  // Organization specific
  orgName?: string;
  orgType?: 'Empresa Privada' | 'ONG / Sem Fins Lucrativos' | 'Instituição Pública / Estado' | 'Universidade / Ensino' | 'Embaixada / Organismo Internacional' | 'Startup / Incubadora';
  orgDescription?: string;
  orgWebsite?: string;
  orgAddress?: string;
  isVerified?: boolean;
  nuit?: string; // Número Único de Identificação Tributária
}

export interface Opportunity {
  id: string;
  title: string;
  organizationId: string;
  organizationName: string;
  organizationLogo?: string;
  isOrgVerified: boolean;
  category: OpportunityCategory;
  province: MozambiqueProvince;
  district: string;
  locationDetails?: string;
  workType: WorkType;
  employmentType: EmploymentType;
  educationLevel: EducationLevel;
  experienceYears?: string;
  salaryOrStipend?: string; // ex: "35.000 - 50.000 MT" ou "Bolsa Completa (Alojamento + Subsídio)"
  
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  documentsRequired: string[];
  
  applicationType: 'internal' | 'external';
  externalUrl?: string;
  contactEmail?: string;
  
  publishedAt: string;
  createdAt?: string;
  deadline: string;
  featured: boolean;
  status: OpportunityStatus;
  
  viewsCount: number;
  applicationsCount: number;
  tags: string[];
}

export interface Application {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organizationId: string;
  organizationName: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateProvince: MozambiqueProvince;
  candidateDistrict?: string;
  candidateEducation?: EducationLevel;
  coverNote?: string;
  cvFileName: string;
  appliedAt: string;
  status: ApplicationStatus;
  statusNotes?: string;
  statusUpdatedAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'application' | 'opportunity' | 'system' | 'admin';
  linkId?: string;
}

export interface Report {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  reporterName?: string;
  reporterEmail: string;
  reason: 'Fraude / Cobrança de dinheiro' | 'Informação Falsa' | 'Vaga Expirada' | 'Conteúdo Inapropriado' | 'Outro';
  details: string;
  status: 'pending' | 'resolved';
  createdAt: string;
}

export interface FilterState {
  searchQuery?: string;
  query?: string;
  category?: OpportunityCategory | 'Todas' | string;
  province?: MozambiqueProvince | 'Todas' | 'Todas as Províncias' | string;
  district?: string | 'Todos' | 'Todos os Distritos';
  educationLevel?: EducationLevel | 'Todas' | string;
  workType?: WorkType | 'Todos' | string;
  statusFilter?: 'active' | 'all';
  onlyFeatured?: boolean;
  featuredOnly?: boolean;
  sortBy?: 'recent' | 'deadline' | 'popular' | 'views';
}
