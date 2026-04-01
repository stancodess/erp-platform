import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, NgClass, PercentPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MonitoringWorkflowService } from '../../services/monitoring-workflow.service';
import { MockMonitoringDataService } from '../../services/mock-monitoring-data.service';
import { WorkflowExecution, WorkflowSummary } from '../../models/n8n-monitoring.types';

@Component({
    selector: 'app-n8n-workflow-detail',
    standalone: true,
    imports: [
        DatePipe,
        NgClass,
        PercentPipe,
        RouterLink,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        MatTooltipModule,
    ],
    templateUrl: './workflow-detail.component.html',
})
export class N8nWorkflowDetailComponent implements OnInit {
    private _wfSvc = inject(MonitoringWorkflowService);
    private _mock = inject(MockMonitoringDataService);
    private _snackBar = inject(MatSnackBar);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);

    workflow: WorkflowSummary | null = null;
    executions: WorkflowExecution[] = [];
    isLoading = true;
    isRetrying = false;
    isToggling = false;

    ngOnInit(): void {
        const id = this._route.snapshot.paramMap.get('id')!;
        this._wfSvc.getWorkflow(id).subscribe({
            next: (wf) => {
                this.workflow = wf;
                this.executions = this._mock.getExecutionsForWorkflow(id);
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
                this._snackBar.open('No se pudo cargar el workflow.', 'Cerrar', { duration: 3000 });
                this._router.navigate(['/monitoring/n8n/instances']);
            },
        });
    }

    toggleWorkflow(): void {
        if (!this.workflow) return;
        this.isToggling = true;
        this._wfSvc.toggleWorkflow(this.workflow.id).subscribe({
            next: (updated) => {
                this.workflow = updated;
                this.isToggling = false;
                this._snackBar.open(
                    updated.isActive ? 'Workflow activado' : 'Workflow desactivado',
                    'Cerrar', { duration: 2500 }
                );
            },
            error: () => {
                this.isToggling = false;
            },
        });
    }

    retryExecution(): void {
        if (!this.workflow) return;
        this.isRetrying = true;
        this._wfSvc.retryExecution(this.workflow.id).subscribe({
            next: (res) => {
                this.isRetrying = false;
                this._snackBar.open(res.message, 'Cerrar', { duration: 4000 });
            },
            error: () => {
                this.isRetrying = false;
            },
        });
    }

    getSuccessRate(): number {
        if (!this.workflow || this.workflow.totalExecutions === 0) return 0;
        return this.workflow.successfulExecutions / this.workflow.totalExecutions;
    }

    getStatusClass(): string {
        const map: Record<string, string> = {
            active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            inactive: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
            error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
        };
        return map[this.workflow?.status ?? ''] ?? '';
    }

    getStatusLabel(): string {
        const map: Record<string, string> = { active: 'Activo', inactive: 'Inactivo', error: 'Con errores' };
        return map[this.workflow?.status ?? ''] ?? '';
    }

    getExecStatusClass(status: string): string {
        const map: Record<string, string> = {
            success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
            error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
            running: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
            waiting: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
        };
        return map[status] ?? '';
    }

    formatDuration(ms: number | null): string {
        if (ms === null) return '—';
        if (ms < 1000) return `${Math.round(ms)}ms`;
        return `${(ms / 1000).toFixed(2)}s`;
    }

    getInstanceName(): string {
        const inst = this._mock.instances.find(i => i.id === this.workflow?.instanceId);
        return inst?.name ?? this.workflow?.instanceId ?? '—';
    }

    getInstanceEnvLabel(): string {
        const inst = this._mock.instances.find(i => i.id === this.workflow?.instanceId);
        const map: Record<string, string> = { production: 'Producción', qa: 'QA', development: 'Desarrollo' };
        return map[inst?.environment ?? ''] ?? '—';
    }
}
