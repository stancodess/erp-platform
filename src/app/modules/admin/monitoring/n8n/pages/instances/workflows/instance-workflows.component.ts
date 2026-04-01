import { Component, Input, OnInit, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { WorkflowStatus, WorkflowSummary } from '../../../models/n8n-monitoring.types';
import { MonitoringWorkflowService } from '../../../services/monitoring-workflow.service';

@Component({
    selector: 'app-n8n-instance-workflows',
    standalone: true,
    imports: [
        DatePipe,
        NgClass,
        RouterLink,
        FormsModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSnackBarModule,
        MatTooltipModule,
    ],
    templateUrl: './instance-workflows.component.html',
})
export class N8nInstanceWorkflowsComponent implements OnInit {
    @Input() instanceId!: string;

    private _wfSvc = inject(MonitoringWorkflowService);
    private _snackBar = inject(MatSnackBar);

    workflows: WorkflowSummary[] = [];
    isLoading = false;
    searchQuery = '';
    filterStatus: WorkflowStatus | 'all' = 'all';

    ngOnInit(): void {
        this.load();
    }

    load(): void {
        this.isLoading = true;
        this._wfSvc.getWorkflows({
            instanceId: this.instanceId,
            search: this.searchQuery,
            status: this.filterStatus,
        }).subscribe({
            next: (wfs) => {
                this.workflows = wfs;
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            },
        });
    }

    toggleWorkflow(wf: WorkflowSummary): void {
        this._wfSvc.toggleWorkflow(wf.id).subscribe({
            next: (updated) => {
                const idx = this.workflows.findIndex(w => w.id === updated.id);
                if (idx >= 0) this.workflows[idx] = updated;
                this._snackBar.open(
                    updated.isActive ? `"${updated.name}" activado` : `"${updated.name}" desactivado`,
                    'Cerrar', { duration: 2500 }
                );
            },
        });
    }

    getStatusClass(status: WorkflowStatus): string {
        const map: Record<WorkflowStatus, string> = {
            active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
            inactive: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
            error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
        };
        return map[status] ?? '';
    }

    getStatusLabel(status: WorkflowStatus): string {
        const map: Record<WorkflowStatus, string> = { active: 'Activo', inactive: 'Inactivo', error: 'Error' };
        return map[status] ?? status;
    }

    getStatusIcon(status: WorkflowStatus): string {
        const map: Record<WorkflowStatus, string> = {
            active: 'heroicons_solid:check-circle',
            inactive: 'heroicons_solid:pause-circle',
            error: 'heroicons_solid:x-circle',
        };
        return map[status];
    }

    formatDuration(ms: number): string {
        if (ms < 1000) return `${Math.round(ms)}ms`;
        return `${(ms / 1000).toFixed(1)}s`;
    }
}
