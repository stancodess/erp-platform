import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, of, tap, delay } from 'rxjs';
import { SdlcProject } from '../models/sdlc.types';
import { SdlcMockDataService } from './sdlc-mock-data.service';

@Injectable({
    providedIn: 'root'
})
export class SdlcProjectService {
    private _mockData = inject(SdlcMockDataService);

    private _projects: BehaviorSubject<SdlcProject[]> = new BehaviorSubject<SdlcProject[]>([]);
    private _project: BehaviorSubject<SdlcProject | null> = new BehaviorSubject<SdlcProject | null>(null);

    /**
     * Getter for projects
     */
    get projects$(): Observable<SdlcProject[]> {
        return this._projects.asObservable();
    }

    /**
     * Getter for active project
     */
    get project$(): Observable<SdlcProject | null> {
        return this._project.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get all projects
     */
    getProjects(): Observable<SdlcProject[]> {
        // Simulating API call
        return of(this._mockData.projects).pipe(
            delay(500),
            tap((projects) => {
                this._projects.next(projects);
            })
        );
    }

    /**
     * Get project by id
     */
    getProjectById(id: string): Observable<SdlcProject> {
        return this.getProjects().pipe(
            map((projects) => {
                const project = projects.find((p) => p.id === id) || null;
                this._project.next(project);
                if (!project) throw new Error('Project not found');
                return project;
            })
        );
    }

    /**
     * Create project
     */
    createProject(project: Partial<SdlcProject>): Observable<SdlcProject> {
        const newProject: SdlcProject = {
            ...project,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        } as SdlcProject;

        this._mockData.projects.push(newProject);
        this._projects.next([...this._mockData.projects]);
        return of(newProject).pipe(delay(500));
    }

    /**
     * Update project
     */
    updateProject(id: string, project: Partial<SdlcProject>): Observable<SdlcProject> {
        // Direct modification of mock data for consistency in this standalone demo
        const index = this._mockData.projects.findIndex((p) => p.id === id);
        
        if (index === -1) {
            throw new Error(`Project with id ${id} not found`);
        }

        const updatedProject = {
            ...this._mockData.projects[index],
            ...project,
            updatedAt: new Date().toISOString()
        } as SdlcProject;

        this._mockData.projects[index] = updatedProject;
        this._projects.next([...this._mockData.projects]);
        
        // If we currently have this project active, update it
        const currentProject = this._project.getValue();
        if (currentProject && currentProject.id === id) {
            this._project.next(updatedProject);
        }

        return of(updatedProject).pipe(delay(500));
    }

    /**
     * Delete project
     */
    deleteProject(id: string): Observable<boolean> {
        const index = this._mockData.projects.findIndex((p) => p.id === id);
        this._mockData.projects.splice(index, 1);
        this._projects.next([...this._mockData.projects]);
        return of(true).pipe(delay(500));
    }
}
