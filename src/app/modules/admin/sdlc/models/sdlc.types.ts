// ─────────────────────────────────────────────────────────────────────────────
// SDLC Management Module — Typed Models & Interfaces
// ─────────────────────────────────────────────────────────────────────────────

export type ProjectMethodology = 'agile' | 'traditional';

export type ProjectStatus = 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'canceled';

export type SdlcStage =
    | 'gathering'
    | 'analysis'
    | 'design'
    | 'development'
    | 'qa'
    | 'approval'
    | 'deployment'
    | 'support'
    | 'closure';

export type RequirementStatus = 'pending' | 'in-progress' | 'in-review' | 'approved' | 'rejected';

export type RequirementPriority = 'low' | 'medium' | 'high' | 'critical';

export type RequirementType = 'functional' | 'technical' | 'bug' | 'improvement';

export type EvidenceType = 'document' | 'image' | 'log' | 'link' | 'comment';

// --------------- Core Entities ----------------------------------------------

export interface SdlcProject {
    id: string;
    name: string;
    description: string;
    methodology: ProjectMethodology;
    tenantId: string;
    managerId: string;
    analystId?: string;
    leadDevId?: string;
    qaId?: string;
    teamIds: string[];
    startDate: string;
    endDate: string | null;
    status: ProjectStatus;
    overallProgress: number; // 0-100
    analysisDoc?: string;
    designDoc?: string;
    createdAt: string;
    updatedAt: string;
}

export interface SdlcRequirement {
    id: string;
    projectId: string;
    title: string;
    description: string;
    priority: RequirementPriority;
    status: RequirementStatus;
    type: RequirementType;
    stage: SdlcStage;
    assignedTo: string;
    reporterId: string;
    role?: 'analyst' | 'developer' | 'qa';
    startDate?: string;
    endDate?: string;
    dependsOnId?: string;
    estimateHours: number;
    actualHours: number;
    createdAt: string;
    updatedAt: string;
}

export interface SdlcEvidence {
    id: string;
    requirementId: string;
    projectId: string;
    stage: SdlcStage;
    type: EvidenceType;
    content: string; // URL, text, or reference
    description: string;
    userId: string;
    uploadedAt: string;
    metadata?: any;
}

export interface SdlcAuditLog {
    id: string;
    projectId: string;
    requirementId?: string;
    entityType: 'project' | 'requirement' | 'evidence';
    action: string;
    details: string;
    userId: string;
    timestamp: string;
    previousState?: any;
    newState?: any;
}

// --------------- INDICATORS (KPIs) ------------------------------------------

export interface PersonPerformance {
    userId: string;
    userName: string;
    milestoneCompliance: number; // %
    avgTaskCompletionTime: number; // hours
    reworkCount: number; // Times QA rejected
    bugsInProduction: number;
    productivityScore: number;
}

export interface ProjectKPIs {
    projectId: string;
    scheduleDeviation: number; // days (+/-)
    totalTimeVsEstimated: number; // %
    progressByStage: Record<SdlcStage, number>; // %
    bottlenecks: string[];
}

export interface TeamSyncKPIs {
    teamId: string;
    performance: number;
    loadDistribution: Record<string, number>; // userId -> number of active tasks
    avgTimePerTaskType: Record<RequirementType, number>;
}

// --------------- SHARED / HELPERS -------------------------------------------

export interface SdlcMember {
    id: string;
    name: string;
    role: 'admin' | 'lead' | 'developer' | 'qa' | 'user';
    avatar?: string;
}

export interface SdlcStageConfig {
    id: SdlcStage;
    name: string;
    icon: string;
    order: number;
    description: string;
}

export const SDLC_STAGES: SdlcStageConfig[] = [
    { id: 'gathering', name: 'Levantamiento', icon: 'heroicons_outline:search-circle', order: 1, description: 'Recolección inicial de requerimientos.' },
    { id: 'analysis', name: 'Análisis', icon: 'heroicons_outline:document-search', order: 2, description: 'Análisis funcional y técnico.' },
    { id: 'design', name: 'Diseño', icon: 'heroicons_outline:swatch', order: 3, description: 'Diseño de arquitectura e interfaz.' },
    { id: 'development', name: 'Desarrollo', icon: 'heroicons_outline:code-bracket', order: 4, description: 'Construcción del software.' },
    { id: 'qa', name: 'QA / Testing', icon: 'heroicons_outline:beaker', order: 5, description: 'Control de calidad y pruebas.' },
    { id: 'approval', name: 'Aprobación', icon: 'heroicons_outline:check-badge', order: 6, description: 'Validación por el usuario final.' },
    { id: 'deployment', name: 'Despliegue', icon: 'heroicons_outline:rocket-launch', order: 7, description: 'Puesta en producción / Release.' },
    { id: 'support', name: 'Soporte', icon: 'heroicons_outline:lifebuoy', order: 8, description: 'Mantenimiento post-producción.' },
    { id: 'closure', name: 'Cierre', icon: 'heroicons_outline:archive-box', order: 9, description: 'Finalización administrativa del proyecto.' }
];
