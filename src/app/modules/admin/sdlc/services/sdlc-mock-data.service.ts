import { Injectable } from '@angular/core';
import {
    SdlcMember,
    SdlcProject,
    SdlcRequirement,
    SdlcEvidence,
    SdlcAuditLog,
    PersonPerformance,
    ProjectKPIs,
    TeamSyncKPIs
} from '../models/sdlc.types';
import { DateTime } from 'luxon';

@Injectable({
    providedIn: 'root'
})
export class SdlcMockDataService {

    // Roles and Users
    members: SdlcMember[] = [
        { id: 'u1', name: 'Alvaro Sanchez', role: 'admin', avatar: 'assets/images/avatars/brian-hughes.jpg' },
        { id: 'u2', name: 'Maria Lopez', role: 'lead', avatar: 'assets/images/avatars/female-01.jpg' },
        { id: 'u3', name: 'Carlos Ruiz', role: 'developer', avatar: 'assets/images/avatars/male-01.jpg' },
        { id: 'u4', name: 'Elena Gomez', role: 'qa', avatar: 'assets/images/avatars/female-02.jpg' },
        { id: 'u5', name: 'Diego Perez', role: 'user', avatar: 'assets/images/avatars/male-02.jpg' }
    ];

    // Projects
    projects: SdlcProject[] = [
        {
            id: 'p1',
            name: 'ERP - Punto de Venta v2',
            description: 'Migración completa del módulo POS a nueva arquitectura basada en microservicios y Angular 21.',
            methodology: 'agile',
            tenantId: 'megadatos-corp',
            managerId: 'u2',
            analystId: 'u1',
            leadDevId: 'u3',
            qaId: 'u4',
            teamIds: ['u3', 'u4', 'u5'],
            startDate: DateTime.now().minus({ months: 2 }).toISODate()!,
            endDate: DateTime.now().plus({ months: 4 }).toISODate()!,
            status: 'in-progress',
            overallProgress: 45,
            analysisDoc: 'El análisis funcional revela la necesidad de desacoplar el motor de impuestos del core de ventas. Se requiere soporte para múltiples divisas y regímenes fiscales dinámicos.',
            designDoc: 'Arquitectura basada en Micro-Frontends. El módulo POS será un standalone app cargado vía Module Federation.',
            createdAt: DateTime.now().minus({ months: 2 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 1 }).toISO()!
        },
        {
            id: 'p2',
            name: 'Sentinel - Sistema de Auditoría',
            description: 'Plataforma para automatización de controles internos y gestión de evidencias externas.',
            methodology: 'traditional',
            tenantId: 'audit-solutions',
            managerId: 'u1',
            analystId: 'u2',
            leadDevId: 'u3',
            qaId: 'u4',
            teamIds: ['u3', 'u4'],
            startDate: DateTime.now().minus({ months: 1 }).toISODate()!,
            endDate: DateTime.now().plus({ months: 6 }).toISODate()!,
            status: 'planning',
            overallProgress: 15,
            analysisDoc: 'Control de acceso basado en roles (RBAC) granular. Auditoría de base de datos activa.',
            designDoc: 'Esquema de base de datos relacional con particionamiento por tenant.',
            createdAt: DateTime.now().minus({ months: 1 }).toISO()!,
            updatedAt: DateTime.now().minus({ hours: 5 }).toISO()!
        }
    ];

    // Requirements (Treating these as granular Activities/Tasks for the Cronograma)
    requirements: SdlcRequirement[] = [
        {
            id: 'r1',
            projectId: 'p1',
            title: 'Análisis de Flujo de Pago',
            description: 'Definición de estados de la transacción y manejo de errores de pasarela.',
            priority: 'high',
            status: 'approved',
            type: 'functional',
            stage: 'analysis',
            assignedTo: 'u1',
            reporterId: 'u2',
            role: 'analyst',
            startDate: DateTime.now().minus({ weeks: 4 }).toISODate()!,
            endDate: DateTime.now().minus({ weeks: 3 }).toISODate()!,
            estimateHours: 16,
            actualHours: 18,
            createdAt: DateTime.now().minus({ weeks: 4 }).toISO()!,
            updatedAt: DateTime.now().minus({ weeks: 3 }).toISO()!
        },
        {
            id: 'r2',
            projectId: 'p1',
            title: 'Diseño UX/UI Standalone POS',
            description: 'Creación de prototipos en Figma y validación con usuarios finales.',
            priority: 'medium',
            status: 'approved',
            type: 'functional',
            stage: 'design',
            assignedTo: 'u2',
            reporterId: 'u1',
            role: 'analyst',
            startDate: DateTime.now().minus({ weeks: 3 }).toISODate()!,
            endDate: DateTime.now().minus({ weeks: 2 }).toISODate()!,
            estimateHours: 24,
            actualHours: 22,
            createdAt: DateTime.now().minus({ weeks: 3 }).toISO()!,
            updatedAt: DateTime.now().minus({ weeks: 2 }).toISO()!
        },
        {
            id: 'r3',
            projectId: 'p1',
            title: 'Integración Stripe SDK',
            description: 'Implementar el SDK de Stripe para procesar cobros con tarjeta.',
            priority: 'critical',
            status: 'in-progress',
            type: 'technical',
            stage: 'development',
            assignedTo: 'u3',
            reporterId: 'u2',
            role: 'developer',
            startDate: DateTime.now().minus({ weeks: 1 }).toISODate()!,
            endDate: DateTime.now().plus({ weeks: 1 }).toISODate()!,
            estimateHours: 40,
            actualHours: 28,
            createdAt: DateTime.now().minus({ weeks: 2 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 2 }).toISO()!
        },
        {
            id: 'r4',
            projectId: 'p1',
            title: 'Unit Tests Transacciones',
            description: 'Pruebas unitarias para el motor de cálculos de impuestos.',
            priority: 'high',
            status: 'pending',
            type: 'technical',
            stage: 'development',
            assignedTo: 'u3',
            reporterId: 'u3',
            role: 'developer',
            startDate: DateTime.now().plus({ days: 2 }).toISODate()!,
            endDate: DateTime.now().plus({ weeks: 1 }).toISODate()!,
            estimateHours: 12,
            actualHours: 0,
            createdAt: DateTime.now().minus({ days: 5 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 5 }).toISO()!
        },
        {
            id: 'r5',
            projectId: 'p1',
            title: 'Regresión de Seguridad QA',
            description: 'Validar que no existan vulnerabilidades en la comunicación con la pasarela.',
            priority: 'critical',
            status: 'pending',
            type: 'technical',
            stage: 'qa',
            assignedTo: 'u4',
            reporterId: 'u2',
            role: 'qa',
            startDate: DateTime.now().plus({ weeks: 1, days: 1 }).toISODate()!,
            endDate: DateTime.now().plus({ weeks: 2 }).toISODate()!,
            dependsOnId: 'r3',
            estimateHours: 20,
            actualHours: 0,
            createdAt: DateTime.now().minus({ days: 3 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 3 }).toISO()!
        },
        // Requirements for Project P2 (Traditional)
        {
            id: 'r6',
            projectId: 'p2',
            title: 'Desarrollo API Auditoría Core',
            description: 'Implementar endpoints de recolección de logs y gestión de evidencias.',
            priority: 'high',
            status: 'in-progress',
            type: 'technical',
            stage: 'development',
            assignedTo: 'u3',
            reporterId: 'u1',
            role: 'developer',
            startDate: DateTime.now().minus({ weeks: 2 }).toISODate()!,
            endDate: DateTime.now().plus({ days: 3 }).toISODate()!,
            estimateHours: 40,
            actualHours: 32,
            createdAt: DateTime.now().minus({ weeks: 2 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 1 }).toISO()!
        },
        {
            id: 'r7',
            projectId: 'p2',
            title: 'Pruebas de Estrés Auditoría',
            description: 'Verificar el comportamiento del sistema con 100k registros concurrentes.',
            priority: 'high',
            status: 'pending',
            type: 'technical',
            stage: 'qa',
            assignedTo: 'u4',
            reporterId: 'u1',
            role: 'qa',
            startDate: DateTime.now().plus({ days: 4 }).toISODate()!,
            endDate: DateTime.now().plus({ weeks: 1, days: 4 }).toISODate()!,
            dependsOnId: 'r6',
            estimateHours: 24,
            actualHours: 0,
            createdAt: DateTime.now().minus({ days: 5 }).toISO()!,
            updatedAt: DateTime.now().minus({ days: 5 }).toISO()!
        }
    ];

    // Evidence
    evidence: SdlcEvidence[] = [
        {
            id: 'e1',
            requirementId: 'r1',
            projectId: 'p1',
            stage: 'analysis',
            type: 'document',
            content: 'https://docs.stripe.com/api',
            description: 'Documentación técnica oficial de Stripe.',
            userId: 'u2',
            uploadedAt: DateTime.now().minus({ weeks: 2 }).toISO()!
        },
        {
            id: 'e2',
            requirementId: 'r2',
            projectId: 'p1',
            stage: 'design',
            type: 'image',
            content: 'assets/images/apps/ecommerce/inventory/product-detail.jpg',
            description: 'Mockup de la interfaz de pago.',
            userId: 'u2',
            uploadedAt: DateTime.now().minus({ weeks: 1 }).toISO()!
        },
        {
            id: 'e3',
            requirementId: 'r3',
            projectId: 'p1',
            stage: 'qa',
            type: 'log',
            content: 'Test Case #54: Stock validation passed. No concurrency issues found in Stress Test.',
            description: 'Evidencia de pruebas de estrés y concurrencia.',
            userId: 'u4',
            uploadedAt: DateTime.now().minus({ days: 4 }).toISO()!
        }
    ];

    // Audit Logs
    auditLogs: SdlcAuditLog[] = [
        {
            id: 'l1',
            projectId: 'p1',
            requirementId: 'r3',
            entityType: 'requirement',
            action: 'Status change',
            details: 'Moved from Pending to In Progress',
            userId: 'u3',
            timestamp: DateTime.now().minus({ days: 2 }).toISO()!
        }
    ];

    // Performance Stats (KPIs)
    personPerformance: PersonPerformance[] = [
        {
            userId: 'u3',
            userName: 'Carlos Ruiz',
            milestoneCompliance: 92,
            avgTaskCompletionTime: 22.5,
            reworkCount: 3,
            bugsInProduction: 1,
            productivityScore: 88
        },
        {
            userId: 'u4',
            userName: 'Elena Gomez',
            milestoneCompliance: 98,
            avgTaskCompletionTime: 18.2,
            reworkCount: 0,
            bugsInProduction: 0,
            productivityScore: 95
        }
    ];

    projectKPIs: ProjectKPIs[] = [
        {
            projectId: 'p1',
            scheduleDeviation: -2,
            totalTimeVsEstimated: 105,
            progressByStage: {
                gathering: 100,
                analysis: 100,
                design: 80,
                development: 40,
                qa: 20,
                approval: 0,
                deployment: 0,
                support: 0,
                closure: 0
            },
            bottlenecks: ['QA queue for Module Sales', 'Design approvals pending']
        }
    ];

    teamSyncKPIs: TeamSyncKPIs[] = [
        {
            teamId: 't1',
            performance: 94,
            loadDistribution: { 'u3': 5, 'u4': 2, 'u2': 1 },
            avgTimePerTaskType: { 'technical': 32, 'functional': 18, 'bug': 4, 'improvement': 12 }
        }
    ];

    constructor() {}
}
