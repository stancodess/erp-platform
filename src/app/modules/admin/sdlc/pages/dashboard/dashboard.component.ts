import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SdlcProjectService } from '../../services/sdlc-project.service';
import { SdlcMetricsService } from '../../services/sdlc-metrics.service';
import { SdlcProject } from '../../models/sdlc.types';
import { MetricWidgetComponent } from '../../components/metric-widgets/metric-widget.component';

@Component({
    selector: 'app-sdlc-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MetricWidgetComponent],
    templateUrl: './dashboard.component.html'
})
export class SdlcDashboardComponent implements OnInit {
    private _projectService = inject(SdlcProjectService);
    private _metricsService = inject(SdlcMetricsService);

    projects: SdlcProject[] = [];
    stats = {
        totalProjects: 0,
        completedProjects: 0,
        activeTasks: 0,
        avgCompletion: 0
    };

    ngOnInit(): void {
        this._projectService.getProjects().subscribe(projects => {
            this.projects = projects;
            this.calculateStats();
        });
    }

    calculateStats(): void {
        this.stats.totalProjects = this.projects.length;
        this.stats.completedProjects = this.projects.filter(p => p.status === 'completed').length;
        this.stats.avgCompletion = this.projects.length > 0 
            ? Math.round(this.projects.reduce((acc, p) => acc + p.overallProgress, 0) / this.projects.length)
            : 0;
        this.stats.activeTasks = 12; // Mocked for now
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
