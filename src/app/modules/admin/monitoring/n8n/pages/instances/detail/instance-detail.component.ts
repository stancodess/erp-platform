import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, NgClass, PercentPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MonitoringAlert, MonitoringInstance } from '../../../models/n8n-monitoring.types';
import { MonitoringInstanceService } from '../../../services/monitoring-instance.service';
import { MockMonitoringDataService } from '../../../services/mock-monitoring-data.service';
import { N8nStatusBadgeComponent } from '../../../components/status-badge/status-badge.component';
import { N8nMetricCardComponent } from '../../../components/metric-card/metric-card.component';
import { N8nInstanceWorkflowsComponent } from '../workflows/instance-workflows.component';

@Component({
    selector: 'app-n8n-instance-detail',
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
        MatTabsModule,
        MatTooltipModule,
        N8nStatusBadgeComponent,
        N8nMetricCardComponent,
        N8nInstanceWorkflowsComponent,
    ],
    templateUrl: './instance-detail.component.html',
})
export class N8nInstanceDetailComponent implements OnInit {
    private _instanceSvc = inject(MonitoringInstanceService);
    private _mock = inject(MockMonitoringDataService);
    private _snackBar = inject(MatSnackBar);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);

    instance: MonitoringInstance | null = null;
    isLoading = true;
    isSyncing = false;
    alerts: MonitoringAlert[] = [];

    ngOnInit(): void {
        const id = this._route.snapshot.paramMap.get('id')!;
        this._instanceSvc.getInstance(id).subscribe({
            next: (inst) => {
                this.instance = inst;
                this.isLoading = false;
                this.alerts = this._mock.alerts.filter(a => a.instanceId === id && !a.resolvedAt);
            },
            error: () => {
                this.isLoading = false;
                this._snackBar.open('No se pudo cargar la instancia.', 'Cerrar', { duration: 3000 });
                this._router.navigate(['/monitoring/n8n/instances']);
            },
        });
    }

    sync(): void {
        if (!this.instance) return;
        this.isSyncing = true;
        this._instanceSvc.syncInstance(this.instance.id).subscribe({
            next: (updated) => {
                this.instance = updated;
                this.isSyncing = false;
                this._snackBar.open('Sincronización completada.', 'Cerrar', { duration: 3000 });
            },
            error: () => {
                this.isSyncing = false;
                this._snackBar.open('Error al sincronizar.', 'Cerrar', { duration: 3000 });
            },
        });
    }

    getSuccessRate(): number {
        if (!this.instance) return 0;
        const total = this.instance.totalWorkflows;
        if (total === 0) return 0;
        return this.instance.activeWorkflows / total;
    }

    getEnvLabel(): string {
        const map: Record<string, string> = {
            production: 'Producción',
            qa: 'QA',
            development: 'Desarrollo',
        };
        return map[this.instance?.environment ?? ''] ?? '';
    }

    getSeverityClass(severity: string): string {
        const map: Record<string, string> = {
            critical: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
            error: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
            warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
            info: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
        };
        return map[severity] ?? '';
    }

    getSeverityIcon(severity: string): string {
        const map: Record<string, string> = {
            critical: 'heroicons_solid:fire',
            error: 'heroicons_solid:x-circle',
            warning: 'heroicons_solid:exclamation-triangle',
            info: 'heroicons_solid:information-circle',
        };
        return map[severity] ?? 'heroicons_solid:bell';
    }
}
