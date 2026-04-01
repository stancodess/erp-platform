import { Injectable, inject } from '@angular/core';
import { Observable, of, delay, map } from 'rxjs';
import { PersonPerformance, ProjectKPIs, TeamSyncKPIs, SdlcStage, SDLC_STAGES } from '../models/sdlc.types';
import { SdlcMockDataService } from './sdlc-mock-data.service';

@Injectable({
    providedIn: 'root'
})
export class SdlcMetricsService {
    private _mockData = inject(SdlcMockDataService);

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get performance stats for all members
     */
    getGlobalPerformance(): Observable<PersonPerformance[]> {
        return of(this._mockData.personPerformance).pipe(delay(600));
    }

    /**
     * Get performance stats for a specific user
     */
    getUserPerformance(userId: string): Observable<PersonPerformance | null> {
        return this.getGlobalPerformance().pipe(
            map((stats) => stats.find(s => s.userId === userId) || null)
        );
    }

    /**
     * Get KPIs for a specific project
     */
    getProjectKPIs(projectId: string): Observable<ProjectKPIs | null> {
        return of(this._mockData.projectKPIs.find(k => k.projectId === projectId) || null).pipe(delay(500));
    }

    /**
     * Get sync KPIs for a team
     */
    getTeamSyncKPIs(teamId: string): Observable<TeamSyncKPIs | null> {
        return of(this._mockData.teamSyncKPIs.find(t => t.teamId === teamId) || null).pipe(delay(500));
    }

    /**
     * Calculate summary metrics from raw requirements
     */
    calculateProjectOverview(projectId: string): Observable<any> {
        return of(this._mockData.requirements.filter(r => r.projectId === projectId)).pipe(
            delay(400),
            map((requirements) => {
                const total = requirements.length;
                const completed = requirements.filter(r => r.status === 'approved').length;
                const inProgress = requirements.filter(r => r.status === 'in-progress').length;
                const averageProgress = total > 0 ? (completed / total) * 100 : 0;

                const stageDistribution = SDLC_STAGES.map(stage => {
                    const count = requirements.filter(r => r.stage === stage.id).length;
                    return {
                        ...stage,
                        count
                    }
                });

                return {
                    total,
                    completed,
                    inProgress,
                    averageProgress,
                    stageDistribution
                };
            })
        );
    }
}
