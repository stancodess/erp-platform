import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { SdlcMetricsService } from '../../services/sdlc-metrics.service';
import { PersonPerformance, TeamSyncKPIs } from '../../models/sdlc.types';
import { MetricWidgetComponent } from '../../components/metric-widgets/metric-widget.component';

@Component({
    selector: 'app-sdlc-metrics',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatTableModule, MetricWidgetComponent],
    templateUrl: './metrics.component.html'
})
export class SdlcMetricsComponent implements OnInit {
    private _metricsService = inject(SdlcMetricsService);

    performance: PersonPerformance[] = [];
    teamKPIs: TeamSyncKPIs | null = null;
    displayedColumns: string[] = ['name', 'milestone', 'avgTime', 'rework', 'bugs', 'score'];

    ngOnInit(): void {
        this._metricsService.getGlobalPerformance().subscribe(p => this.performance = p);
        this._metricsService.getTeamSyncKPIs('t1').subscribe(k => this.teamKPIs = k);
    }
}
