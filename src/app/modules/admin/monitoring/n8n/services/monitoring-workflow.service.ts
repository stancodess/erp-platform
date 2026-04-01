// ─────────────────────────────────────────────────────────────────────────────
// Monitoring Workflow Service
// Manages workflows associated with n8n instances.
//
// ⚠️  ARCHITECTURE NOTE — Future backend endpoints:
//   - getWorkflows(instanceId) → GET /api/monitoring/instances/:id/workflows
//   - getWorkflow(id)          → GET /api/monitoring/workflows/:id
//   - toggleWorkflow(id)       → PATCH /api/monitoring/workflows/:id/toggle
//   - retryExecution(id)       → POST  /api/monitoring/workflows/:id/retry
//   - getExecutions(id)        → GET   /api/monitoring/workflows/:id/executions
// ─────────────────────────────────────────────────────────────────────────────

import { Injectable, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { WorkflowExecution, WorkflowStatus, WorkflowSummary } from '../models/n8n-monitoring.types';
import { MockMonitoringDataService } from './mock-monitoring-data.service';

export interface WorkflowListParams {
    instanceId?: string;
    search?: string;
    status?: WorkflowStatus | 'all';
}

@Injectable({ providedIn: 'root' })
export class MonitoringWorkflowService {
    private _mock = inject(MockMonitoringDataService);

    /**
     * Returns workflows, optionally filtered by instance and/or status.
     * Future: GET /api/monitoring/instances/:instanceId/workflows?search=&status=
     */
    getWorkflows(params: WorkflowListParams = {}): Observable<WorkflowSummary[]> {
        let data = [...this._mock.workflows];

        if (params.instanceId) {
            data = data.filter(w => w.instanceId === params.instanceId);
        }

        if (params.search) {
            const q = params.search.toLowerCase();
            data = data.filter(w => w.name.toLowerCase().includes(q));
        }

        if (params.status && params.status !== 'all') {
            data = data.filter(w => w.status === params.status);
        }

        return of(data).pipe(delay(300));
    }

    /**
     * Returns a single workflow by ID.
     * Future: GET /api/monitoring/workflows/:id
     */
    getWorkflow(id: string): Observable<WorkflowSummary> {
        const workflow = this._mock.workflows.find(w => w.id === id);
        if (!workflow) {
            return throwError(() => new Error(`Workflow ${id} not found`));
        }
        return of({ ...workflow }).pipe(delay(200));
    }

    /**
     * Returns execution history for a workflow.
     * Future: GET /api/monitoring/workflows/:id/executions
     */
    getExecutions(workflowId: string): Observable<WorkflowExecution[]> {
        const executions = this._mock.getExecutionsForWorkflow(workflowId);
        return of(executions).pipe(delay(300));
    }

    /**
     * Toggles a workflow's active/inactive state.
     * Future: PATCH /api/monitoring/workflows/:id/toggle
     */
    toggleWorkflow(id: string): Observable<WorkflowSummary> {
        const idx = this._mock.workflows.findIndex(w => w.id === id);
        if (idx === -1) return throwError(() => new Error(`Workflow ${id} not found`));
        const wf = this._mock.workflows[idx];
        wf.isActive = !wf.isActive;
        wf.status = wf.isActive ? 'active' : 'inactive';
        wf.updatedAt = new Date().toISOString();
        return of({ ...wf }).pipe(delay(400));
    }

    /**
     * Simulates retrying a failed workflow execution.
     * Future: POST /api/monitoring/workflows/:id/retry
     */
    retryExecution(id: string): Observable<{ queued: boolean; message: string }> {
        const workflow = this._mock.workflows.find(w => w.id === id);
        if (!workflow) return throwError(() => new Error(`Workflow ${id} not found`));
        // Reset errors in mock
        const idx = this._mock.workflows.indexOf(workflow);
        this._mock.workflows[idx].recentErrors = 0;
        this._mock.workflows[idx].status = 'active';
        return of({
            queued: true,
            message: `El workflow "${workflow.name}" fue encolado para re-ejecución.`,
        }).pipe(delay(800));
    }
}
