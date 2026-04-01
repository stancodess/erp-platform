import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { SdlcProjectService } from '../../../services/sdlc-project.service';
import { SdlcProject } from '../../../models/sdlc.types';

@Component({
    selector: 'app-sdlc-project-list',
    standalone: true,
    imports: [CommonModule, RouterLink, ReactiveFormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
    templateUrl: './project-list.component.html'
})
export class SdlcProjectListComponent implements OnInit {
    private _projectService = inject(SdlcProjectService);

    projects: SdlcProject[] = [];
    filteredProjects: SdlcProject[] = [];
    searchInputControl: FormControl = new FormControl('');

    ngOnInit(): void {
        this._projectService.getProjects().subscribe(projects => {
            this.projects = projects;
            this.filteredProjects = projects;
        });

        this.searchInputControl.valueChanges
            .pipe(debounceTime(300), distinctUntilChanged())
            .subscribe(query => {
                this._filterProjects(query);
            });
    }

    private _filterProjects(query: string): void {
        if (!query) {
            this.filteredProjects = this.projects;
            return;
        }

        const lowerQuery = query.toLowerCase();
        this.filteredProjects = this.projects.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) || 
            p.description.toLowerCase().includes(lowerQuery) ||
            p.tenantId.toLowerCase().includes(lowerQuery)
        );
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
