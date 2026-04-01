// ─────────────────────────────────────────────────────────────────────────────
// Monitoring Settings Service
// Manages global configuration for the monitoring module.
//
// ⚠️  ARCHITECTURE NOTE — Future backend endpoints:
//   - getSettings()    → GET  /api/monitoring/settings
//   - updateSettings() → PUT  /api/monitoring/settings
// ─────────────────────────────────────────────────────────────────────────────

import { Injectable, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { ModuleHealthSummary, MonitoringSettings } from '../models/n8n-monitoring.types';
import { MockMonitoringDataService } from './mock-monitoring-data.service';

@Injectable({ providedIn: 'root' })
export class MonitoringSettingsService {
    private _mock = inject(MockMonitoringDataService);

    /**
     * Returns the current monitoring settings.
     * Future: GET /api/monitoring/settings
     */
    getSettings(): Observable<MonitoringSettings> {
        return of({ ...this._mock.settings }).pipe(delay(200));
    }

    /**
     * Saves updated settings.
     * Future: PUT /api/monitoring/settings
     */
    updateSettings(payload: Partial<MonitoringSettings>): Observable<MonitoringSettings> {
        this._mock.settings = { ...this._mock.settings, ...payload };
        return of({ ...this._mock.settings }).pipe(delay(400));
    }

    /**
     * Returns aggregated health summary for the module.
     * Future: GET /api/monitoring/health-summary
     */
    getHealthSummary(): Observable<ModuleHealthSummary> {
        const instances = this._mock.instances;
        const alerts = this._mock.alerts;

        const summary: ModuleHealthSummary = {
            totalInstances: instances.length,
            activeInstances: instances.filter(i => i.connectionStatus === 'online').length,
            offlineInstances: instances.filter(i => i.connectionStatus === 'offline').length,
            totalAlerts: alerts.filter(a => !a.resolvedAt).length,
            criticalAlerts: alerts.filter(a => a.severity === 'critical' && !a.resolvedAt).length,
            totalWorkflows: instances.reduce((acc, i) => acc + i.totalWorkflows, 0),
            activeWorkflows: instances.reduce((acc, i) => acc + i.activeWorkflows, 0),
        };

        return of(summary).pipe(delay(200));
    }
}
