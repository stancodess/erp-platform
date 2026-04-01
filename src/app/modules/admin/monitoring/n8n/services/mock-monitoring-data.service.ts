// ─────────────────────────────────────────────────────────────────────────────
// Mock Monitoring Data Service
// Provides realistic seed data for development/demo purposes.
// All data is in-memory and resets on page reload.
// When switching to a real backend, replace usages of this service with
// HTTP calls in the feature services (monitoring-instance.service.ts, etc.)
// ─────────────────────────────────────────────────────────────────────────────

import { Injectable } from '@angular/core';
import {
    AlertSeverity,
    EnvironmentType,
    InstanceStatus,
    MonitoringAlert,
    MonitoringInstance,
    MonitoringSettings,
    WorkflowExecution,
    WorkflowStatus,
    WorkflowSummary,
} from '../models/n8n-monitoring.types';

@Injectable({ providedIn: 'root' })
export class MockMonitoringDataService {
    // ── Instances ────────────────────────────────────────────────────────────

    readonly instances: MonitoringInstance[] = [
        {
            id: 'inst-001',
            name: 'Producción Principal',
            baseUrl: 'https://n8n.production.internal',
            apiKey: 'n8n_api_prod_xxxxxxxxxxxxxxxxxxxx',
            environment: 'production',
            description: 'Instancia principal de producción. Maneja todos los flujos críticos del negocio.',
            isActive: true,
            autoSync: true,
            syncIntervalMinutes: 5,
            connectionStatus: 'online',
            n8nVersion: '1.32.0',
            lastSyncAt: new Date(Date.now() - 3 * 60000).toISOString(),
            createdAt: '2024-01-10T08:00:00Z',
            updatedAt: '2024-03-15T14:20:00Z',
            totalWorkflows: 10,
            activeWorkflows: 8,
            inactiveWorkflows: 1,
            errorWorkflows: 1,
        },
        {
            id: 'inst-002',
            name: 'Producción Backup',
            baseUrl: 'https://n8n.backup.production.internal',
            apiKey: 'n8n_api_backup_xxxxxxxxxxxxxxxxxxxx',
            environment: 'production',
            description: 'Instancia de respaldo. Mantiene workflows críticos como contingencia.',
            isActive: true,
            autoSync: true,
            syncIntervalMinutes: 10,
            connectionStatus: 'warning',
            n8nVersion: '1.30.2',
            lastSyncAt: new Date(Date.now() - 45 * 60000).toISOString(),
            createdAt: '2024-02-01T09:00:00Z',
            updatedAt: '2024-03-20T10:00:00Z',
            totalWorkflows: 8,
            activeWorkflows: 5,
            inactiveWorkflows: 2,
            errorWorkflows: 1,
        },
        {
            id: 'inst-003',
            name: 'QA - Testing',
            baseUrl: 'https://n8n.qa.internal',
            apiKey: 'n8n_api_qa_xxxxxxxxxxxxxxxxxxxx',
            environment: 'qa',
            description: 'Entorno de calidad para pruebas de nuevos workflows antes de promover a producción.',
            isActive: true,
            autoSync: false,
            syncIntervalMinutes: 30,
            connectionStatus: 'online',
            n8nVersion: '1.32.0',
            lastSyncAt: new Date(Date.now() - 2 * 3600000).toISOString(),
            createdAt: '2024-01-15T11:00:00Z',
            updatedAt: '2024-03-18T16:30:00Z',
            totalWorkflows: 6,
            activeWorkflows: 4,
            inactiveWorkflows: 2,
            errorWorkflows: 0,
        },
        {
            id: 'inst-004',
            name: 'Desarrollo Local',
            baseUrl: 'http://localhost:5678',
            apiKey: 'n8n_api_dev_xxxxxxxxxxxxxxxxxxxx',
            environment: 'development',
            description: 'Instancia local de desarrollo. Sincronización manual.',
            isActive: false,
            autoSync: false,
            syncIntervalMinutes: 60,
            connectionStatus: 'out-of-sync',
            n8nVersion: '1.29.1',
            lastSyncAt: new Date(Date.now() - 72 * 3600000).toISOString(),
            createdAt: '2024-03-01T07:00:00Z',
            updatedAt: '2024-03-25T12:00:00Z',
            totalWorkflows: 8,
            activeWorkflows: 3,
            inactiveWorkflows: 4,
            errorWorkflows: 1,
        },
    ];

    // ── Workflows ────────────────────────────────────────────────────────────

    readonly workflows: WorkflowSummary[] = [
        // inst-001 workflows
        ...this._genWorkflows('inst-001', [
            { name: 'Sincronización CRM → ERP', status: 'active', errors: 0, executions: 1240 },
            { name: 'Notificaciones de pedidos', status: 'active', errors: 0, executions: 892 },
            { name: 'Reporte diario de ventas', status: 'active', errors: 0, executions: 180 },
            { name: 'Backup de base de datos', status: 'active', errors: 0, executions: 360 },
            { name: 'Alertas de inventario bajo', status: 'active', errors: 0, executions: 220 },
            { name: 'Integración con facturación', status: 'active', errors: 0, executions: 540 },
            { name: 'Limpieza de logs', status: 'active', errors: 0, executions: 90 },
            { name: 'Monitor de uptime', status: 'active', errors: 0, executions: 4320 },
            { name: 'Sincronización de precios', status: 'inactive', errors: 0, executions: 45 },
            { name: 'Importación de datos legados', status: 'error', errors: 3, executions: 12 },
        ]),
        // inst-002 workflows
        ...this._genWorkflows('inst-002', [
            { name: 'Respaldo CRM crítico', status: 'active', errors: 0, executions: 720 },
            { name: 'Alertas de pago fallido', status: 'active', errors: 1, executions: 88 },
            { name: 'Sincronización de usuarios', status: 'active', errors: 0, executions: 310 },
            { name: 'Webhook procesador', status: 'active', errors: 0, executions: 1100 },
            { name: 'Generador de reportes backup', status: 'active', errors: 0, executions: 95 },
            { name: 'Migración de archivos', status: 'inactive', errors: 0, executions: 5 },
            { name: 'Monitor de errores', status: 'inactive', errors: 0, executions: 200 },
            { name: 'Validación de datos', status: 'error', errors: 7, executions: 30 },
        ]),
        // inst-003 workflows
        ...this._genWorkflows('inst-003', [
            { name: 'Test - Flujo de ventas', status: 'active', errors: 0, executions: 42 },
            { name: 'Test - Notificaciones email', status: 'active', errors: 0, executions: 18 },
            { name: 'Test - Integración CRM v2', status: 'active', errors: 0, executions: 28 },
            { name: 'Test - Reportes automatizados', status: 'active', errors: 0, executions: 15 },
            { name: 'Test - Backup experimental', status: 'inactive', errors: 0, executions: 7 },
            { name: 'Test - Parser de facturas', status: 'inactive', errors: 0, executions: 3 },
        ]),
        // inst-004 workflows
        ...this._genWorkflows('inst-004', [
            { name: 'Dev - Prototipo integración', status: 'active', errors: 0, executions: 12 },
            { name: 'Dev - Webhook experimental', status: 'active', errors: 2, executions: 8 },
            { name: 'Dev - Parser CSV', status: 'active', errors: 0, executions: 25 },
            { name: 'Dev - Email transaccional', status: 'inactive', errors: 0, executions: 4 },
            { name: 'Dev - Sync prueba', status: 'inactive', errors: 0, executions: 2 },
            { name: 'Dev - Alertas customizadas', status: 'inactive', errors: 0, executions: 6 },
            { name: 'Dev - ETL experimental', status: 'inactive', errors: 0, executions: 0 },
            { name: 'Dev - Carga masiva', status: 'error', errors: 5, executions: 3 },
        ]),
    ];

    // ── Alerts ───────────────────────────────────────────────────────────────

    readonly alerts: MonitoringAlert[] = [
        {
            id: 'alert-001',
            instanceId: 'inst-002',
            instanceName: 'Producción Backup',
            workflowId: null,
            workflowName: null,
            severity: 'warning',
            title: 'Latencia de sincronización elevada',
            message: 'La sincronización lleva más de 45 minutos sin completarse. Revisa la conectividad de la instancia.',
            isRead: false,
            createdAt: new Date(Date.now() - 48 * 60000).toISOString(),
            resolvedAt: null,
        },
        {
            id: 'alert-002',
            instanceId: 'inst-001',
            instanceName: 'Producción Principal',
            workflowId: 'wf-inst-001-009',
            workflowName: 'Importación de datos legados',
            severity: 'error',
            title: 'Workflow con fallos repetidos',
            message: 'El workflow "Importación de datos legados" ha fallado 3 veces consecutivas. Se requiere revisión.',
            isRead: false,
            createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
            resolvedAt: null,
        },
        {
            id: 'alert-003',
            instanceId: 'inst-004',
            instanceName: 'Desarrollo Local',
            workflowId: null,
            workflowName: null,
            severity: 'info',
            title: 'Instancia fuera de sincronía',
            message: 'La instancia "Desarrollo Local" no se sincroniza hace más de 72 horas.',
            isRead: true,
            createdAt: new Date(Date.now() - 72 * 3600000).toISOString(),
            resolvedAt: null,
        },
        {
            id: 'alert-004',
            instanceId: 'inst-002',
            instanceName: 'Producción Backup',
            workflowId: 'wf-inst-002-007',
            workflowName: 'Validación de datos',
            severity: 'critical',
            title: 'Workflow crítico con múltiples errores',
            message: 'El workflow "Validación de datos" registra 7 errores en las últimas 24h. Impacto en pipeline de datos.',
            isRead: false,
            createdAt: new Date(Date.now() - 6 * 3600000).toISOString(),
            resolvedAt: null,
        },
        {
            id: 'alert-005',
            instanceId: 'inst-003',
            instanceName: 'QA - Testing',
            workflowId: null,
            workflowName: null,
            severity: 'info',
            title: 'Sincronización completada',
            message: 'La instancia QA se sincronizó correctamente. 6 workflows procesados.',
            isRead: true,
            createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
            resolvedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
        },
    ];

    // ── Settings ─────────────────────────────────────────────────────────────

    settings: MonitoringSettings = {
        autoSync: true,
        defaultSyncIntervalMinutes: 10,
        visualAlerts: true,
        emailAlerts: false,
        emailRecipients: ['admin@empresa.com'],
        telegramAlerts: false,
        telegramChatId: '',
        alertOnWorkflowError: true,
        alertOnInstanceOffline: true,
        alertOnSyncFailure: true,
        retentionDays: 30,
        moduleEnabled: true,
    };

    // ── Private helpers ──────────────────────────────────────────────────────

    private _idCounter = 1;

    private _genWorkflows(
        instanceId: string,
        specs: { name: string; status: WorkflowStatus; errors: number; executions: number }[]
    ): WorkflowSummary[] {
        return specs.map((spec, idx) => {
            const id = `wf-${instanceId}-${String(idx + 1).padStart(3, '0')}`;
            const successRate = spec.executions > 0 ? Math.max(0, spec.executions - spec.errors) / spec.executions : 1;
            return {
                id,
                instanceId,
                name: spec.name,
                status: spec.status,
                isActive: spec.status === 'active',
                createdBy: ['admin@empresa.com', 'dev@empresa.com', 'operations@empresa.com'][idx % 3],
                createdAt: new Date(Date.now() - (idx + 1) * 7 * 24 * 3600000).toISOString(),
                updatedAt: new Date(Date.now() - idx * 24 * 3600000).toISOString(),
                lastExecutionAt:
                    spec.executions > 0
                        ? new Date(Date.now() - idx * 3600000 - Math.random() * 3600000).toISOString()
                        : null,
                lastExecutionStatus:
                    spec.status === 'error' ? 'error' : spec.executions > 0 ? 'success' : null,
                totalExecutions: spec.executions,
                successfulExecutions: Math.round(spec.executions * successRate),
                failedExecutions: spec.errors,
                recentErrors: spec.errors,
                avgDurationMs: 800 + Math.random() * 4200,
            } as WorkflowSummary;
        });
    }

    /** Generate mock executions for a given workflow */
    getExecutionsForWorkflow(workflowId: string): WorkflowExecution[] {
        const wf = this.workflows.find(w => w.id === workflowId);
        if (!wf) return [];
        const count = Math.min(wf.totalExecutions, 10);
        return Array.from({ length: count }, (_, i) => {
            const isError = i === 0 && wf.status === 'error';
            const startedAt = new Date(Date.now() - i * 3600000 * (1 + Math.random())).toISOString();
            const durationMs = isError ? null : Math.round(800 + Math.random() * 4200);
            return {
                id: `exec-${workflowId}-${i + 1}`,
                workflowId,
                status: isError ? 'error' : i < 2 && wf.recentErrors > 0 ? 'error' : 'success',
                startedAt,
                finishedAt: durationMs ? new Date(new Date(startedAt).getTime() + durationMs).toISOString() : null,
                durationMs,
                errorMessage: isError ? 'Timeout: La conexión con el servicio externo no respondió en el tiempo esperado.' : null,
                retryCount: isError ? 2 : 0,
            } as WorkflowExecution;
        });
    }

    /** Generate a new unique ID */
    generateId(prefix: string = 'item'): string {
        return `${prefix}-${Date.now()}-${this._idCounter++}`;
    }
}
