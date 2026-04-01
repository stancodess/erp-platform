import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Subject, takeUntil } from 'rxjs';
import { SdlcProjectService } from '../../../services/sdlc-project.service';
import { SdlcMetricsService } from '../../../services/sdlc-metrics.service';
import { SdlcProject, SdlcStage } from '../../../models/sdlc.types';
import { SdlcTimelineComponent } from '../../../components/timeline/timeline.component';
import { KanbanBoardComponent } from '../../../components/kanban-board/kanban-board.component';
import { EvidenceViewerComponent } from '../../../components/evidence-viewer/evidence-viewer.component';
import { MetricWidgetComponent } from '../../../components/metric-widgets/metric-widget.component';
import { SdlcScheduleComponent } from '../../../components/schedule/schedule.component';
import { SdlcMockDataService } from '../../../services/sdlc-mock-data.service';

@Component({
    selector: 'app-sdlc-project-detail',
    standalone: true,
    imports: [
        CommonModule, 
        RouterLink, 
        MatButtonModule, 
        MatIconModule, 
        MatTabsModule, 
        MatTooltipModule,
        SdlcTimelineComponent,
        KanbanBoardComponent,
        EvidenceViewerComponent,
        MetricWidgetComponent,
        SdlcScheduleComponent
    ],
    templateUrl: './project-detail.component.html'
})
export class SdlcProjectDetailComponent implements OnInit, OnDestroy {
    private _activatedRoute = inject(ActivatedRoute);
    private _projectService = inject(SdlcProjectService);
    private _metricsService = inject(SdlcMetricsService);
    private _mockData = inject(SdlcMockDataService);
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    project: SdlcProject | null = null;
    projectKPIs: any = null;
    projectOverview: any = null;
    currentStage: SdlcStage = 'development'; // Mocked current stage

    ngOnInit(): void {
        this._activatedRoute.params
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(params => {
                const id = params['id'];
                if (id) {
                    this._loadProject(id);
                }
            });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    getMemberName(id: string | undefined): string {
        if (!id) return 'Sin asignar';
        return this._mockData.members.find(m => m.id === id)?.name || 'Desconocido';
    }

    private _loadProject(id: string): void {
        this._projectService.getProjectById(id).subscribe(project => {
            this.project = project;
            if (this.project) {
                // Determine current stage based on progress or logic
                // For mock, we keep it static or could derive it
            }
            this._loadMetrics(id);
        });
    }

    private _loadMetrics(id: string): void {
        this._metricsService.getProjectKPIs(id).subscribe(kpis => this.projectKPIs = kpis);
        this._metricsService.calculateProjectOverview(id).subscribe(overview => this.projectOverview = overview);
    }

    getStatusClass(status: string): string {
        const map: any = {
            'planning': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
            'in-progress': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
            'on-hold': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
            'completed': 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
        };
        return map[status] || 'bg-gray-100 text-gray-700';
    }

    getStatusLabel(status: string): string {
        const map: any = {
            'planning': 'Planeación',
            'in-progress': 'En Marcha',
            'on-hold': 'Detenido',
            'completed': 'Finalizado'
        };
        return map[status] || status;
    }
}
