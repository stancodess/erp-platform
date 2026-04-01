import { Component, OnInit, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Subject, takeUntil } from 'rxjs';
import { SdlcProjectService } from '../../../services/sdlc-project.service';
import { SdlcProject, ProjectMethodology, ProjectStatus } from '../../../models/sdlc.types';
import { SdlcMockDataService } from '../../../services/sdlc-mock-data.service';

@Component({
    selector: 'app-sdlc-project-form',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        ReactiveFormsModule,
        MatButtonModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDatepickerModule,
        MatSnackBarModule
    ],
    templateUrl: './project-form.component.html'
})
export class SdlcProjectFormComponent implements OnInit, OnDestroy {
    private _fb = inject(FormBuilder);
    private _activatedRoute = inject(ActivatedRoute);
    private _router = inject(Router);
    private _projectService = inject(SdlcProjectService);
    private _mockData = inject(SdlcMockDataService);
    private _snackBar = inject(MatSnackBar);
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    isEdit = false;
    projectId: string | null = null;
    form!: FormGroup;
    isSaving = false;
    members$ = this._mockData.members;

    methodologies: { value: ProjectMethodology; label: string }[] = [
        { value: 'agile', label: 'Ágil (Scrum/Kanban)' },
        { value: 'traditional', label: 'Tradicional (Cascada)' }
    ];

    statuses: { value: ProjectStatus; label: string }[] = [
        { value: 'planning', label: 'Planeación' },
        { value: 'in-progress', label: 'En Marcha' },
        { value: 'on-hold', label: 'Detenido' },
        { value: 'completed', label: 'Finalizado' },
        { value: 'canceled', label: 'Cancelado' }
    ];

    ngOnInit(): void {
        this._initForm();

        this._activatedRoute.params
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(params => {
                if (params['id']) {
                    this.isEdit = true;
                    this.projectId = params['id'];
                    this._loadProject(this.projectId!);
                }
            });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    private _initForm(): void {
        this.form = this._fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', [Validators.required]],
            methodology: ['agile', [Validators.required]],
            tenantId: ['', [Validators.required]],
            managerId: ['', [Validators.required]],
            analystId: [''],
            leadDevId: [''],
            qaId: [''],
            teamIds: [[]],
            startDate: [new Date(), [Validators.required]],
            endDate: [null],
            status: ['planning', [Validators.required]],
            overallProgress: [0, [Validators.min(0), Validators.max(100)]],
            analysisDoc: [''],
            designDoc: ['']
        });
    }

    private _loadProject(id: string): void {
        this._projectService.getProjectById(id).subscribe(project => {
            this.form.patchValue(project);
            if (this.isEdit) {
                // Adjust date objects if needed, but since it's mock we assume they work
            }
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSaving = true;
        const payload = this.form.value;

        if (this.isEdit) {
            this._projectService.updateProject(this.projectId!, payload).subscribe({
                next: () => {
                    this._snackBar.open('Proyecto actualizado correctamente.', 'Cerrar', { duration: 3000 });
                    this._router.navigate(['/sdlc/projects', this.projectId]);
                },
                error: () => (this.isSaving = false)
            });
        } else {
            this._projectService.createProject(payload).subscribe({
                next: (newProject) => {
                    this._snackBar.open('Proyecto creado correctamente.', 'Cerrar', { duration: 3000 });
                    this._router.navigate(['/sdlc/projects', newProject.id]);
                },
                error: () => (this.isSaving = false)
            });
        }
    }
}
