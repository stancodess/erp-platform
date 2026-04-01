import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, map, of, tap, delay } from 'rxjs';
import { SdlcRequirement, SdlcStage, RequirementStatus, SdlcEvidence } from '../models/sdlc.types';
import { SdlcMockDataService } from './sdlc-mock-data.service';

@Injectable({
    providedIn: 'root'
})
export class SdlcRequirementService {
    private _mockData = inject(SdlcMockDataService);

    private _requirements: BehaviorSubject<SdlcRequirement[]> = new BehaviorSubject<SdlcRequirement[]>([]);
    private _activeRequirement: BehaviorSubject<SdlcRequirement | null> = new BehaviorSubject<SdlcRequirement | null>(null);

    /**
     * Getter for requirements
     */
    get requirements$(): Observable<SdlcRequirement[]> {
        return this._requirements.asObservable();
    }

    /**
     * Getter for active requirement
     */
    get activeRequirement$(): Observable<SdlcRequirement | null> {
        return this._activeRequirement.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get requirements by project id
     */
    getRequirementsByProject(projectId: string): Observable<SdlcRequirement[]> {
        return of(this._mockData.requirements.filter((r) => r.projectId === projectId)).pipe(
            delay(400),
            tap((requirements) => {
                this._requirements.next(requirements);
            })
        );
    }

    /**
     * Get requirement by id
     */
    getRequirementById(id: string): Observable<SdlcRequirement> {
        const requirement = this._mockData.requirements.find((r) => r.id === id) || null;
        if (!requirement) throw new Error('Requirement not found');
        this._activeRequirement.next(requirement);
        return of(requirement).pipe(delay(300));
    }

    /**
     * Update requirement stage/status
     */
    updateRequirement(id: string, updates: Partial<SdlcRequirement>): Observable<SdlcRequirement> {
        const index = this._mockData.requirements.findIndex((r) => r.id === id);
        if (index === -1) throw new Error('Requirement not found');

        const updated = {
            ...this._mockData.requirements[index],
            ...updates,
            updatedAt: new Date().toISOString()
        } as SdlcRequirement;

        this._mockData.requirements[index] = updated;
        
        // Update local list if it's the same project
        const currentList = this._requirements.value;
        const listIndex = currentList.findIndex(r => r.id === id);
        if (listIndex !== -1) {
            currentList[listIndex] = updated;
            this._requirements.next([...currentList]);
        }

        this._activeRequirement.next(updated);
        return of(updated).pipe(delay(300));
    }

    /**
     * Add evidence to a requirement
     */
    addEvidence(evidence: Partial<SdlcEvidence>): Observable<SdlcEvidence> {
        const newEvidence: SdlcEvidence = {
            ...evidence,
            id: Math.random().toString(36).substr(2, 9),
            uploadedAt: new Date().toISOString()
        } as SdlcEvidence;

        this._mockData.evidence.push(newEvidence);
        return of(newEvidence).pipe(delay(500));
    }

    /**
     * Get evidence for a requirement
     */
    getEvidenceForRequirement(requirementId: string): Observable<SdlcEvidence[]> {
        return of(this._mockData.evidence.filter(e => e.requirementId === requirementId)).pipe(delay(300));
    }

    /**
     * Get evidence for a project
     */
    getEvidenceForProject(projectId: string): Observable<SdlcEvidence[]> {
        return of(this._mockData.evidence.filter(e => e.projectId === projectId)).pipe(delay(400));
    }

    /**
     * Validate status change based on dependencies and methodology
     */
    validateStatusChange(id: string, newStatus: RequirementStatus): Observable<{ allowed: boolean; message?: string; type?: 'error' | 'warning' }> {
        const requirement = this._mockData.requirements.find(r => r.id === id);
        if (!requirement || !requirement.dependsOnId) {
            return of({ allowed: true });
        }

        const project = this._mockData.projects.find(p => p.id === requirement.projectId);
        const predecessor = this._mockData.requirements.find(r => r.id === requirement.dependsOnId);

        // If move is to progress states and predecessor is not completed (approved)
        if (['in-progress', 'in-review', 'approved'].includes(newStatus) && predecessor && predecessor.status !== 'approved') {
            const isTraditional = project?.methodology === 'traditional';
            
            return of({
                allowed: !isTraditional, // Block if traditional, allow if agile
                message: isTraditional 
                    ? `Bloqueo Tradicional: La tarea predecesora ("${predecessor.title}") debe estar finalizada antes de iniciar QA.`
                    : `Aviso Ágil: Se recomienda esperar a que "${predecessor.title}" finalice, aunque puedes continuar si es necesario.`,
                type: isTraditional ? 'error' : 'warning'
            });
        }

        return of({ allowed: true });
    }
}
