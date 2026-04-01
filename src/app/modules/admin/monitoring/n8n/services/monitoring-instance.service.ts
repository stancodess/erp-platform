// ─────────────────────────────────────────────────────────────────────────────
// Monitoring Instance Service
// Manages CRUD operations for n8n monitoring instances.
//
// ⚠️  ARCHITECTURE NOTE:
// Current implementation uses in-memory mock data.
// To switch to real backend, replace each method body with an HttpClient call:
//   - getInstances()   → GET  /api/monitoring/instances
//   - getInstance(id)  → GET  /api/monitoring/instances/:id
//   - createInstance() → POST /api/monitoring/instances
//   - updateInstance() → PUT  /api/monitoring/instances/:id
//   - deleteInstance() → DELETE /api/monitoring/instances/:id
//   - testConnection() → POST /api/monitoring/instances/:id/test-connection
//   - syncInstance()   → POST /api/monitoring/instances/:id/sync
// ─────────────────────────────────────────────────────────────────────────────

import { Injectable, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import {
    ConnectionTestResult,
    InstanceListParams,
    MonitoringInstance,
    PaginatedResponse,
} from '../models/n8n-monitoring.types';
import { MockMonitoringDataService } from './mock-monitoring-data.service';

@Injectable({ providedIn: 'root' })
export class MonitoringInstanceService {
    private _mock = inject(MockMonitoringDataService);

    // ── Read ─────────────────────────────────────────────────────────────────

    /**
     * Returns a paginated, filtered list of instances.
     * Future: GET /api/monitoring/instances?search=&status=&environment=&page=&size=
     */
    getInstances(params: InstanceListParams = {}): Observable<PaginatedResponse<MonitoringInstance>> {
        let data = [...this._mock.instances];

        // Search filter
        if (params.search) {
            const q = params.search.toLowerCase();
            data = data.filter(
                i =>
                    i.name.toLowerCase().includes(q) ||
                    i.baseUrl.toLowerCase().includes(q) ||
                    i.description.toLowerCase().includes(q)
            );
        }

        // Status filter
        if (params.status && params.status !== 'all') {
            data = data.filter(i => i.connectionStatus === params.status);
        }

        // Environment filter
        if (params.environment && params.environment !== 'all') {
            data = data.filter(i => i.environment === params.environment);
        }

        // Pagination
        const page = params.page ?? 0;
        const size = params.size ?? 10;
        const total = data.length;
        const sliced = data.slice(page * size, (page + 1) * size);

        const response: PaginatedResponse<MonitoringInstance> = {
            data: sliced,
            pagination: {
                total,
                page,
                size,
                totalPages: Math.ceil(total / size),
            },
        };

        return of(response).pipe(delay(300));
    }

    /**
     * Returns a single instance by ID.
     * Future: GET /api/monitoring/instances/:id
     */
    getInstance(id: string): Observable<MonitoringInstance> {
        const instance = this._mock.instances.find(i => i.id === id);
        if (!instance) {
            return throwError(() => new Error(`Instance ${id} not found`));
        }
        return of({ ...instance }).pipe(delay(200));
    }

    // ── Write ────────────────────────────────────────────────────────────────

    /**
     * Creates a new instance and adds it to the mock store.
     * Future: POST /api/monitoring/instances
     */
    createInstance(
        payload: Omit<MonitoringInstance, 'id' | 'createdAt' | 'updatedAt' | 'connectionStatus' | 'n8nVersion' | 'lastSyncAt' | 'totalWorkflows' | 'activeWorkflows' | 'inactiveWorkflows' | 'errorWorkflows'>
    ): Observable<MonitoringInstance> {
        // Duplicate URL check
        const duplicate = this._mock.instances.find(
            i => i.baseUrl.toLowerCase() === payload.baseUrl.toLowerCase()
        );
        if (duplicate) {
            return throwError(() => new Error('Ya existe una instancia registrada con esa URL.'));
        }

        const now = new Date().toISOString();
        const newInstance: MonitoringInstance = {
            ...payload,
            id: this._mock.generateId('inst'),
            connectionStatus: 'offline',
            n8nVersion: 'unknown',
            lastSyncAt: null,
            totalWorkflows: 0,
            activeWorkflows: 0,
            inactiveWorkflows: 0,
            errorWorkflows: 0,
            createdAt: now,
            updatedAt: now,
        };
        this._mock.instances.push(newInstance);
        return of({ ...newInstance }).pipe(delay(400));
    }

    /**
     * Updates an existing instance.
     * Future: PUT /api/monitoring/instances/:id
     */
    updateInstance(id: string, payload: Partial<MonitoringInstance>): Observable<MonitoringInstance> {
        const idx = this._mock.instances.findIndex(i => i.id === id);
        if (idx === -1) {
            return throwError(() => new Error(`Instance ${id} not found`));
        }
        // Check URL uniqueness excluding current
        if (payload.baseUrl) {
            const duplicate = this._mock.instances.find(
                i => i.baseUrl.toLowerCase() === payload.baseUrl!.toLowerCase() && i.id !== id
            );
            if (duplicate) {
                return throwError(() => new Error('Ya existe una instancia registrada con esa URL.'));
            }
        }
        this._mock.instances[idx] = {
            ...this._mock.instances[idx],
            ...payload,
            updatedAt: new Date().toISOString(),
        };
        return of({ ...this._mock.instances[idx] }).pipe(delay(400));
    }

    /**
     * Deletes an instance.
     * Future: DELETE /api/monitoring/instances/:id
     */
    deleteInstance(id: string): Observable<boolean> {
        const idx = this._mock.instances.findIndex(i => i.id === id);
        if (idx === -1) {
            return throwError(() => new Error(`Instance ${id} not found`));
        }
        this._mock.instances.splice(idx, 1);
        return of(true).pipe(delay(300));
    }

    // ── Actions ──────────────────────────────────────────────────────────────

    /**
     * Toggles monitoring (isActive) for an instance.
     * Future: PATCH /api/monitoring/instances/:id/toggle-monitoring
     */
    toggleMonitoring(id: string): Observable<MonitoringInstance> {
        const idx = this._mock.instances.findIndex(i => i.id === id);
        if (idx === -1) return throwError(() => new Error(`Instance ${id} not found`));
        this._mock.instances[idx].isActive = !this._mock.instances[idx].isActive;
        this._mock.instances[idx].updatedAt = new Date().toISOString();
        return of({ ...this._mock.instances[idx] }).pipe(delay(200));
    }

    /**
     * Simulates a sync of the instance. Updates lastSyncAt timestamp.
     * Future: POST /api/monitoring/instances/:id/sync
     */
    syncInstance(id: string): Observable<MonitoringInstance> {
        const idx = this._mock.instances.findIndex(i => i.id === id);
        if (idx === -1) return throwError(() => new Error(`Instance ${id} not found`));
        this._mock.instances[idx].lastSyncAt = new Date().toISOString();
        this._mock.instances[idx].connectionStatus = 'online';
        return of({ ...this._mock.instances[idx] }).pipe(delay(1500));
    }

    /**
     * Simulates a connection test. 80% success rate in mock mode.
     * Future: POST /api/monitoring/instances/:id/test-connection
     * The backend will be responsible for actually connecting to n8n.
     */
    testConnection(id: string): Observable<ConnectionTestResult> {
        const instance = this._mock.instances.find(i => i.id === id);
        const success = instance?.connectionStatus !== 'offline' && Math.random() > 0.2;
        const result: ConnectionTestResult = {
            success,
            latencyMs: success ? Math.round(40 + Math.random() * 120) : null,
            n8nVersion: success ? (instance?.n8nVersion ?? '1.32.0') : null,
            message: success
                ? 'Conexión establecida correctamente con la instancia.'
                : 'No se pudo conectar con la instancia. Verifica la URL y la API Key.',
            testedAt: new Date().toISOString(),
        };
        return of(result).pipe(delay(1200));
    }
}
