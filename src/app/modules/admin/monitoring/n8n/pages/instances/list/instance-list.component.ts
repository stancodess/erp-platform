import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { BehaviorSubject, catchError, finalize, of, switchMap } from 'rxjs';
import { EnvironmentType, InstanceStatus, MonitoringInstance } from '../../../models/n8n-monitoring.types';
import { MonitoringInstanceService } from '../../../services/monitoring-instance.service';
import { N8nStatusBadgeComponent } from '../../../components/status-badge/status-badge.component';
import { N8nDeleteConfirmDialogComponent } from './delete-confirm-dialog.component';

@Component({
    selector: 'app-n8n-instance-list',
    standalone: true,
    imports: [
        DatePipe,
        NgClass,
        RouterLink,
        FormsModule,
        MatButtonModule,
        MatDialogModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatMenuModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSnackBarModule,
        MatTableModule,
        MatTooltipModule,
        N8nStatusBadgeComponent,
    ],
    templateUrl: './instance-list.component.html',
})
export class N8nInstanceListComponent implements OnInit {
    private _instanceSvc = inject(MonitoringInstanceService);
    private _snackBar = inject(MatSnackBar);
    private _dialog = inject(MatDialog);
    private _router = inject(Router);

    // State
    instances: MonitoringInstance[] = [];
    isLoading = false;
    errorMsg: string | null = null;
    totalItems = 0;

    // Filters
    searchQuery = '';
    filterStatus: InstanceStatus | 'all' = 'all';
    filterEnv: EnvironmentType | 'all' = 'all';
    pageIndex = 0;
    pageSize = 10;

    displayedColumns = [
        'name',
        'environment',
        'connectionStatus',
        'isActive',
        'n8nVersion',
        'lastSyncAt',
        'workflows',
        'actions',
    ];

    private _refresh$ = new BehaviorSubject<void>(undefined);

    ngOnInit(): void {
        this._refresh$.pipe(
            switchMap(() => {
                this.isLoading = true;
                this.errorMsg = null;
                return this._instanceSvc.getInstances({
                    search: this.searchQuery,
                    status: this.filterStatus,
                    environment: this.filterEnv,
                    page: this.pageIndex,
                    size: this.pageSize,
                }).pipe(
                    catchError(err => {
                        this.errorMsg = err.message ?? 'Error al cargar las instancias.';
                        return of({ data: [], pagination: { total: 0, page: 0, size: 10, totalPages: 0 } });
                    }),
                    finalize(() => (this.isLoading = false))
                );
            })
        ).subscribe(res => {
            this.instances = res.data;
            this.totalItems = res.pagination.total;
        });
    }

    refresh(): void {
        this._refresh$.next();
    }

    onSearch(value: string): void {
        this.searchQuery = value;
        this.pageIndex = 0;
        this.refresh();
    }

    onFilterChange(): void {
        this.pageIndex = 0;
        this.refresh();
    }

    onPage(event: PageEvent): void {
        this.pageIndex = event.pageIndex;
        this.pageSize = event.pageSize;
        this.refresh();
    }

    toggleMonitoring(instance: MonitoringInstance): void {
        this._instanceSvc.toggleMonitoring(instance.id).subscribe({
            next: (updated) => {
                const idx = this.instances.findIndex(i => i.id === updated.id);
                if (idx >= 0) this.instances[idx] = updated;
                const msg = updated.isActive ? 'Monitoreo activado' : 'Monitoreo desactivado';
                this._snackBar.open(msg, 'Cerrar', { duration: 3000 });
            },
            error: () => this._snackBar.open('Error al cambiar estado de monitoreo.', 'Cerrar', { duration: 3000 }),
        });
    }

    deleteInstance(instance: MonitoringInstance): void {
        const dialogRef = this._dialog.open(N8nDeleteConfirmDialogComponent, {
            data: { name: instance.name },
            width: '400px',
        });
        dialogRef.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            this._instanceSvc.deleteInstance(instance.id).subscribe({
                next: () => {
                    this._snackBar.open(`"${instance.name}" eliminada.`, 'Cerrar', { duration: 3000 });
                    this.refresh();
                },
                error: () => this._snackBar.open('Error al eliminar la instancia.', 'Cerrar', { duration: 3000 }),
            });
        });
    }

    trackById(_: number, item: MonitoringInstance): string {
        return item.id;
    }

    getEnvLabel(env: EnvironmentType): string {
        const map: Record<EnvironmentType, string> = {
            development: 'Desarrollo',
            qa: 'QA',
            production: 'Producción',
        };
        return map[env] ?? env;
    }

    getEnvClass(env: EnvironmentType): string {
        const map: Record<EnvironmentType, string> = {
            production: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
            qa: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
            development: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
        };
        return map[env] ?? '';
    }
}
